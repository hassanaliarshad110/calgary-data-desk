#!/bin/bash
cd /home/claude/work
./segrender.sh film format=wide 14636
./segrender.sh part1 part=1 1903
./segrender.sh part2 part=2 1957
./segrender.sh part3 part=3 1836
./segrender.sh part4 part=4 1800
echo ALLDONE > out/seg/ALLDONE
