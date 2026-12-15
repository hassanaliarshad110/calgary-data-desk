#!/bin/bash
cd /home/claude/work
./segrender.sh film format=wide 13997
./segrender.sh part1 part=1 1911
./segrender.sh part2 part=2 1969
./segrender.sh part3 part=3 1810
./segrender.sh part4 part=4 2178
echo ALLDONE > out/seg/ALLDONE
