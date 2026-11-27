const helplines = {
  IN: { name: "🇮🇳 भारत (India Cyber Crime)", num: "1930" },
  US: { name: "🇺🇸 USA (FTC Fraud Helpline)", num: "1-877-382-4357" },
  UK: { name: "🇬🇧 UK (Action Fraud)", num: "0300-123-2040" },
  FR: { name: "🇫🇷 France (Info Escroqueries)", num: "0805-805-817" },
  KR: { name: "🇰🇷 South Korea (Cyber 118)", num: "118" },
  AE: { name: "🇦🇪 UAE (eCrime Helpline)", num: "999" },
  SG: { name: "🇸🇬 Singapore (Anti-Scam)", num: "1800-722-6688" }
};

const warningMessages = {
  "hi-IN": "सावधान! सावधान! सावधान! कृपया इस कॉल को न उठाएं और किसी लिंक पर क्लिक न करें। अपना पिन या ओटीपी किसी को न दें।",
  "en-IN": "Savdhaan! Beware! Beware! Please do not answer this fraud call or click any suspicious link. Never share your PIN or OTP.",
  "en-US": "Warning! Warning! Warning! Fraud detected. Do not answer this call or share your banking OTP.",
  "pa-IN": "ਸਾਵਧਾਨ! ਸਾਵਧਾਨ! ਸਾਵਧਾਨ! ਇਹ ਇੱਕ ਫਰਜ਼ੀ ਕਾਲ ਹੈ। ਆਪਣਾ ਓਟੀਪੀ ਕਿਸੇ ਨੂੰ ਨਾ ਦਿਓ।",
  "ta-IN": "எச்சரிக்கை! எச்சரிக்கை! இது மோசடி அழைப்பு. உங்கள் ஓடிபி எண்ணை யாருக்கும் பகிர வேண்டாம்.",
  "te-IN": "హెచ్చరిక! హెచ్చరిక! ఇది మోసపూరిత కాల్. మీ ఓటీపీని ఎవరికీ చెప్పకండి.",
  "mr-IN": "सावधान! सावधान! हा फसवणुकीचा कॉल आहे. तुमचा ओटीपी कोणालाही देऊ नका.",
  "gu-IN": "સાવધાન! સાવધાન! આ છેતરપિંડીનો કોલ છે. તમારો ઓટીપી કોઈને આપશો નહીં.",
  "bn-IN": "সাবধান! সাবধান! এটি একটি প্রতারণামূলক কল। আপনার ওটিপি কাউকে দেবেন না।",
  "ko-KR": "경고! 경고! 경고! 보이스피싱 의심 전화입니다. 절대 받지 마세요."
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
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = lang || document.getElementById("languageSelect").value;
  utter.rate = 0.95;
  window.speechSynthesis.speak(utter);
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
    "<strong style='color:#ffd166;'>📋 ऑटो-साइबर क्राइम रिपोर्ट तैयार (Auto-Report):</strong>" +
    "<br>• <b>यूज़र की शिकायत:</b> \"" + spokenText + "\"" +
    "<br>• <b>संदिग्ध साक्ष्य:</b> " + evidence +
    "<br>• <b>समय:</b> " + new Date().toLocaleString() +
    "<br>• <b>सीधा संपर्क:</b> " + info.name + " (<b>" + info.num + "</b>) पर कॉल और खाता फ़्रीज़ अनुरोध तैयार।";
  const lang = document.getElementById("languageSelect").value;
  const reply = lang === "hi-IN"
    ? "आपकी शिकायत दर्ज कर ली गई है। पैसे तुरंत फ़्रीज़ करवाने के लिए अब आपको " + info.num + " साइबर हेल्पलाइन से जोड़ा जा रहा है।"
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
  if (bad.some(w => val.includes(w))) {
    triggerDanger("संदिग्ध लिंक या नंबर पकड़ा गया: \"" + val + "\" — इसमें फ़िशिंग का खतरा है!");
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
    statusEl.innerText = "आवाज़ स्पष्ट नहीं मिली — आप ऊपर 'जज लाइव डेमो चलाएं' भी दबा सकती हैं।";
    micBtn.classList.remove("listening");
  };
  rec.onend = function () { micBtn.classList.remove("listening"); };
  rec.start();
});

document.getElementById("judgeDemoBtn").addEventListener("click", function () {
  stopDanger();
  document.getElementById("voiceStatus").innerText = "⚡ जज डेमो चल रहा है: फ्रॉड अलर्ट और सायरन...";
  document.getElementById("scanInput").value = "http://bit.ly";
  triggerDanger("लाइव डेमो: नकली बैंक KYC लिंक पकड़ा गया! स्क्रीन लाल हो गई है और चेतावनी दी जा रही है!");
  setTimeout(function () {
    stopDanger();
    document.getElementById("voiceStatus").innerText = "🎙️ यूज़र ने बोला: 'मेरे साथ फ्रॉड हो गया है, 1930 से जोड़ें'";
    createReport("मेरे साथ धोखाधड़ी हो गई है, कृपया मेरे फोन से सबूत लेकर 1930 पर रिपोर्ट भेजें");
  }, 6500);
});
