import pathlib
h=pathlib.Path(__file__).resolve().parent
(h/'scene.js').write_text((h/'scene_src.js').read_text().replace('__AB__',(h/'ab_naturalearth.json').read_text()))
