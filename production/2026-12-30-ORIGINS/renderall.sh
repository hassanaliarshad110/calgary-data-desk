#!/bin/bash
cd /home/claude/work
./segrender.sh film format=wide 13057
./segrender.sh part1 part=1 2029
./segrender.sh part2 part=2 1911
./segrender.sh part3 part=3 1808
./segrender.sh part4 part=4 1860
echo ALLDONE > out/seg/ALLDONE
