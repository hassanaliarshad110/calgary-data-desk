import json
K = lambda i, t, v='hf_beta', sp=1.05: {'id': i, 'text': t, 'voice': v, 'speed': sp}
M = lambda i, t, asr=1: {'id': i, 'text': t, 'asr': asr, 'voice': 'ur-PK-UzmaNeural', 'rate': '+5%'}
LF = lambda i, t, asr=1: {'id': i, 'text': t, 'asr': asr, 'voice': 'ur-IN-GulNeural', 'rate': '+8%', 'pitch': '+20Hz'}
DD = lambda i, t, asr=1: {'id': i, 'text': t, 'asr': asr, 'voice': 'ur-IN-GulNeural', 'rate': '-10%', 'pitch': '-10Hz'}
J = {'kokoro': [
  K('q0', 'बाजी! सीटी रुक ही नहीं रही!'),
  K('k0', 'दादी, रुको! गरम है!', 'hf_alpha'),
  K('k1', 'दादीऽऽ... मुझे डर लग रहा हैऽऽ...', 'hf_alpha', 1.0),
  K('k2', 'दादी, पीछे हटो!', 'hf_alpha'),
  K('q1', 'पहले गैस बंद!'),
  K('q2', 'केप की ढाल!'),
  K('q3', 'अब इसे ठंडा होने दो!'),
  K('dn', 'रसोई सेफ़्टी! गरम कुकर को कभी हाथ मत लगाओ!', 'hm_omega', 1.0),
  K('am', 'और सीटी न रुके, तो बड़ों को बुलाओ!', 'hf_alpha', 1.0),
 ], 'edge': [
  LF('lf1', 'ارے، یہ سیٹی کب سے بج رہی ہے؟'),
  M('a1', 'ہائے! میرا کوکر! میں تو بھول ہی گئی!'),
  DD('dd1', 'میں سیٹی اتار دیتی ہوں...'),
  M('a2', 'سب رسوئی سے باہر! میں کپڑا لاتی ہوں!'),
  DD('dd2', 'آ جا میری بچی، باہر چلتے ہیں!'),
  M('a3', 'گیس کس نے بند کی؟!'),
  LF('lf2', 'کوکر کو ٹھنڈا ہونے دو، پھر کھولنا!'),
  DD('dd3', 'ایک سنہرا بچہ کھڑکی سے اڑا تھا!'),
  M('a6', 'سنہرا بچہ؟ آپ کا چشمہ کہاں ہے؟'),
  {'id': 'zm', 'text': 'बासिम! जंगला मत फाँदो!', 'asr': 1, 'voice': 'hi-IN-SwaraNeural', 'rate': '+0%'},
  {'id': 'n3', 'text': 'بچو، رسوئی میں گرم چیزوں سے دور رہو، بڑوں کو بلاؤ! ویڈیو اچھی لگی تو LIKE اور SUBSCRIBE کرو!', 'asr': 1, 'voice': 'ur-PK-AsadNeural', 'rate': '+8%'},
 ]}
json.dump(J, open('ep26_lines.json', 'w'), ensure_ascii=False, indent=1)
print(len(J['kokoro']), len(J['edge']))
