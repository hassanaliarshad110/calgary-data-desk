import json
K = lambda i, t, v='hf_beta', sp=1.05: {'id': i, 'text': t, 'voice': v, 'speed': sp}
M = lambda i, t, asr=1: {'id': i, 'text': t, 'asr': asr, 'voice': 'ur-PK-UzmaNeural', 'rate': '+5%'}
B = lambda i, t, asr=1: {'id': i, 'text': t, 'asr': asr, 'voice': 'ur-IN-SalmanNeural', 'rate': '-3%', 'pitch': '-8Hz'}
AM = lambda i, t, asr=1: {'id': i, 'text': t, 'asr': asr, 'voice': 'ur-IN-SalmanNeural', 'rate': '-5%', 'pitch': '-15Hz'}
OG = lambda i, t, asr=1: {'id': i, 'text': t, 'asr': asr, 'voice': 'hi-IN-MadhurNeural', 'rate': '-5%', 'pitch': '-20Hz'}
J = {'kokoro': [
  K('k1', 'उसमें तो मामा की बिरयानी है!', 'hf_alpha'),
  K('b1', 'मैं नीचे से पकड़ लूँगा!', 'hm_psi'),
  K('k2', 'मामाऽऽ... मेरे पैर में काँटा चुभ गयाऽऽ...', 'hf_alpha', 1.0),
  K('q1', 'बासिम! वहाँ से हटो!'),
  K('b2', 'बस एक सेकंड... आ गया, आ गया!', 'hm_psi'),
  K('q2', 'दाल बच गई!'),
  K('k3', 'ईंटें गिर रही हैं! बासिम!', 'hf_alpha'),
  K('q3', 'पहले बासिम... टिफ़िन बाद में!'),
  K('b3', 'सॉरी, अम्मार चाचा!', 'hm_psi'),
  K('b5', 'क़ासिम, तुमने सुपरहीरो देखा?', 'hm_psi'),
  K('ks', 'दादा अबू का कमरा धुएँ से भर गया!', 'hf_alpha'),
 ], 'edge': [
  OG('og1', 'अरे! मेरी टोपी पर ये दाल कहाँ से आई?'),
  B('bb1', 'میرا ٹفن! میری بس دو منٹ میں آ جائے گی!'),
  AM('am1', 'گھرنی کی موٹر اٹک گئی! رسی رکتی ہی نہیں!'),
  AM('am2', 'باسم! بنتی عمارت کے نیچے نہیں!'),
  OG('og2', 'सब पीछे हटो! ईंट गिर सकती है!'),
  M('a2', 'ابھی نہیں! پہلے بابا کا ٹفن!'),
  M('a4', 'ہائے! رو مت، رو مت! دکھاؤ جلدی!'),
  AM('am3', 'میں موٹر بند کرتا ہوں!'),
  OG('og4', 'टिफ़िन मेरा! पकड़ लिया!'),
  B('bb2', 'میرا ٹفن؟ بس آ گئی!'),
  OG('og5', 'हाज़िर है, बाबा जी! थोड़ी दाल मेरी टोपी में है!'),
  AM('am4', 'بنتی ہوئی عمارت کے نیچے کبھی مت کھڑے ہو! بڑوں کو بلاؤ!'),
  B('bb3', 'کوئی سنہرا سپر ہیرو میرا ٹفن بچا گیا!'),
  {'id': 'n3', 'text': 'بچو، بنتی ہوئی عمارت کے نیچے کبھی مت کھڑے ہو، بڑوں کو بلاؤ! ویڈیو اچھی لگی تو LIKE اور SUBSCRIBE کرو!', 'asr': 1, 'voice': 'ur-PK-AsadNeural', 'rate': '+8%'},
 ]}
json.dump(J, open('ep23_lines.json', 'w'), ensure_ascii=False, indent=1)
print(len(J['kokoro']), len(J['edge']))
