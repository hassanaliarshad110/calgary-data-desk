import json
K = lambda i, t, v='hf_beta', sp=1.05: {'id': i, 'text': t, 'voice': v, 'speed': sp}
M = lambda i, t, asr=1: {'id': i, 'text': t, 'asr': asr, 'voice': 'ur-PK-UzmaNeural', 'rate': '+5%'}
B = lambda i, t, asr=1: {'id': i, 'text': t, 'asr': asr, 'voice': 'ur-IN-SalmanNeural', 'rate': '-3%', 'pitch': '-8Hz'}
OG = lambda i, t, asr=1: {'id': i, 'text': t, 'asr': asr, 'voice': 'hi-IN-MadhurNeural', 'rate': '-5%', 'pitch': '-20Hz'}
AM = lambda i, t, asr=1: {'id': i, 'text': t, 'asr': asr, 'voice': 'ur-IN-SalmanNeural', 'rate': '-5%', 'pitch': '-15Hz'}
J = {'kokoro': [
  K('bs1', 'मेरी ब्रेक नहीं लग रही!', 'hm_psi'),
  K('q0', 'बाजी! मेरा केप!'),
  K('k0', 'श्श्श! सुनो... बासिम चिल्ला रहा है!', 'hf_alpha'),
  K('bs2', 'चप्पल से रोक रहा हूँ... रुक ही नहीं रही!', 'hm_psi'),
  K('k1', 'मामाऽऽ... वो मेरा स्कूल प्रोजेक्ट का कपड़ा हैऽऽ...', 'hf_alpha', 1.0),
  K('k2', 'उफ़! ये ले, मेरा दुपट्टा!', 'hf_alpha'),
  K('q1', 'बासिम! मैं आ रहा हूँ!'),
  K('q2', 'ये दुपट्टा तो उल्टा उड़ता है!'),
  K('bs3', 'आगे बस है!', 'hm_psi'),
  K('q3', 'पकड़ लिया!'),
  K('bs4', 'हाँ... एक सुनहरा हीरो आया और साइकिल रोक दी!', 'hm_psi'),
  K('bs5', 'अब रोज़ चेक करूँगा!', 'hm_psi'),
  K('k3', 'मामाऽऽ... मेरा प्रोजेक्ट गीला हो गयाऽऽ...', 'hf_alpha', 1.0),
  K('ck', 'मामा! कुकर फटने वाला है!', 'hf_alpha'),
 ], 'edge': [
  AM('am1', 'باسم! نیچے بڑی سڑک ہے!'),
  OG('og1', 'रुको! सब गाड़ियाँ रुको!'),
  B('bb1', 'یہ تو باسم ہے! میں جاتا ہوں!'),
  M('a2', 'پہلے بتاؤ، یہ لال کپڑا کس کا ہے؟'),
  M('a3', 'اچھا اچھا، مت رو! پہلے اسے دھو دیتی ہوں!'),
  OG('og2', 'बस रोको! रोको!'),
  B('bb2', 'باسم! تم ٹھیک ہو؟'),
  AM('am2', 'بریک کا تار ٹوٹا ہوا ہے! ابھی ٹھیک کرتا ہوں۔'),
  OG('og3', 'साइकिल चलाने से पहले ब्रेक चेक करो!'),
  B('bb3', 'باسم کہہ رہا ہے، لال کپڑے والا ہیرو آیا تھا!'),
  M('a6', 'لال کپڑے والا؟ یہ والا لال کپڑا؟'),
  {'id': 'n3', 'text': 'بچو، سائیکل چلانے سے پہلے بریک ضرور چیک کرو! ویڈیو اچھی لگی تو LIKE اور SUBSCRIBE کرو!', 'asr': 1, 'voice': 'ur-PK-AsadNeural', 'rate': '+8%'},
 ]}
json.dump(J, open('ep25_lines.json', 'w'), ensure_ascii=False, indent=1)
print(len(J['kokoro']), len(J['edge']))
