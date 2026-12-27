"""Write the YouTube title/description/tags for a danger-first compilation from <out>.chapters.json.
Usage: python3 comp_meta.py <chapters.json> <out.json> [title] [tags JSON] [cast line]"""
import sys, json
ch = json.load(open(sys.argv[1]))
EP = {1: ('Mano Billi Ko Bachao', '-70Gg8PqdOM', 'Ped par khud mat chadhna, badon ko bulao'),
      2: ('Barish Mein Pilla', 'eZijPMb29N0', 'Barish ke paani mein mat khelo, badon ko bulao'),
      3: ('Patang Aur Kabootar', 'ZuUMi_oLv3A', 'Manjha parindon ko zakhmi karta hai, saada dhaaga use karo'),
      4: ('Ice Cream Wala Thela', 'ZDBCuH5FKfk', 'Sadak par mat khelo, dhalaan par khadi gaadi se door raho'),
      5: ('Bandar Ne Chashma Churaya', 'TVRY95uRGb8', 'Janwaron ko tang mat karo, unse pyaar karo'),
      6: ('Mele Mein Gum', 'g5bEc_L5Zhc', 'Mele mein Mama Baba ka haath pakad ke rakho, apna naam-pata yaad rakho'),
      7: ('Injection Se Dar', 'NZQsXHh-H6k', 'Doctor se daro mat, doctor hamare dost hote hain'),
      8: ('Gaay Aur Traffic Jam', 'Oh4d887IBqk', 'Sadak par sabr karo, aur janwaron se door raho'),
      9: ('Garmi Mein Parinde', 'n1GPwRwROEk', 'Garmi mein chhat par parindon ke liye paani rakho'),
      10: ('School Ka Pehla Din', '7xgJD-3Wh50', 'Naye bachchon se dosti karo, aur chalti gaadi se door raho'),
      11: ('Train Ka Safar', '584pvKvvzIM', 'Hamesha Mama-Baba ke saath raho, aur platform ke kinaare se door raho'),
      12: ('Cricket Final', 'zgPMgByOrkk', 'Galti ho jaaye to sach bolo, aur pipe ya deewar par kabhi mat chadho'),
      13: ('Dadi Ki Kahani', 'ID3gM7SCj7A', 'Badon ki izzat karo, unki baat suno aur unki madad karo'),
      14: ('Mama Ko Shaq!', 'BDV9MmA0yeA', 'Shahad ki makkhiyon ke chhatte ko kabhi na chhedo, door raho aur badon ko batao'),
      15: ('Rona Mana Hai!', 'pxmnCyIyMDc', 'Bijli ke taar mein phansi patang kabhi khud mat utaaro, seedha badon ko batao'),
      16: ('Kinaare Ki Kashti', 'j4qCPWHf-Ys', 'Paani ke paas hamesha badon ke saath raho'),
      17: ('Gubbare Wali Udaan', '2QK34wK3qfY', 'Gubbare ki dori kabhi haath par mat lapeto'),
      18: ('Baba Ki Selfie', '1Y3jcJTF0ew', 'Selfie ke liye kabhi kinaare par mat jao'),
      19: ('Bakri Le Gayi Copy', '4pPrSamGkxg', 'Janwaron ko pyaar se sambhalo, aur apni cheezein sambhal ke rakho'),
      20: ('Dhund Mein Cycle', '6I1hwSO7pis', 'Dhund mein chamakne wale kapde pehno, aur dheere chalo'),
      21: ('Lift Mein Phanse', '4MtL1_HBoiM', 'Lift mein phanso to ghanti dabao, ghabrao mat'),
      22: ('Sakina Ki Diary', 'D3AZrDGoM_4', 'Kisi ki diary bina pooche mat padho'),
      23: ('Baba Ka Tiffin', 'U-OPGs0uhK4', 'Banti hui imaarat ke neeche kabhi mat khade ho, bado ko bulao'),
      24: ('Angeethi Ka Dhuan', 'kY_ORRh-Hbk', 'Band kamre mein kabhi angeethi jala kar mat so, khidki khuli rakho')}
# one short danger phrase per episode for the description's 2nd line (episodes in chapter order)
HOOK = {1: 'Mano billi ped par', 2: 'Moti pilla naale ki taraf', 3: 'kabootar manjhe mein', 4: 'kulfi ka thela dhalaan par', 5: 'Bandar Mama bijli ke khambe par',
        6: 'nanhi Pari mele mein gum', 7: 'injection ka dar', 8: 'gaay ne poora shehar rok diya', 9: 'chidiya garmi mein giri', 10: 'school van apne aap chal padi',
        11: 'Golu pilla patri par', 12: 'Basim toot-te pipe par', 13: 'Dadi toote jangle par', 14: 'madhumakhiyon ne Dada Abu ko ghera', 15: 'Basim bijli ke khambe par',
        16: 'Basim ki kashti jharne ki taraf', 17: 'Munni gubbaron ke saath hawa mein', 18: 'Baba chhat ke kinaare par',
        19: 'bakri homework ki copy le gayi', 20: 'dhund mein khula gaddha', 21: 'Dadi aur Basim lift mein phanse',
        22: 'aandhi mein raaz ka page udd gaya', 23: 'Baba ka tiffin hook par, eentein Basim ki taraf', 24: 'Dada Abu ke kamre mein dhuan'}
def ts(s): s = int(s); return f'{s // 60}:{s % 60:02d}'
n = len(ch['chapters'])
# optional 5th argument: the week's cast (trim to the characters in the week's episodes)
CAST = sys.argv[5] if len(sys.argv) > 5 else "Qasim (Susuman), Mama, Baba, Sakina Baaji, Dadi, Dada Abu, Basim, Zahra Miss, Latifa Baaji, Officer Gill, Dharmender, Ammar, Kulfi Chacha, Bunty, Guddu, Pari, Noor, Driver Chacha, Bandar Mama, Lali gaay + Chhotu, Mano billi, Moti pilla, Golu pilla, Munni, Chameli bakri, Kabootar, Chidiya"
d = ["Mama ko nahi pata… Qasim hi hai SUUU-SUUU-MAN! 🤫🦸‍♂️",
     ", ".join(HOOK[c['ep']] for c in ch['chapters'][:6]) + "… Susuman sabko bachata hai! " + str(n) + " episodes ek saath, " + ts(ch['duration']).replace(':', ' min ') + " sec — TV par poori family ke saath dekhein. 📺",
     "", "⏱️ Chapters"]
d += [f"{ts(c['start'])} {c['chapter']} (Ep {c['ep']})" for c in ch['chapters']]
d += ["", "▶️ Har episode alag se dekhein:"]
d += [f"Ep {e} – {EP[e][0]}: https://www.youtube.com/watch?v={EP[e][1]}" for e in sorted(c['ep'] for c in ch['chapters'])]
d += ["", "📚 Seekh: " + " • ".join(EP[c['ep']][2] for c in ch['chapters']) + " 🙏", "",
      "👪 Characters: " + CAST,
      "🔔 LIKE aur SUBSCRIBE karo: https://www.youtube.com/channel/UCcRe0XnHPTeqmZeCMGOW0VQ?sub_confirmation=1", "",
      "Susuman | सुसुमैन | سوسومین — Hindi Urdu cartoon for kids", "",
      "#susuman #hindicartoon #urducartoon"]
title = sys.argv[3] if len(sys.argv) > 3 else "बंदर, गाय, बिल्ली… सबको बचाया! Susuman Saare Episodes | Hindi Urdu Cartoon for Kids"
tags = ["susuman", "susuman all episodes", "susuman saare episodes", "susuman cartoon", "suusuu man", "susuman compilation", "सुसुमैन",
        "hindi cartoon", "urdu cartoon", "اردو کارٹون", "kids cartoon", "cartoon compilation", "desi cartoon", "superhero cartoon",
        "bandar wala cartoon", "school wala cartoon", "train wala cartoon", "moral story for kids"]
if len(sys.argv) > 4: tags = json.loads(sys.argv[4])  # optional per-week tag list (JSON)
out = {'title': title, 'description': '\n'.join(d), 'tags': tags}
assert len(title) <= 100 and len(out['description']) < 5000
json.dump(out, open(sys.argv[2], 'w'), indent=1, ensure_ascii=False); print(len(title), len(out['description'])); print(out['description'])
