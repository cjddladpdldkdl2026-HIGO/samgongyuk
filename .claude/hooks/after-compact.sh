#!/usr/bin/env bash
# 삼공육 훅 ④ — 대화가 요약(compact)된 직후 꼭 지킬 규칙을 다시 넣어 줘요 (SessionStart: compact)
cat <<'EOF'
[삼공육 규칙 다시 알림 — 대화가 요약됐어요. 자세한 건 CLAUDE.md]
- 사용자는 개발자가 아니에요 → 한국어로, 쉬운 말로 설명하기.
- push 전: git fetch → 새 커밋 있으면 먼저 합치기. 내가 바꾼 파일만 git add. git push --force 금지.
- 게임·허브 파일을 바꿨으면 sw.js 의 CACHE 숫자 하나 올리기. 올린 뒤 사이트 확인 + 문서/ 에 팀원용 md 정리.
- 비밀번호·인증번호는 사용자가 직접. 비밀 키(service_role, sb_secret_…)는 코드·문서에 절대 넣지 않기.
- 너에게닿기를.html · HIGO_뼈게임_사이트판.html 은 사이트 파일을 직접 고치기(소스/ 로 다시 묶지 않기).
- 다른 팀원이 맡은 게임·파일을 크게 바꿀 때는 먼저 사용자에게 확인. 의학용어는 대한의사협회 6판 신용어.
EOF
exit 0
