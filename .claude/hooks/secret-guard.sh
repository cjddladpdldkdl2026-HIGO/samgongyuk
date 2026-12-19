#!/usr/bin/env bash
# 삼공육 훅 ② — 비밀 키 막기 (PreToolUse: Edit · Write · MultiEdit · NotebookEdit)
# 클로드가 파일을 쓰기 "직전"에 실행돼요. 아래 중 하나면 막아요(exit 2):
#   - .env 같은 비밀 파일을 고치려 할 때 (.env.example 은 괜찮아요)
#   - 쓰려는 내용에 Supabase 비밀 키(sb_secret_…) 가 들어 있을 때
#   - 쓰려는 내용에 service_role 권한 JWT 키가 들어 있을 때 (공개용 anon 키는 괜찮아요)
# jq 없이 Git Bash 기본 도구(grep · sed · base64)만 써요.

input=$(cat)

# 1) 비밀 파일 이름
path=$(printf '%s' "$input" | grep -oE '"(file_path|notebook_path)"[[:space:]]*:[[:space:]]*"[^"]*"' | head -1 | sed -E 's/.*:[[:space:]]*"(.*)"$/\1/')
base=${path##*[\\/]}
case "$base" in
  .env.example|.env.sample|.env.template) ;;
  .env|.env.*|*.pem|*.key|credentials.json|service-account*.json)
    echo "[삼공육 훅] 비밀 파일($base)은 클로드가 고치지 않아요. 사용자에게 직접 고치라고 알려 주세요. (CLAUDE.md 3번 규칙)" >&2
    exit 2 ;;
esac

# 2) Supabase 비밀 키
if printf '%s' "$input" | grep -qE 'sb_secret_[A-Za-z0-9_-]{8,}'; then
  echo "[삼공육 훅] 쓰려는 내용에 Supabase 비밀 키(sb_secret_…)가 있어서 막았어요. 비밀 키는 코드·문서에 절대 넣지 않아요. (CLAUDE.md 3번 규칙)" >&2
  exit 2
fi

# 3) service_role JWT (가운데 조각을 풀어서 role 을 확인)
for jwt in $(printf '%s' "$input" | grep -oE 'eyJ[A-Za-z0-9_-]{8,}\.eyJ[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{8,}' | sort -u); do
  mid=$(printf '%s' "$jwt" | cut -d. -f2 | tr '_-' '/+')
  while [ $(( ${#mid} % 4 )) -ne 0 ]; do mid="$mid="; done
  if printf '%s' "$mid" | base64 -d 2>/dev/null | grep -q 'service_role'; then
    echo "[삼공육 훅] 쓰려는 내용에 service_role 비밀 키가 있어서 막았어요. 공개용 키(anon / sb_publishable_)만 쓸 수 있어요. (CLAUDE.md 3번 규칙)" >&2
    exit 2
  fi
done

exit 0
