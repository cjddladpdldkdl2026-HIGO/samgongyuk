#!/usr/bin/env bash
# 삼공육 훅 ⑤ — 커밋·push 전에 sw.js CACHE 숫자 확인 (PreToolUse: Bash)
# 사이트 파일(게임·허브 등)을 바꿨는데 sw.js 의 CACHE 숫자를 안 올렸으면 막아요(exit 2).
# 확인하는 것 = 이번에 커밋할 파일(staged) + 아직 GitHub 에 안 올린 커밋들.
# 문서·설정(CLAUDE.md, .claude/, supabase/, *.md, .gitignore, .vercelignore)만 바꿨으면 그냥 통과.

input=$(cat)

# git commit / git push 명령일 때만 검사
printf '%s' "$input" | grep -qE 'git[[:space:]]+(-C[[:space:]]+[^[:space:]]+[[:space:]]+)?(commit|push)' || exit 0

cd "${CLAUDE_PROJECT_DIR:-.}" 2>/dev/null || exit 0
git rev-parse --git-dir >/dev/null 2>&1 || exit 0

files=$( { git diff --cached --name-only; git diff --name-only '@{u}..HEAD' 2>/dev/null; } | sort -u )
[ -z "$files" ] && exit 0

site=$(printf '%s\n' "$files" | grep -vE '^(sw\.js|CLAUDE\.md|\.claude/|supabase/|\.gitignore|\.vercelignore)|\.md$' | grep -v '^$')
[ -z "$site" ] && exit 0

# CACHE 줄이 바뀌었나? (커밋할 것 + 안 올린 커밋)
if { git diff --cached -- sw.js; git diff '@{u}..HEAD' -- sw.js 2>/dev/null; } | grep -qE "^\+const CACHE"; then
  exit 0
fi
# 같은 명령 안에서 sw.js 를 git add 하는 경우는 통과
printf '%s' "$input" | grep -qE 'git[[:space:]]+add[^&|;]*sw\.js' && exit 0

cur=$(grep -oE "samgongyuk-v[0-9]+" sw.js | head -1)
{
  echo "[삼공육 훅] 사이트 파일을 바꿨는데 sw.js 의 CACHE 숫자가 그대로예요 (지금 $cur)."
  echo "바뀐 사이트 파일:"
  printf '%s\n' "$site" | head -10 | sed 's/^/  - /'
  echo "sw.js 의 CACHE 숫자를 하나 올리고 같이 커밋한 뒤 다시 하세요. (CLAUDE.md 2번 규칙)"
} >&2
exit 2
