import sys,re; sys.argv=['x']
src=open('/home/claude/k3d/eps.py').read(); import json,math
sys.path.insert(0,'/home/claude/k3d'); import eps
SH={'fin':['f7','s2','s3','s4','s5','s6'],'e1':['a0','a2','a3','a4','b5','b6','b7'],'e2':['c3','c7','c9','c12','c13','c14']}
M={}
for ep in('fin','e1','e2'):
    for v in(0,1):
        L=[]
        for p in eps.plan(ep):
            if v and p['n'] not in SH[ep]: continue
            n=round(p['D']*24); k=max(1,math.ceil(n/36))
            for i in range(k): L.append(f"{ep} {p['n']} {n*i//k}:{n*(i+1)//k} {v}")
        M[ep+('v' if v else '')]=L; print(ep,v,len(L))
y='''name: Susuman 3D episodes
on: { push: { branches: [susuman-3d-render] } }
permissions: { contents: write }
concurrency: { group: susuman-3d-render, cancel-in-progress: true }
jobs:
'''
prev=None
for g in('fin','finv','e1','e2','e1v','e2v'):
    y+=f'''  r_{g}:
    runs-on: ubuntu-latest
    timeout-minutes: 120
'''+(f"    needs: [r_{prev}]\n    if: always()\n" if prev else '')+f'''    strategy:
      fail-fast: false
      max-parallel: 15
      matrix: {{ c: {json.dumps(M[g])} }}
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-python@v5
        with: {{ python-version: '3.13' }}
      - run: |
          sudo apt-get update -q && sudo apt-get install -yq libxi6 libxxf86vm1 libxfixes3 libxrender1 libgl1 libxkbcommon0 libsm6 libice6 libegl1 >/dev/null
          pip install -q bpy==5.3.1 scikit-image scipy
      - run: |
          set -- ${{{{ matrix.c }}}}
          if [ "$4" = 1 ]; then export VERT=1 W=810; else export W=1600; fi
          SPP=12 python eps.py $1 $2 $3 out 2>&1 | grep -E "OK|Error|line"
          echo "n=$(echo $1_$2_$3_$4 | tr ':' '-')" >> $GITHUB_ENV
      - uses: actions/upload-artifact@v4
        with: {{ name: "{g}__${{{{ env.n }}}}", path: out }}
  j_{g}:
    needs: [r_{g}]
    if: always()
    runs-on: ubuntu-latest
    steps:
      - run: sudo apt-get update -q && sudo apt-get install -yq ffmpeg >/dev/null
      - uses: actions/download-artifact@v4
        with: {{ path: fr, pattern: "{g}__*", merge-multiple: true }}
      - run: |
          mkdir o; for s in $(ls fr | sed 's/_.*//' | sort -u); do (cd fr; ls ${{s}}_*.jpg | sed "s/.*/file '&'/" > $s.txt); ffmpeg -v error -r 24 -f concat -safe 0 -i fr/$s.txt -c:v libx264 -crf 13 -preset medium -pix_fmt yuv420p o/$s.mp4; done; ls fr/*.jpg > o/list.txt
          cd o; git init -q -b susuman-3d-out-{g}; git config user.name "Hassan Ali"; git config user.email "hassanaliarshad110@users.noreply.github.com"; git add -A; git commit -qm "3D render {g}"
          git push -q -f "https://x-access-token:${{{{ secrets.GITHUB_TOKEN }}}}@github.com/${{{{ github.repository }}}}" susuman-3d-out-{g}
'''
    prev=g
open('/home/claude/r3d2/.github/workflows/render3d.yml','w').write(y)
