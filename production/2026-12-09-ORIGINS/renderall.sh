#!/bin/bash
cd /home/claude/work
./segrender.sh film format=wide 14464
for p in 1 2 3 4; do F=$(python3 -c "import json;print(json.load(open('out/cues_part$p.json'))['frames'] if False else 0)"); done
./segrender.sh part1 part=1 1876
./segrender.sh part2 part=2 2045
./segrender.sh part3 part=3 1845
./segrender.sh part4 part=4 1862
echo ALLDONE > out/seg/ALLDONE
