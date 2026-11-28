const helplines = {
const helplines = {
  IN: { name: "भारत (India Cyber Crime)", num: "1930" },
  US: { name: "USA (FTC Fraud Helpline)", num: "1-877-382-4357" },
  UK: { name: "UK (Action Fraud)", num: "0300-123-2040" },
  KR: { name: "South Korea (Cyber 118)", num: "118" },
  CN: { name: "China (Cyber Police)", num: "110" },
  NP: { name: "Nepal (Cyber Bureau)", num: "9851286770" },
  JP: { name: "Japan (Cyber Crime)", num: "#9110" },
  FR: { name: "France (Info Escroqueries)", num: "0805-805-817" },
  AE: { name: "UAE (eCrime Helpline)", num: "999" },
  SG: { name: "Singapore (Anti-Scam)", num: "1800-722-6688" }
};

const warningMessages = {
  "hi-IN": "सावधान! सावधान! सावधान! स्कैन करने पर यह एक फ्रॉड कॉल या खतरनाक लिंक पाया गया है। कृपया इस कॉल को न उठाएं और इस लिंक पर क्लिक न करें। अपना पिन या ओटीपी किसी को न दें।",
  "en-IN": "Alert! Alert! Alert! Scan complete. This is a detected fraud call or dangerous link. Please do not answer this call and do not click on this link. Never share your PIN or OTP.",
  "en-US": "Warning! Warning! Warning! Scan complete. Fraud call or malicious link detected. Do not answer this call and do not click this link.",
  "pa-IN": "ਸਾਵਧਾਨ! ਸਾਵਧਾਨ! ਸਾਵਧਾਨ! ਸਕੈਨ ਕਰਨ ਤੇ ਇਹ ਇੱਕ ਫਰਜ਼ੀ ਕਾਲ ਜਾਂ ਖਤਰਨਾਕ ਲਿੰਕ ਪਾਇਆ ਗਿਆ ਹੈ। ਕਿਰਪਾ ਕਰਕੇ ਇਸ ਲਿੰਕ ਤੇ ਕਲਿੱਕ ਨਾ ਕਰੋ ਅਤੇ ਆਪਣਾ ਓਟੀਪੀ ਕਿਸੇ ਨੂੰ ਨਾ ਦਿਓ।",
  "ta-IN": "எச்சரிக்கை! எச்சரிக்கை! ஸ்கேன் செய்ததில் இது மோசடி அழைப்பு அல்லது ஆபத்தான இணைப்பு என கண்டறியப்பட்டுள்ளது. இந்த இணைப்பை கிளிக் செய்ய வேண்டாம். உங்கள் ஓடிபியை யாருக்கும் பகிர வேண்டாம்.",
  "te-IN": "హెచ్చరిక! హెచ్చరిక! స్కాన్ చేయగా ఇది మోసపూరిత కాల్ లేదా ప్రమాదకరమైన లింక్ అని తేలింది. దయచేసి ఈ లింక్ పై క్లిక్ చేయకండి. మీ ఓటీపీని ఎవరికీ చెప్పకండి.",
  "mr-IN": "सावधान! सावधान! स्कॅन केल्यावर हा फसवणुकीचा कॉल किंवा धोकादायक लिंक असल्याचे आढळले आहे. कृपया या लिंकवर क्लिक करू नका आणि तुमचा ओटीपी कोणालाही देऊ नका.",
  "gu-IN": "સાવધાન! સાવધાન! સ્કેન કરતા આ એક છેતરપિંડીનો કોલ અથવા જોખમી લિંક હોવાનું જણાયું છે. કૃપા કરીને આ લિંક પર ક્લિક કરશો નહીં અને તમારો ઓટીપી કોઈને આપશો નહીં.",
  "bn-IN": "সাবধান! সাবধান! স্ক্যান করে এটি একটি প্রতারণামূলক কল বা বিপজ্জনক লিঙ্ক হিসেবে শনাক্ত হয়েছে। অনুগ্রহ করে এই লিঙ্কে ক্লিক করবেন না এবং আপনার ওটিপি কাউকে দেবেন না।",
  "kn-IN": "ಎಚ್ಚರಿಕೆ! ಎಚ್ಚರಿಕೆ! ಸ್ಕ್ಯಾನ್ ಮಾಡಿದಾಗ ಇದು ವಂಚನೆಯ ಕರೆ ಅಥವಾ ಅಪಾಯಕಾರಿ ಲಿಂಕ್ ಎಂದು ತಿಳಿದುಬಂದಿದೆ. ದಯವಿಟ್ಟು ಈ ಲಿಂಕ್ ಮೇಲೆ ಕ್ಲಿಕ್ ಮಾಡಬೇಡಿ ಮತ್ತು ನಿಮ್ಮ ಒಟಿಪಿಯನ್ನು ಯಾರಿಗೂ ನೀಡಬೇಡಿ.",
  "ml-IN": "മുന്നറിയിപ്പ്! മുന്നറിയിപ്പ്! സ്കാൻ ചെയ്തതിൽ ഇതൊരു തട്ടിപ്പ് കോളോ അപകടകരമായ ലിങ്കോ ആണെന്ന് കണ്ടെത്തി. ദയവായി ഈ ലിങ്കിൽ ക്ലിക്ക് ചെയ്യരുത്, നിങ്ങളുടെ ഒടിപി ആർക്കും നൽകരുത്.",
  "or-IN": "ସାବଧାନ! ସାବଧାନ! ସ୍କାନ୍ କରିବାରୁ ଏହା ଏକ ଠକେଇ କଲ୍ କିମ୍ବା ବିପଦଜନକ ଲିଙ୍କ୍ ବୋଲି ଜଣାପଡିଛି। ଦୟାକରି ଏହି ଲିଙ୍କରେ କ୍ଲିକ୍ କରନ୍ତୁ ନାହିଁ ଏବଂ ଆପଣଙ୍କ ଓଟିପି କାହାକୁ ଦିଅନ୍ତୁ ନାହିଁ।",
  "ur-IN": "خبردار! خبردار! اسکین کرنے پر یہ ایک فراڈ کال یا خطرناک لنک پایا گیا ہے۔ براہ کرم اس لنک پر کلک نہ کریں اور اپنا او ٹی پی کسی کو نہ بتائیں۔",
  "as-IN": "সাৱধান! সাৱধান! স্কেন কৰাত এইটো এটা প্ৰৱঞ্চনামূলক কল বা বিপজ্জনক লিংক বুলি ধৰা পৰিছে। অনুগ্ৰহ কৰি এই লিংকত ক্লিক নকৰিব আৰু আপোনাৰ অ'টিপি কাকো নিদিব।",
  "mai-IN": "सावधान! सावधान! स्कैन केला पर ई एकटा ठगी कॉल आ खतरनाक लिंक भेटल अछि। कृपया एहि लिंक पर क्लिक नहि करू आ अपन ओटीपी ककरो नहि दिअ।",
  "ne-NP": "सावधान! सावधान! स्क्यान गर्दा यो एक ठगी कल वा खतरनाक लिङ्क भएको पत्ता लागेको छ। कृपया यो लिङ्कमा क्लिक नगर्नुहोस् र आफ्नो ओटीपी कसैलाई नदिनुहोस्।",
  "fr-FR": "Alerte ! Alerte ! L'analyse a détecté un appel frauduleux ou un lien dangereux. Ne cliquez pas sur ce lien et ne partagez jamais votre code OTP.",
  "es-ES": "¡Alerta! ¡Alerta! El escaneo detectó una llamada fraudulenta o un enlace peligroso. No haga clic en este enlace ni comparta su código OTP.",
  "de-DE": "Warnung! Warnung! Der Scan hat einen Betrugsanruf oder gefährlichen Link erkannt. Klicken Sie nicht auf diesen Link und geben Sie keine OTP weiter.",
  "ja-JP": "警告！警告！スキャンの結果、詐欺の電話または危険なリンクと判定されました。このリンクをクリックせず、暗証番号や認証コードを教えないでください。",
  "ko-KR": "경고! 경고! 스캔 결과 보이스피싱 전화 또는 위험한 링크로 확인되었습니다. 이 링크를 클릭하지 마시고 인증번호를 절대 알려주지 마세요.",
  "zh-CN": "警告！警告！扫描发现这是诈骗电话或危险链接。请勿点击此链接，切勿向任何人透露您的密码或验证码。",
  "ar-SA": "تحذير! تحذير! أظهر الفحص أن هذه مكالمة احتيالية أو رابط خطير. يرجى عدم النقر على هذا الرابط وعدم مشاركة رمز التحقق مع أي شخص.",
  "ru-RU": "Внимание! Внимание! Проверка выявила мошеннический звонок или опасную ссылку. Не переходите по этой ссылке и никому не сообщайте код из СМС.",
  "pt-BR": "Alerta! Alerta! A verificação detectou uma chamada fraudulenta ou link perigoso. Não clique neste link e nunca compartilhe seu código OTP."
};

function playSirenTone() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(750, ctx.currentTime);
    osc.frequency.linearRampToValueAtTime(1150, ctx.currentTime + 0.45);
    osc.frequency.linearRampToValueAtTime(750, ctx.currentTime + 0.9);
    gain.gain.setValueAtTime(0.3, ctx.currentTime);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 1.3);
  } catch (e) {}
}

function speakAlert(text, lang) {
  if (!("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const targetLang = lang || document.getElementById("languageSelect").value;
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = targetLang;
  utter.rate = 0.95;
  utter.pitch = 1.0;

  const voices = window.speechSynthesis.getVoices();
  const shortLang = targetLang.slice(0, 2).toLowerCase();
  const matchedVoice =
    voices.find(v => v.lang.toLowerCase() === targetLang.toLowerCase()) ||
    voices.find(v => v.lang.toLowerCase().startsWith(shortLang));
  if (matchedVoice) {
    utter.voice = matchedVoice;
  }

  setTimeout(function () {
    window.speechSynthesis.speak(utter);
  }, 150);
}

function triggerDanger(reason) {
  document.body.classList.add("danger-mode");
  playSirenTone();
  const lang = document.getElementById("languageSelect").value;
  const msg = warningMessages[lang] || warningMessages["hi-IN"];
  document.getElementById("outputArea").innerHTML =
    "<strong style='color:#ffccd5;'>🚨 हाई अलर्ट (FRAUD DETECTED):</strong> " + reason +
    "<br><br><strong>आवाज़ चेतावनी:</strong> \"" + msg + "\"";
  speakAlert(msg, lang);
}

function stopDanger() {
  document.body.classList.remove("danger-mode");
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
}

function createReport(spokenText) {
  const code = document.getElementById("countrySelect").value;
  const info = helplines[code] || helplines.IN;
  const evidence = document.getElementById("scanInput").value || "+91-98XXX-XXXXX (Unknown Fraud Caller)";
  document.getElementById("outputArea").innerHTML =
    "<strong style='color:#ffd166;'>📄 ऑटो-साइबर क्राइम रिपोर्ट तैयार (Auto-Report):</strong>" +
    "<br><b>यूज़र की शिकायत:</b> \"" + spokenText + "\"" +
    "<br><b>संदिग्ध साक्ष्य:</b> " + evidence +
    "<br><b>समय:</b> " + new Date().toLocaleString() +
    "<br><b>सीधा संपर्क:</b> " + info.name + " (<b>" + info.num + "</b>) पर कॉल और खाता फ्रीज़ अनुरोध तैयार।";
  const lang = document.getElementById("languageSelect").value;
  const reply = lang === "hi-IN"
    ? "आपकी शिकायत दर्ज कर ली गई है। पैसे तुरंत फ्रीज़ करवाने के लिए अब आपको " + info.num + " साइबर हेल्पलाइन से जोड़ा जा रहा है।"
    : "Your fraud report is ready. Connecting you immediately to cyber helpline " + info.num + ".";
  speakAlert(reply, lang);
}

document.getElementById("countrySelect").addEventListener("change", function () {
  const info = helplines[this.value] || helplines.IN;
  document.getElementById("countryLabel").innerText = info.name;
  document.getElementById("helplineNumber").innerText = info.num;
  document.getElementById("callLink").href = "tel:" + info.num;
});

document.getElementById("stopAlarmBtn").addEventListener("click", stopDanger);

document.getElementById("fakeCallBtn").addEventListener("click", function () {
  document.getElementById("scanInput").value = "+92-8800-FRAUD-KYC (Unknown Lottery/KYC Call)";
  triggerDanger("अज्ञात विदेशी नंबर से बैंक KYC और OTP मांगने वाली संदिग्ध कॉल पहचानी गई!");
});

document.getElementById("scanBtn").addEventListener("click", function () {
  const val = document.getElementById("scanInput").value.trim().toLowerCase();
  if (!val) {
    document.getElementById("fakeCallBtn").click();
    return;
  }
  const bad = ["http", "bit.ly", "kyc", "lottery", "otp", "bank", "prize", "win", "92", "unknown", "block", "urgent", "apk"];
  if (bad.some(function (w) { return val.includes(w); })) {
    triggerDanger("संदिग्ध लिंक या नंबर पकड़ा गया: \"" + val + "\" - इसमें फ़िशिंग का खतरा है!");
  } else {
    stopDanger();
    const safe = "यह नंबर या संदेश सुरक्षित प्रतीत होता है। फिर भी किसी अनजान को OTP न दें।";
    document.getElementById("outputArea").innerHTML = "<strong style='color:#00f5d4;'>✅ सुरक्षित:</strong> " + safe;
    speakAlert(safe, document.getElementById("languageSelect").value);
  }
});

document.getElementById("micBtn").addEventListener("click", function () {
  const statusEl = document.getElementById("voiceStatus");
  const micBtn = document.getElementById("micBtn");
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) {
    statusEl.innerText = "डेमो मोड: 'मेरे साथ ऑनलाइन धोखाधड़ी हो गई है, मदद करें'";
    createReport("मेरे साथ ऑनलाइन धोखाधड़ी हो गई है, कृपया साइबर हेल्पलाइन से जोड़ें");
    return;
  }
  const rec = new SR();
  rec.lang = document.getElementById("languageSelect").value;
  micBtn.classList.add("listening");
  statusEl.innerText = "🎙️ सुन रहा हूँ... अपनी भाषा में बोलें...";
  rec.onresult = function (e) {
    const text = e.results[0][0].transcript;
    statusEl.innerText = "आपने कहा: \"" + text + "\"";
    createReport(text);
  };
  rec.onerror = function () {
    statusEl.innerText = "आवाज़ स्पष्ट नहीं मिली - आप ऊपर 'जज लाइव डेमो चलाएं' भी दबा सकती हैं।";
  IN: { name: "भारत (India Cyber Crime)", num: "1930" },
  US: { name: "USA (FTC Fraud Helpline)", num: "1-877-382-4357" },
  UK: { name: "UK (Action Fraud)", num: "0300-123-2040" },
  KR: { name: "South Korea (Cyber 118)", num: "118" },
  CN: { name: "China (Cyber Police)", num: "110" },
  NP: { name: "Nepal (Cyber Bureau)", num: "9851286770" },
  JP: { name: "Japan (Cyber Crime)", num: "#9110" },
  FR: { name: "France (Info Escroqueries)", num: "0805-805-817" },
  AE: { name: "UAE (eCrime Helpline)", num: "999" },
  SG: { name: "Singapore (Anti-Scam)", num: "1800-722-6688" }
};

const warningMessages = {
  "hi-IN": "सावधान! सावधान! सावधान! स्कैन करने पर यह एक फ्रॉड कॉल या खतरनाक लिंक पाया गया है। कृपया इस कॉल को न उठाएं और इस लिंक पर क्लिक न करें। अपना पिन या ओटीपी किसी को न दें।",
  "en-IN": "Alert! Alert! Alert! Scan complete. This is a detected fraud call or dangerous link. Please do not answer this call and do not click on this link. Never share your PIN or OTP.",
  "en-US": "Warning! Warning! Warning! Scan complete. Fraud call or malicious link detected. Do not answer this call and do not click this link.",
  "pa-IN": "ਸਾਵਧਾਨ! ਸਾਵਧਾਨ! ਸਾਵਧਾਨ! ਸਕੈਨ ਕਰਨ ਤੇ ਇਹ ਇੱਕ ਫਰਜ਼ੀ ਕਾਲ ਜਾਂ ਖਤਰਨਾਕ ਲਿੰਕ ਪਾਇਆ ਗਿਆ ਹੈ। ਕਿਰਪਾ ਕਰਕੇ ਇਸ ਲਿੰਕ ਤੇ ਕਲਿੱਕ ਨਾ ਕਰੋ ਅਤੇ ਆਪਣਾ ਓਟੀਪੀ ਕਿਸੇ ਨੂੰ ਨਾ ਦਿਓ।",
  "ta-IN": "எச்சரிக்கை! எச்சரிக்கை! ஸ்கேன் செய்ததில் இது மோசடி அழைப்பு அல்லது ஆபத்தான இணைப்பு என கண்டறியப்பட்டுள்ளது. இந்த இணைப்பை கிளிக் செய்ய வேண்டாம். உங்கள் ஓடிபியை யாருக்கும் பகிர வேண்டாம்.",
  "te-IN": "హెచ్చరిక! ஹெచ్చరిక! స్కాన్ చేయగా ఇది మోసపూరిత కాల్ లేదా ప్రమాదకరమైన లింక్ అని తేలింది. దయచేసి ఈ లింక్ పై క్लीక్ చేయకండి. మీ ఓటీపీని ఎవరికీ చెప్పకండి.",
  "mr-IN": "सावधान! सावधान! स्कॅन केल्यावर हा फसवणुकीचा कॉल किंवा धोकादायक लिंक असल्याचे आढळले आहे. कृपया या लिंकवर क्लिक करू नका आणि तुमचा ओटीपी कोणालाही देऊ नका.",
  "gu-IN": "સાવધાન! સાવધાન! સ્કેન કરતા આ એક છેતરપિંડીનો કોલ અથવા જોખમી લિંક હોવાનું જણાયું છે. કૃપા કરીને આ લિંક પર ક્લિક કરશો નહીં અને તમારો ઓटीપી કોઈને આપશો નહીં.",
  "bn-IN": "সাবধান! সাবধান! স্ক্যান করে এটি একটি প্রতারণামূলক কল বা বিপজ্জনক লিঙ্ক হিসেবে শনাক্ত হয়েছে। অনুগ্রহ করে এই লিঙ্কে ক্লিক করবেন না এবং আপনার ওটিপি কাউকে দেবেন না।",
  "kn-IN": "ಎಚ್ಚರಿಕೆ! ಎಚ್ಚರಿಕೆ! ಸ್ಕ್ಯಾನ್ ಮಾಡಿದಾಗ ಇದು ವಂಚನೆಯ ಕರೆ ಅಥವಾ ಅಪಾಯಕಾರಿ ಲಿಂಕ್ ಎಂದು ತಿಳಿದುಬಂದಿದೆ. ದಯವಿಟ್ಟು ಈ ಲಿಂಕ್ ಮೇಲೆ ಕ್ಲಿಕ್ ಮಾಡಬೇಡಿ regiments ನಿಮ್ಮ ಒಟಿಪಿಯನ್ನು ಯಾರಿಗೂ ನೀಡಬೇಡಿ.",
  "ml-IN": "മുന്നറിയിപ്പ്! മുന്നറിയിപ്പ്! സ്കാൻ ചെയ്തതിൽ ഇതൊരു തട്ടിപ്പ് കോളോ അപകടകരമായ ലിങ്കോ ആണെന്ന് കണ്ടെത്തി. ദയവായി ഈ ലിങ്കിൽ ക്ലിക്ക് ചെയ്യരുത്, നിങ്ങളുടെ ഒടിപി ആർക്കും നൽകരുത്.",
  "or-IN": "ସାବଧାନ! ସାବଧାନ! ସ୍କାନ୍ କରିବାରୁ ଏହା ଏକ ଠକେଇ କଲ୍ କିମ୍ବା ବିପଦଜନକ ଲିଙ୍କ୍ ବୋଲି ଜଣାପଡିଛି। ଦୟାକରି ଏହି ଲିଙ୍କରେ କ୍ଲିକ୍ କରନ୍ତୁ ନାହିଁ ଏବଂ ଆପଣଙ୍କ ଓଟିପି କାହାକୁ ଦିଅନ୍ତୁ ନାହିଁ।",
  "ur-IN": "خبردار! خبردار! اسکین کرنے پر یہ एक فراڈ کال یا خطرناک لنک پایا گیا ہے۔ براہ کرم اس لنک پر کلک نہ کریں اور اپنا او ٹی پی کسی کو نہ بتائیں۔",
  "as-IN": "সাৱধান! সাৱধান! স্কেন কৰাত এইটো এটা প্ৰৱঞ্চনামূলক কল বা বিপজ্জনক লিংক বুলি ধৰা পৰিছে। অনুগ্ৰহ কৰি এই লিংকত ক্লিক নকৰিব আৰু আপোনাৰ অ'টিপি কাকো নিদিব।",
  "mai-IN": "सावधान! सावधान! स्कैन केला पर ई एकटा ठगी कॉल आ खतरनाक लिंक भेटल अछि। कृपया एहि लिंक पर क्लिक नहि करू आ अपन ओटीपी ककरो नहि दिअ।",
  "ne-NP": "सावधान! सावधान! स्क्यान गर्दा यो एक ठगी कल वा खतरनाक लिङ्क भएको पत्ता लागेको छ। कृपया यो लिङ्कमा क्लिक नगर्नुहोस् र आफ्नो ओटीपी कसैलाई नदिनुहोस्।",
  "fr-FR": "Alerte ! Alerte ! L'analyse a détecté un appel frauduleux ou un lien dangereux. Ne cliquez pas sur ce lien et ne partagez jamais votre code OTP.",
  "es-ES": "¡Alerta! ¡Alerta! El escaneo detectó una llamada fraudulenta o un enlace peligroso. No haga clic en este enlace ni comparta su código OTP.",
  "de-DE": "Warnung! Warnung! Der Scan hat einen Betrugsanruf oder gefährlichen Link erkannt. Klicken Sie nicht auf diesen Link und geben Sie keine OTP weiter.",
  "ja-JP": "警告！警告！スキャンの結果、詐欺の電話または危険なリンクと判定されました。このリンクをクリックせず、暗証番号や認証コードを教えないでください。",
  "ko-KR": "경고! 경고! 스캔 결과 보이스피싱 전화 또는 위험한 링크로 확인되었습니다. 이 링크를 클릭하지 마시고 인증번호를 절대 알려주지 마세요.",
  "zh-CN": "警告！警告！扫描发现这是诈骗电话或危险链接。请勿点击此链接，切勿向任何人透露您的密码或验证码。",
  "ar-SA": "تحذير! تحذير! أظهر الفحص أن هذه مكالمة احتيالية أو رابط خطير. يرجى عدم النقر على هذا الرابط وعدم مشاركة رمز التحقق مع أي شخص.",
  "ru-RU": "Внимание! Внимание! Проверка выявила мошеннический звонок или опасную ссылку. Не переходите по этой ссылке и никому не сообщайте код из СМС.",
  "pt-BR": "Alerta! Alerta! A verificação detectou uma chamada fraudulenta ou link perigoso. Não clique neste link e nunca compartilhe seu código OTP."
};

function playSirenTone() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(750, ctx.currentTime);
    osc.frequency.linearRampToValueAtTime(1150, ctx.currentTime + 0.45);
    osc.frequency.linearRampToValueAtTime(750, ctx.currentTime + 0.9);
    gain.gain.setValueAtTime(0.3, ctx.currentTime);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 1.3);
  } catch (e) {}
}

function speakAlert(text, lang) {
  if (!("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const targetLang = lang || document.getElementById("languageSelect").value;
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = targetLang;
  utter.rate = 0.95;
  utter.pitch = 1.0;

  const voices = window.speechSynthesis.getVoices();
  const shortLang = targetLang.split("-").toLowerCase();
  const matchedVoice =
    voices.find(v => v.lang.toLowerCase() === targetLang.toLowerCase()) ||
    voices.find(v => v.lang.toLowerCase().startsWith(shortLang));
  if (matchedVoice) {
    utter.voice = matchedVoice;
  }

  setTimeout(() => {
    window.speechSynthesis.speak(utter);
  }, 150);
}

function triggerDanger(reason) {
  document.body.classList.add("danger-mode");
  playSirenTone();
  const lang = document.getElementById("languageSelect").value;
  const msg = warningMessages[lang] || warningMessages["hi-IN"];
  document.getElementById("outputArea").innerHTML =
    "<strong style='color:#ffccd5;'>🚨 हाई अलर्ट (FRAUD DETECTED):</strong> " + reason +
    "<br><br><strong>आवाज़ चेतावनी:</strong> \"" + msg + "\"";
  speakAlert(msg, lang);
}

function stopDanger() {
  document.body.classList.remove("danger-mode");
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
}

function createReport(spokenText) {
  const code = document.getElementById("countrySelect").value;
  const info = helplines[code] || helplines.IN;
  const evidence = document.getElementById("scanInput").value || "+91-98XXX-XXXXX (Unknown Fraud Caller)";
  document.getElementById("outputArea").innerHTML =
    "<strong style='color:#ffd166;'>📄 ऑटो-साइबर क्राइम रिपोर्ट तैयार (Auto-Report):</strong>" +
    "<br><b>यूज़र की शिकायत:</b> \"" + spokenText + "\"" +
    "<br><b>संदिग्ध साक्ष्य:</b> " + evidence +
    "<br><b>समय:</b> " + new Date().toLocaleString() +
    "<br><b>सीधा संपर्क:</b> " + info.name + " (<b>" + info.num + "</b>) पर कॉल और खाता फ्रीज़ अनुरोध तैयार।";
  const lang = document.getElementById("languageSelect").value;
  const reply = lang === "hi-IN"
    ? "आपकी शिकायत दर्ज कर ली गई है। पैसे तुरंत फ्रीज़ करवाने के लिए अब आपको " + info.num + " साइबर हेल्पलाइन से जोड़ा जा रहा है।"
    : "Your fraud report is ready. Connecting you immediately to cyber helpline " + info.num + ".";
  speakAlert(reply, lang);
}

document.getElementById("countrySelect").addEventListener("change", function () {
  const info = helplines[this.value] || helplines.IN;
  document.getElementById("countryLabel").innerText = info.name;
  document.getElementById("helplineNumber").innerText = info.num;
  document.getElementById("callLink").href = "tel:" + info.num;
});

document.getElementById("stopAlarmBtn").addEventListener("click", stopDanger);

document.getElementById("fakeCallBtn").addEventListener("click", function () {
  document.getElementById("scanInput").value = "+92-8800-FRAUD-KYC (Unknown Lottery/KYC Call)";
  triggerDanger("अज्ञान विदेशी नंबर से बैंक KYC और OTP मांगने वाली संदिग्ध कॉल पहचानी गई!");
});

document.getElementById("scanBtn").addEventListener("click", function () {
  const val = document.getElementById("scanInput").value.trim().toLowerCase();
  if (!val) {
    document.getElementById("fakeCallBtn").click();
    return;
  }
  const bad = ["http", "bit.ly", "kyc", "lottery", "otp", "bank", "prize", "win", "92", "unknown", "block", "urgent", "apk"];
  if (bad.some(w => val.includes(w))) {
    triggerDanger("संदिग्ध लिंक या नंबर पकड़ा गया: \"" + val + "\" - इसमें फ़िशिंग का खतरा है!");
  } else {
    stopDanger();
    const safe = "यह नंबर या संदेश सुरक्षित प्रतीत होता है। फिर भी किसी अनजान को OTP न दें।";
    document.getElementById("outputArea").innerHTML = "<strong style='color:#00f5d4;'>✅ सुरक्षित:</strong> " + safe;
    speakAlert(safe, document.getElementById("languageSelect").value);
  }
});

document.getElementById("micBtn").addEventListener("click", function () {
  const statusEl = document.getElementById("voiceStatus");
  const micBtn = document.getElementById("micBtn");
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) {
    statusEl.innerText = "डेमो मोड: 'मेरे साथ ऑनलाइन धोखाधड़ी हो गई है, मदद करें'";
    createReport("मेरे साथ ऑनलाइन धोखाधड़ी हो गई है, कृपया साइबर हेल्पलाइन से जोड़ें");
    return;
  }
  const rec = new SR();
  rec.lang = document.getElementById("languageSelect").value;
  micBtn.classList.add("listening");
  statusEl.innerText = "🎙️ सुन रहा हूँ... अपनी भाषा में बोलें...";
  rec.onresult = function (e) {
    const text = e.results.transcript;
    statusEl.innerText = "आपने कहा: \"" + text + "\"";
    createReport(text);
  };
  rec.onerror = function () {
    statusEl.innerText = "आवाज़ स्पष्ट नहीं मिली - आप ऊपर 'जज लाइव डेमो चलाएं' भी दबा सकती हैं।";
    micBtn.classList.remove("listening");
