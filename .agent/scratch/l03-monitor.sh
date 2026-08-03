#!/bin/bash
LOG=/home/pisitpong/China-v2/.agent/scratch/l03-monitor.log
DIR=/home/pisitpong/China-v2/apps/frontend/src/surfaces/group-1-8102/component/cont/hsk1/sub/l03
DATA=/home/pisitpong/China-v2/apps/frontend/src/surfaces/group-1-8102/component/cont/hsk1/sub/data
echo "[$(date '+%H:%M:%S')] MONITOR START" >> "$LOG"
PREV=""
while true; do
  SNAP=$(ls -la "$DIR" 2>/dev/null | grep -v '^total\|^d' | awk '{print $NF, $5, $6, $7, $8}')
  LSNAP=$(ls "$DIR/l03.jsx" "$DIR/../l03.jsx" 2>/dev/null)
  PAGESNAP=$(grep -c "SubjectL03\|l03.jsx" /home/pisitpong/China-v2/apps/frontend/src/surfaces/group-1-8102/component/cont/hsk1/page.jsx 2>/dev/null)
  NOW="$SNAP|$LSNAP|page:$PAGESNAP"
  if [ "$NOW" != "$PREV" ]; then
    echo "[$(date '+%H:%M:%S')] CHANGED ---" >> "$LOG"
    ls -la "$DIR" 2>/dev/null | grep -v '^total' >> "$LOG"
    echo "  page.jsx SubjectL03 refs: $PAGESNAP" >> "$LOG"
    PREV="$NOW"
  fi
  sleep 10
done
