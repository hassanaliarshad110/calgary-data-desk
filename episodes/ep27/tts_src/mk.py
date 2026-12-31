import json
K = lambda i, t, v='hf_beta', sp=1.05: {'id': i, 'text': t, 'voice': v, 'speed': sp}
M = lambda i, t, asr=1: {'id': i, 'text': t, 'asr': asr, 'voice': 'ur-PK-UzmaNeural', 'rate': '+5%'}
BB = lambda i, t, asr=1: {'id': i, 'text': t, 'asr': asr, 'voice': 'ur-IN-SalmanNeural', 'rate': '-3%', 'pitch': '-8Hz'}
DH = lambda i, t, asr=1: {'id': i, 'text': t, 'asr': asr, 'voice': 'hi-IN-MadhurNeural', 'rate': '+8%', 'pitch': '+25Hz'}
ZM = lambda i, t, asr=1: {'id': i, 'text': t, 'asr': asr, 'voice': 'hi-IN-SwaraNeural', 'rate': '+0%'}
J = {'kokoro': [
  K('b1', 'मेरी टोपी! भालू ले जाएगा!', 'hm_psi'),
  K('k1', 'मिसऽऽ... क़ासिम को सूसू आई हैऽऽ...', 'hf_alpha', 1.0),
  K('k2', 'बाबा, देखो! बासिम फिर जंगले के पार!', 'hf_alpha'),
  K('q1', 'बासिम, रुको! हिलना मत!'),
  K('b2', 'बचाओ! किनारा टूट रहा है!', 'hm_psi'),
  K('q2', 'पकड़ लिया!'),
  K('q3', 'भालू भाई, टोपी वापस करो!'),
  K('b4', 'सॉरी मिस! अब कभी नहीं!', 'hm_psi'),
  K('b3', 'एक सुनहरे सुपरहीरो ने मुझे बचाया!', 'hm_psi'),
  K('sk1', 'मामा! ऊपर देखो!', 'hf_alpha'),
 ], 'edge': [
  BB('bb1', 'باسم! ٹوپی سے زیادہ ضروری تم ہو!'),
  DH('dh1', 'मैं चिड़िया घर वाले चाचा को बुलाता हूँ!'),
  M('a1', 'سب ٹھیک ہے نا؟ بچے کہاں ہیں؟'),
  ZM('zm2', 'लाइन में रहो! कोई अकेला नहीं जाएगा!'),
  ZM('zm3', 'अच्छा अच्छा! वॉशरूम सामने है, जल्दी!'),
  BB('bb2', 'باسم! تم ٹھیک ہو؟ یہ سنہرا ہیرو کون تھا؟!'),
  ZM('zm4', 'जंगला जानवरों के घर की हद है, उसके पार कभी मत जाना!'),
  DH('dh2', 'कुछ गिर जाए तो चिड़िया घर वालों को बोलो, खुद मत जाओ!'),
  BB('bb3', 'سنہرا سپرہیرو؟ تمہیں دھوپ لگ گئی ہے!'),
  {'id': 'n3', 'text': 'بچو، چڑیا گھر میں جنگلے کے پار کبھی مت جاؤ! ویڈیو اچھی لگی تو LIKE اور SUBSCRIBE کرو!', 'asr': 1, 'voice': 'ur-PK-AsadNeural', 'rate': '+8%'},
 ]}
json.dump(J, open('ep27_lines.json', 'w'), ensure_ascii=False, indent=1)
print(len(J['kokoro']), len(J['edge']))
