#!/bin/bash
# 사용: save.sh "커밋 제목"
cd /home/user/sciencebook
for i in 1 2 3; do
  pgrep -x git >/dev/null || rm -f .git/index.lock
  git add -A 2>/dev/null
  git diff --cached --quiet || git commit -q -m "$1

Co-Authored-By: Claude Fable 5.2 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01AkwpGTzkgDbjbocjQu2QXd"
done
for n in 1 2 3 4; do git push -q -u origin claude/happy-edison-dhxq6k 2>/dev/null && break; sleep $((n*2)); done
git log --oneline | head -1; echo "남은 변경: $(git status --short | wc -l)"
