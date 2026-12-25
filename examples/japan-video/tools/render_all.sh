#!/bin/bash
# Render Main in chunks (resumable), then concat + mux.
cd /workspace/work/japan/rm
OUT=/workspace/work/japan/out/chunks
mkdir -p $OUT
TOTAL=26758
STEP=1800
i=0
for ((s=0; s<TOTAL; s+=STEP)); do
  e=$((s+STEP-1)); [ $e -ge $TOTAL ] && e=$((TOTAL-1))
  f=$(printf "%s/c%02d.mp4" $OUT $i)
  if [ ! -f "$f.done" ]; then
    echo "chunk $i $s-$e start $(date +%T)" >> $OUT/log.txt
    rm -f /tmp/chunk.mp4; npx remotion render src/index.ts Main /tmp/chunk.mp4 --frames=$s-$e --concurrency=2 --crf=18 --muted --pixel-format=yuv420p --log=error >> $OUT/render_err.txt 2>&1 && cp /tmp/chunk.mp4 "$f" && touch "$f.done"
    echo "chunk $i done $(date +%T)" >> $OUT/log.txt
  fi
  i=$((i+1))
done
ls $OUT/c*.mp4 | sort | sed "s/^/file '/; s/$/'/" > $OUT/list.txt
ffmpeg -y -v error -f concat -safe 0 -i $OUT/list.txt -c copy /tmp/video_only.mp4
ffmpeg -y -v error -i /tmp/video_only.mp4 -i /workspace/work/japan/audio/final_mix.wav -map 0:v:0 -map 1:a:0 -c:v copy -c:a aac -b:a 320k -ar 48000 -movflags +faststart /tmp/final.mp4 && cp /tmp/final.mp4 /workspace/work/japan/out/final.mp4
echo "ALL DONE $(date +%T)" >> $OUT/log.txt
