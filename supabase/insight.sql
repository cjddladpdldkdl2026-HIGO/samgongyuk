-- 삼공육: 이용 데이터 보강 (2026-12-01, 3차 회의 준비) — ① 기기 종류(휴대폰 · 태블릿 · PC) ② 끝까지 한 판 표시 (랭킹 없는 게임용)
-- 실행 순서: schema.sql → game_saves.sql → ops.sql → answers.sql → 이 파일 (여러 번 실행해도 괜찮아요)
--
-- 무엇을 모으나: 창(탭) 하나마다 기기 종류 한 낱말 ('phone' / 'tablet' / 'pc') 만. 기종 · 브라우저 · IP 는 모으지 않아요.
-- 왜: 학생들이 폰으로 많이 하는 게임부터 터치 조작을 고치려고 (2차 회의 결정 사항 ③), 기기별로 머문 시간 · 끝까지 하는지 비교.
-- 보관: visit_sessions 와 같아요 (1년 지나면 ops_purge 가 지움).

alter table public.live_sessions  add column if not exists device text not null default '' check (device in ('', 'phone', 'tablet', 'pc'));
alter table public.visit_sessions add column if not exists device text not null default '' check (device in ('', 'phone', 'tablet', 'pc'));

-- 1분마다 오는 '접속 중' 알림에 기기 종류를 같이 받아요. 예전 화면(기기 안 보냄)도 그대로 동작해요.
drop function if exists public.ops_ping(text, text);
create or replace function public.ops_ping(p_sid text, p_page text default '', p_device text default '')
returns void language plpgsql security definer set search_path = '' as $$
declare dv text := case when p_device in ('phone', 'tablet', 'pc') then p_device else '' end;
begin
  if p_sid is null or char_length(p_sid) not between 8 and 64 then return; end if;
  insert into public.live_sessions as l (sid, user_id, page, last_seen, device)
  values (p_sid, auth.uid(), left(coalesce(p_page, ''), 60), now(), dv)
  on conflict (sid) do update
    set last_seen = now(), page = excluded.page, user_id = coalesce(excluded.user_id, l.user_id),
        device = case when excluded.device <> '' then excluded.device else l.device end;
end $$;
grant execute on function public.ops_ping(text, text, text) to anon, authenticated;

-- 창이 닫혀 live_sessions 에서 지워질 때 visit_sessions 로 옮기면서 기기 종류도 같이
create or replace function public.keep_visit_session() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  insert into public.visit_sessions (sid, user_id, page, started_at, ended_at, device)
  values (old.sid, old.user_id, old.page, old.started_at, greatest(old.last_seen, old.started_at), coalesce(old.device, ''))
  on conflict (sid) do update set ended_at = greatest(public.visit_sessions.ended_at, excluded.ended_at),
    user_id = coalesce(excluded.user_id, public.visit_sessions.user_id), page = excluded.page,
    device = case when excluded.device <> '' then excluded.device else public.visit_sessions.device end;
  return old;
end $$;

-- 관리자: 기기별 이용 (기간 안, 1분 넘게 연 창만)
--   by_device: 기기마다 창 수 · 회원 수 · 머문 시간 가운데값/평균
--   by_page:   게임(페이지) × 기기 창 수 — 어느 게임을 폰으로 많이 하나
create or replace function public.admin_devices(p_days int default 30) returns json
language plpgsql stable security definer set search_path = '' as $$
declare d int := least(greatest(coalesce(p_days, 30), 1), 365);
        t0 timestamptz := now() - make_interval(days => d);
begin
  if not public.is_admin() then raise exception 'admin only'; end if;
  return json_build_object(
    'days', d,
    'unknown', (select count(*) from public.visit_sessions where started_at >= t0 and minutes >= 1 and device = ''),
    'by_device', (select coalesce(json_agg(x order by x.n desc), '[]'::json) from (
        select device, count(*) as n, count(distinct user_id) as members,
               round((percentile_cont(0.5) within group (order by minutes))::numeric, 1) as median_min, round(avg(minutes), 1) as avg_min
        from public.visit_sessions where started_at >= t0 and minutes >= 1 and device <> '' group by device) x),
    'by_page', (select coalesce(json_agg(x order by x.total desc), '[]'::json) from (
        select page, count(*) as total,
               count(*) filter (where device = 'phone') as phone, count(*) filter (where device = 'tablet') as tablet,
               count(*) filter (where device = 'pc') as pc,
               round(avg(minutes) filter (where device = 'phone'), 1) as phone_min, round(avg(minutes) filter (where device = 'pc'), 1) as pc_min
        from public.visit_sessions where started_at >= t0 and minutes >= 1 and device <> '' group by page) x)
  );
end $$;
grant execute on function public.admin_devices(int) to authenticated;

-- ── ② 끝까지 한 판 표시 (랭킹이 없는 게임: 말해 YES OR NO) ─────────────────────
-- 예전엔 '끝까지 한 판' = runs(랭킹 기록)에 같은 판 번호가 있을 때만이라, 랭킹이 없는 YES OR NO 는
-- 끝까지 해도 늘 '그만둠'으로 셌어요 (2026-12-01 확인: 68판 중 끝까지 0판). 랭킹(runs)은 건드리지 않고 따로 표시해요.
create table if not exists public.play_ends (
  play_id    uuid primary key,
  user_id    uuid not null default auth.uid() references public.profiles(id) on delete cascade,
  game       text not null check (char_length(game) <= 30),
  created_at timestamptz not null default now()
);
create index if not exists play_ends_created_idx on public.play_ends (created_at);
alter table public.play_ends enable row level security;
revoke all on public.play_ends from anon, authenticated;   -- 아래 함수로만

create or replace function public.log_play_end(p_play uuid, p_game text) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is null or p_play is null or not exists (select 1 from public.profiles where id = auth.uid()) then return; end if;
  insert into public.play_ends (play_id, user_id, game) values (p_play, auth.uid(), left(coalesce(p_game, ''), 30))
  on conflict (play_id) do nothing;
end $$;
grant execute on function public.log_play_end(uuid, text) to authenticated;

-- answers.sql 의 admin_plays 와 같고, '끝까지'에 play_ends 도 셈
create or replace function public.admin_plays(p_days int default 30) returns json
language plpgsql stable security definer set search_path = '' as $$
declare d int := least(greatest(coalesce(p_days, 30), 1), 365);
begin
  if not public.is_admin() then raise exception 'admin only'; end if;
  return (with pl as (
      select a.play_id, a.game, a.user_id, count(*) as steps, min(a.created_at) as t0, max(a.created_at) as t1,
             (exists (select 1 from public.runs r where r.detail->>'play' = a.play_id::text)
              or exists (select 1 from public.play_ends e where e.play_id = a.play_id)) as done
      from public.answers a where a.play_id is not null and a.created_at > now() - make_interval(days => d)
      group by a.play_id, a.game, a.user_id
    )
    select coalesce(json_agg(x order by x.plays desc), '[]'::json) from (
      select game, count(*) as plays, count(*) filter (where done) as done,
             round(avg(steps) filter (where done), 1) as avg_steps_done,
             round(avg(steps) filter (where not done), 1) as avg_steps_quit,
             round(avg(extract(epoch from (t1 - t0)) / 60.0) filter (where done)::numeric, 1) as avg_min_done,
             json_build_object(
               '1-3',   count(*) filter (where not done and steps <= 3),
               '4-6',   count(*) filter (where not done and steps between 4 and 6),
               '7-10',  count(*) filter (where not done and steps between 7 and 10),
               '11-20', count(*) filter (where not done and steps between 11 and 20),
               '21+',   count(*) filter (where not done and steps > 20)) as quit_at
      from pl group by game) x);
end $$;

-- 1년 보관 규칙과 맞추기: 오래된 끝 표시는 ops_purge 가 문항 기록을 지울 때 같이 의미가 없어져요.
-- (판 번호만 있고 이름 · 점수는 없어서 따로 지우지 않아도 되지만, 정리하고 싶으면 아래 한 줄)
-- delete from public.play_ends where created_at < now() - interval '1 year';
