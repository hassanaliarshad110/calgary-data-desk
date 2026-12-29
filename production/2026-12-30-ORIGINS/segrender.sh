#!/bin/bash
# usage: segrender.sh NAME PARAM FRAMES  -> renders 450-frame segments into out/seg/NAME/, skipping finished ones; 2 parallel workers
NAME=$1; PARAM=$2; N=$3; D=/home/claude/work/out/seg/$NAME; mkdir -p $D
cd /home/claude/work
run() { i=$1; s=$((i*450)); e=$(( (i+1)*450 )); [ $e -gt $N ] && e=$N; f=$D/seg$(printf %03d $i).mp4; [ -s $f ] && return; python3 /home/claude/studio/motion/engine/render.py scene.js $f.tmp.mp4 --geo calgary_base.json --param $PARAM --start $s --end $e --crf 18 >> $D/log.txt 2>&1 && mv $f.tmp.mp4 $f; }
K=$(( (N+449)/450 ))
for ((i=0;i<K;i+=2)); do run $i & if [ $((i+1)) -lt $K ]; then run $((i+1)) & fi; wait; done
echo DONE $NAME >> $D/log.txt
