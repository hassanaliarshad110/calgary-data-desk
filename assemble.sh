#!/bin/bash
# assemble.sh <ur|ar> <audio_dir> <epNN> <slug> <outdir>: mix + concat + mux at -14 LUFS, crf 27 (ep82)
set -e; cd "$(dirname "$0")"; L=$1; A=$2; E=episodes/$3; O=$E/out_$L; mkdir -p "$5"
python3 mix.py $L $A $E; for i in 0 1 2 3 4 5; do echo "file '$PWD/$O/scene_$i.mp4'"; done > $O/list.txt
D=$(python3 -c "import json;print(sum(s['dur'] for s in json.load(open('$O/cfg.json'))['scenes']))")
ffmpeg -v error -y -f concat -safe 0 -i $O/list.txt -i $O/mix.wav -map 0:v -map 1:a -t $D -c:v libx264 -crf 27 -preset veryfast -pix_fmt yuv420p -af loudnorm=I=-14:TP=-1.5:LRA=11 -ar 44100 -c:a aac -b:a 160k -movflags +faststart "$5/$3_$4_$L.mp4"
ffprobe -v error -show_entries format=duration,size -of csv=p=0 "$5/$3_$4_$L.mp4"; ffmpeg -hide_banner -i "$5/$3_$4_$L.mp4" -af ebur128 -f null - 2>&1 | grep -A3 "Integrated" | tail -2
