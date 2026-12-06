import json
K = lambda i, t, v='hf_beta', sp=1.05: {'id': i, 'text': t, 'voice': v, 'speed': sp}
M = lambda i, t, asr=0: {'id': i, 'text': t, 'asr': asr, 'voice': 'ur-PK-UzmaNeural', 'rate': '+5%'}
B = lambda i, t, asr=0: {'id': i, 'text': t, 'asr': asr, 'voice': 'ur-IN-SalmanNeural', 'rate': '-3%', 'pitch': '-8Hz'}
A = lambda i, t, asr=0: {'id': i, 'text': t, 'asr': asr, 'voice': 'ur-IN-SalmanNeural', 'rate': '-5%', 'pitch': '-15Hz'}
J = {'kokoro': [
  K('b1', 'बचाओ! रस्सी खुल गई!', 'hm_psi'),
  K('d1', 'कोई पानी में नहीं उतरेगा! बहुत गहरा है!', 'hm_omega', .92),
  K('k1', 'मामाऽऽ... मुझे डर लग रहा हैऽऽ... मेरा हाथ पकड़ोऽऽ...', 'hf_alpha', 1.0),
  K('b2', 'झरना आ रहा है! बचाओऽऽ!', 'hm_psi'),
  K('q1', 'रस्सी पकड़ ली! घबराओ मत, बसीम!'),
  K('b3', 'रस्सी टूट गई!', 'hm_psi'),
  K('q2', 'और ये रही तुम्हारी कश्ती!'),
  K('q3', 'पानी के पास हमेशा बड़ों के साथ रहो, दोस्त!'),
  K('k2', 'बाबाऽऽ... मुझे भी कश्ती में बैठना हैऽऽ...', 'hf_alpha', 1.0),
  K('x2', 'अरे! मुन्नी उड़ रही है!', 'hm_psi'),
 ], 'edge': [
  B('bb1', 'بسیم، بیٹھے رہو! ہلنا مت!'),
  A('m1', 'آگے جھرنا ہے! وہاں پانی نیچے گرتا ہے!'),
  M('a1', 'ہائے! بسیم نے LIFE JACKET بھی نہیں پہنی!', 1),
  A('m2', 'میں لمبی رسی لاتا ہوں!'),
  M('a4', 'اچھا اچھا، رو مت! ادھر آؤ میری جان!'),
  {'id': 'l1', 'text': 'کشتی جھرنے سے گر رہی ہے!', 'asr': 0, 'voice': 'ur-IN-GulNeural', 'rate': '+8%', 'pitch': '+20Hz'},
  A('m3', 'آج سے سب LIFE JACKET پہنیں گے! اور کشتی مضبوط رسی سے بندھے گی!', 1),
  B('bb2', 'میں نے دیکھا... ایک سپر ہیرو پانی کے اوپر اڑ رہا تھا!', 1),
  B('bb3', 'بالکل نہیں! پہلے LIFE JACKET، پھر بابا کے ساتھ!', 1),
  {'id': 'n3', 'text': 'بچو، پانی کے پاس ہمیشہ بڑوں کے ساتھ رہو، اور LIFE JACKET پہنو! ویڈیو اچھی لگی تو LIKE اور SUBSCRIBE کرو!', 'asr': 1, 'voice': 'ur-PK-AsadNeural', 'rate': '+8%'},
 ]}
json.dump(J, open('ep16_lines.json', 'w'), ensure_ascii=False, indent=1)
print(len(J['kokoro']), len(J['edge']))
