// MeetPort AI: shared floating assistant for pages other than Home.
(function () {
  const API_BASE = "https://api.meetportapp.com";
(function initConcierge() {
  const fab = document.getElementById("conciergeFab");
  const panel = document.getElementById("conciergePanel");
  if (!fab || !panel) return;
  const log = document.getElementById("conciergeLog");
  const closeBtn = document.getElementById("conciergeClose");
  const speakToggle = document.getElementById("conciergeSpeakToggle");
  const micBtn = document.getElementById("conciergeMic");
  const dictateBtn = document.getElementById("conciergeDictate");
  const form = document.getElementById("conciergeForm");
  const input = document.getElementById("conciergeInput");
  const sendBtn = document.getElementById("conciergeSend");
  const statusEl = document.getElementById("conciergeStatus");

  // ---- Language: Auto follows the traveler's browser language; 14 languages in the picker ----
  const AI_LANGS = [
    ["auto", "Auto"], ["en-US", "English"], ["es-ES", "Español"], ["fr-FR", "Français"], ["pt-BR", "Português"],
    ["de-DE", "Deutsch"], ["it-IT", "Italiano"], ["ar-SA", "العربية"], ["tr-TR", "Türkçe"], ["ru-RU", "Русский"],
    ["uz-UZ", "Oʻzbekcha"], ["zh-CN", "中文"], ["ja-JP", "日本語"], ["ko-KR", "한국어"], ["hi-IN", "हिन्दी"],
  ];
  const langSelect = document.getElementById("conciergeLang");
  function langBase(code) { return String(code || "").replace("_", "-").toLowerCase().split("-")[0]; }
  function supportedLang(code) {
    const b = langBase(code);
    const hit = AI_LANGS.find(([v]) => v !== "auto" && langBase(v) === b);
    return hit ? hit[0] : "";
  }
  function browserLang() {
    const list = (navigator.languages && navigator.languages.length) ? navigator.languages : [navigator.language];
    for (const l of list) { const s = supportedLang(l); if (s) return s; }
    return "en-US";
  }
  let langChoice = "auto";
  let langSaved = false;
  try { const v = localStorage.getItem("meetport_ai_lang"); if (v && AI_LANGS.some(([x]) => x === v)) { langChoice = v; langSaved = true; } } catch {}
  // Default: the traveler's browser language (falls back to Auto when it isn't one of the 14).
  if (!langSaved) {
    const list = (navigator.languages && navigator.languages.length) ? navigator.languages : [navigator.language];
    langChoice = "auto";
    for (const l of list) { const s = supportedLang(l); if (s) { langChoice = s; break; } }
  }
  let lastReplyLang = "";
  function listenLang() { return langChoice === "auto" ? (navigator.language || browserLang() || "en-US") : langChoice; }
  function requestLang() { return langChoice === "auto" ? "auto" : langChoice; }
  function speakLang() { return lastReplyLang || (langChoice === "auto" ? browserLang() : langChoice); }
  if (langSelect) {
    langSelect.value = langChoice;
    langSelect.addEventListener("change", () => {
      langChoice = AI_LANGS.some(([x]) => x === langSelect.value) ? langSelect.value : "auto";
      lastReplyLang = "";
      try { localStorage.setItem("meetport_ai_lang", langChoice); } catch {}
      if (voiceMode) abortVoice();
      if (liveOn && liveState === "listening") { liveTurn++; liveListen(); }
    });
  }

  const history = []; // { role, content }
  let busy = false;
  let speakOn = true;
  try { speakOn = localStorage.getItem("meetport_concierge_speak") !== "off"; } catch {}

  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition || null;
  let recognition = null;
    let voiceMode = "";
  let voiceSession = 0;

  function setStatus(text) { if (statusEl) statusEl.textContent = text || ""; }

  function addMsg(role, text, pending) {
    const el = document.createElement("div");
    el.className = "concierge-msg " + (role === "user" ? "concierge-msg-user" : "concierge-msg-bot") + (pending ? " concierge-msg-pending" : "");
    el.textContent = text;
    log.appendChild(el);
    log.scrollTop = log.scrollHeight;
    return el;
  }

  // ---- Neural voice (English and Spanish), with browser speech as the fallback ----
  let neuralAudio = null;
  let neuralUnlocked = false;
  let neuralSession = null;
  let speechCloseCount = 0;

  function neuralElement() {
    if (!neuralAudio) {
      neuralAudio = document.createElement("audio");
      neuralAudio.id = "meetportAiAudio";
      neuralAudio.preload = "auto";
      neuralAudio.hidden = true;
      neuralAudio.setAttribute("playsinline", "");
      neuralAudio.setAttribute("webkit-playsinline", "");
      document.body.appendChild(neuralAudio);
    }
    return neuralAudio;
  }

  function neuralSilence() {
    const buf = new ArrayBuffer(44 + 160);
    const v = new DataView(buf);
    const put = (o, s) => { for (let i = 0; i < s.length; i++) v.setUint8(o + i, s.charCodeAt(i)); };
    put(0, "RIFF"); v.setUint32(4, 36 + 160, true); put(8, "WAVE"); put(12, "fmt ");
    v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
    v.setUint32(24, 8000, true); v.setUint32(28, 16000, true);
    v.setUint16(32, 2, true); v.setUint16(34, 16, true);
    put(36, "data"); v.setUint32(40, 160, true);
    return "data:audio/wav;base64," + btoa(String.fromCharCode.apply(null, Array.from(new Uint8Array(buf))));
  }

  // Must run synchronously inside a click, tap, or key press to unlock mobile audio.
  function unlockNeuralAudio() {
    try {
      const a = neuralElement();
      if (neuralUnlocked || neuralSession) return;
      a.src = neuralSilence();
      const p = a.play();
      if (p && typeof p.then === "function") p.then(() => { neuralUnlocked = true; }).catch(() => {});
    } catch {}
  }

  function setNeuralTalking(on) {
    fab.classList.toggle("is-speaking", !!on);
    panel.classList.toggle("is-speaking", !!on);
  }

  function clearNeuralAudioEvents() {
    if (!neuralAudio) return;
    neuralAudio.onplaying = neuralAudio.onended = neuralAudio.onerror = null;
  }

  function releaseNeuralUrls(s) {
    if (!s) return;
    s.urls.forEach((u) => { try { URL.revokeObjectURL(u); } catch {} });
    s.urls = [];
  }

  function cancelNeural() {
    const s = neuralSession;
    neuralSession = null;
    if (s) {
      s.cancelled = true;
      s.controllers.forEach((c) => { try { c.abort(); } catch {} });
      s.controllers.clear();
      s.timers.forEach((t) => clearTimeout(t));
      s.timers.clear();
    }
    clearNeuralAudioEvents();
    if (neuralAudio) {
      try { neuralAudio.pause(); } catch {}
      try { if (neuralAudio.getAttribute("src")) neuralAudio.currentTime = 0; } catch {}
    }
    releaseNeuralUrls(s);
    setNeuralTalking(false);
  }

  function stopSpeaking() {
    cancelNeural();
    try {
      if (typeof liveUtterance !== "undefined" && liveUtterance) {
        liveUtterance.onstart = liveUtterance.onend = liveUtterance.onerror = null;
        liveUtterance = null;
      }
    } catch {}
    try { if (window.speechSynthesis) window.speechSynthesis.cancel(); } catch {}
  }

  function neuralLanguage(text, lang) {
    let l = String(lang || "").trim();
    if (!l || l.toLowerCase() === "auto") {
      l = lastReplyLang || (langChoice && langChoice !== "auto" ? langChoice : "");
    }
    const base = !l || l.toLowerCase() === "auto" ? "" : langBase(l);
    if (base && base !== "en" && base !== "es") return "";
    const letters = String(text || "").match(/\p{L}|\p{N}/gu) || [];
    if (!letters.length) return "";
    if (letters.some((ch) => /\p{L}/u.test(ch) && !/\p{Script=Latin}/u.test(ch))) return "";
    if (!base) return "en-US";
    return l;
  }

  // Smaller pieces arrive before the six-second timeout; the next piece loads while one plays.
  function neuralChunks(text) {
    if (text.length <= 110) return [text];
    const out = [];
    let rest = text.trim();
    while (rest) {
      const limit = out.length ? 110 : 90;
      if (rest.length <= limit) { out.push(rest); break; }
      const head = rest.slice(0, limit + 1);
      let cut = -1;
      const re = /[.!?]["')\]]?(?=\s)/g;
      let m;
      while ((m = re.exec(head))) {
        if (m.index + m[0].length >= 25) cut = m.index + m[0].length;
      }
      if (cut < 0) {
        const comma = Math.max(head.lastIndexOf(", "), head.lastIndexOf("; "), head.lastIndexOf(": "));
        if (comma >= 25) cut = comma + 1;
      }
      if (cut < 0) cut = head.lastIndexOf(" ");
      if (cut <= 0) cut = limit;
      const part = rest.slice(0, cut).trim();
      if (part) out.push(part);
      rest = rest.slice(cut).trim();
    }
    return out;
  }

  function neuralFetch(s, text, lang) {
    return new Promise((resolve) => {
      const controller = typeof AbortController === "function" ? new AbortController() : null;
      if (controller) s.controllers.add(controller);
      let settled = false;
      let timer = null;
      const finish = (blob) => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        s.timers.delete(timer);
        if (controller) s.controllers.delete(controller);
        resolve(blob);
      };
      timer = setTimeout(() => {
        finish(null);
        try { if (controller) controller.abort(); } catch {}
      }, 6000);
      s.timers.add(timer);
      (async () => {
        try {
          const res = await fetch(API_BASE + "/api/tts", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ text: text, lang: lang }),
            signal: controller ? controller.signal : undefined,
          });
          const type = (res.headers.get("Content-Type") || "").toLowerCase();
          if (!res.ok || type.indexOf("audio/") !== 0) {
            try { if (controller) controller.abort(); } catch {}
            finish(null);
            return;
          }
          const blob = await res.blob();
          finish(blob && blob.size ? blob : null);
        } catch {
          finish(null);
        }
      })();
    });
  }

  function playNeural(text, lang, callbacks) {
    const s = { cancelled: false, controllers: new Set(), timers: new Set(), urls: [] };
    neuralSession = s;
    const active = () => !s.cancelled && neuralSession === s;
    const chunks = neuralChunks(text);
    const requests = [neuralFetch(s, chunks[0], lang)];

    const finishSession = () => {
      s.controllers.forEach((c) => { try { c.abort(); } catch {} });
      s.controllers.clear();
      s.timers.forEach((t) => clearTimeout(t));
      s.timers.clear();
      clearNeuralAudioEvents();
      releaseNeuralUrls(s);
      neuralSession = null;
      setNeuralTalking(false);
    };

    const playChunk = async (i) => {
      let blob = null;
      try { blob = await requests[i]; } catch {}
      if (!active()) return;
      let chunkDone = false;
      let watchdog = null;
      const clean = () => {
        clearTimeout(watchdog);
        s.timers.delete(watchdog);
        clearNeuralAudioEvents();
      };
      const fallback = () => {
        if (!active() || chunkDone) return;
        chunkDone = true;
        clean();
        try { if (neuralAudio) neuralAudio.pause(); } catch {}
        finishSession();
        callbacks.fallback(chunks.slice(i).join(" "));
      };
      if (!blob) { fallback(); return; }
      try {
        const a = neuralElement();
        clearNeuralAudioEvents();
        releaseNeuralUrls(s);
        const url = URL.createObjectURL(blob);
        s.urls.push(url);
        a.src = url;
        a.onplaying = () => {
          if (!active() || chunkDone) return;
          clearTimeout(watchdog);
          s.timers.delete(watchdog);
          neuralUnlocked = true;
          setNeuralTalking(true);
          if (liveOn) { liveClearTimer(); liveStopRec(); }
          if (callbacks.start) callbacks.start(a);
          if (i + 1 < chunks.length && !requests[i + 1]) requests[i + 1] = neuralFetch(s, chunks[i + 1], lang);
          const duration = isFinite(a.duration) && a.duration > 0 ? a.duration * 1000 : 3000 + chunks[i].length * 120;
          watchdog = setTimeout(() => {
            if (!active() || chunkDone) return;
            finishChunk();
          }, duration + 5000);
          s.timers.add(watchdog);
        };
        const finishChunk = () => {
          if (!active() || chunkDone) return;
          chunkDone = true;
          clean();
          try { a.pause(); } catch {}
          if (i + 1 < chunks.length) {
            setNeuralTalking(false);
            if (callbacks.waiting) callbacks.waiting();
            playChunk(i + 1);
          } else {
            finishSession();
            if (callbacks.end) callbacks.end();
          }
        };
        a.onended = finishChunk;
        a.onerror = fallback;
        watchdog = setTimeout(fallback, 6000);
        s.timers.add(watchdog);
        const p = a.play();
        if (p && typeof p.catch === "function") p.catch((err) => {
          if (!active() || chunkDone) return;
          if (err && err.name === "NotAllowedError") neuralUnlocked = false;
          fallback();
        });
      } catch {
        fallback();
      }
    };
    playChunk(0);
  }


  // Warm, natural voice: prefer the most human-sounding voices installed on the device.
  const voiceCache = new Map();
  let voicesHooked = false;
  function spokenText(text) {
    let t = String(text || "");
    t = t.replace(/```[\s\S]*?```/g, " ");
    t = t.replace(/\[([^\]]+)\]\([^)]*\)/g, "$1");
    t = t.replace(/[*_#`~>|]+/g, " ");
    t = t.replace(/^\s*[-•]\s+/gm, "");
    t = t.replace(/[\p{Extended_Pictographic}\uFE0F\u200D\u20E3]/gu, " ");
    t = t.replace(/\s*\n\s*/g, ". ").replace(/\.\s*\./g, ".");
    return t.replace(/\s+/g, " ").trim();
  }
  function scoreVoice(v, want) {
    const name = String(v.name || "");
    const lang = String(v.lang || "").replace("_", "-");
    const wantFull = String(want || "en-US").replace("_", "-");
    const wantBase = langBase(wantFull);
    const vBase = langBase(lang);
    if (vBase !== wantBase) return -1;
    let score = 10;
    if (lang.toLowerCase() === wantFull.toLowerCase()) score += 6;
    else if (wantBase === "en" && /^en-(GB|AU|CA|IE)/i.test(lang)) score += 3;
    if (/premium/i.test(name)) score += 60;
    if (/enhanced/i.test(name)) score += 50;
    if (/siri/i.test(name)) score += 55;
    if (/natural/i.test(name)) score += 45;
    if (/neural/i.test(name)) score += 40;
    if (/online/i.test(name)) score += 20;
    if (/google/i.test(name)) score += 18;
    const preferred = [
      ["Ava", 30], ["Zoe", 28], ["Samantha", 26], ["Nicky", 24], ["Aaron", 22],
      ["Google US English", 34], ["Microsoft Aria", 36], ["Microsoft Jenny", 35], ["Microsoft Guy", 33],
      ["Allison", 18], ["Susan", 16], ["Evan", 15], ["Karen", 12], ["Moira", 12], ["Daniel", 10],
    ];
    if (wantBase === "en") for (const [n, pts] of preferred) {
      if (name.toLowerCase().includes(n.toLowerCase())) { score += pts; break; }
    }
    // Warm female neural voices for the other languages.
    const femaleByLang = {
      es: ["Google español", "Paulina", "Mónica", "Monica", "Helena", "Sabina", "Dalia", "Elvira", "Paloma", "Luciana", "Francisca"],
      fr: ["Google français", "Amélie", "Amelie", "Audrey", "Aurélie", "Marie", "Denise", "Hortense", "Julie"],
      pt: ["Google português do Brasil", "Luciana", "Francisca", "Fernanda", "Joana"],
      de: ["Google Deutsch", "Anna", "Helena", "Katja", "Marlene", "Vicki", "Petra"],
      it: ["Google italiano", "Alice", "Elsa", "Federica", "Paola", "Bianca"],
      ar: ["Google العربية", "Maged", "Laila", "Hoda", "Salma", "Zariyah"],
      tr: ["Google Türkçe", "Yelda", "Filiz", "Emel"],
      ru: ["Google русский", "Milena", "Katya", "Irina", "Svetlana", "Tatyana"],
      uz: ["Google", "Uzbek"],
      zh: ["Google 普通话", "Tingting", "Ting-Ting", "Meijia", "Xiaoxiao", "Huihui", "Yaoyao", "Sinji"],
      ja: ["Google 日本語", "Kyoko", "O-ren", "Nanami", "Haruka", "Ayumi"],
      ko: ["Google 한국의", "Yuna", "SunHi", "Heami"],
      hi: ["Google हिन्दी", "Lekha", "Swara", "Kalpana", "Heera"],
    };
    for (const n of femaleByLang[wantBase] || []) {
      if (name.toLowerCase().includes(n.toLowerCase())) { score += 24; break; }
    }
    if (/compact|espeak|robot/i.test(name)) score -= 30;
    // Ayoob asked for a friendly woman's voice for MeetPort AI's spoken replies.
    if (/\b(Aaron|Guy|Daniel|Tom|Evan|Alex|Fred|Oliver|Arthur|Gordon|Rishi|Lee|Nathan|Reed|Rocko|Eddy|Grandpa|Jorge|Diego|Juan|Thomas|Nicolas|Nicola|Hans|Yannick|Paulo|Felipe|Cosimo|Luca|Cem|Yuri|Pavel|Hattori|Ichiro|InJoon)\b/i.test(name)) score -= 25;
    if (/\b(Ava|Zoe|Samantha|Nicky|Allison|Susan|Karen|Moira|Aria|Jenny|Serena|Kate|Stephanie|Fiona|Tessa|Veena|Shelley|Flo|Sandy|Female|Paulina|Monica|Mónica|Amelie|Amélie|Anna|Alice|Milena|Yelda|Kyoko|Yuna|Tingting|Lekha)\b/i.test(name)) score += 12;
    if (v.localService === false) score += 4;
    return score;
  }
  function pickVoice(want) {
    try {
      const synth = window.speechSynthesis;
      if (!synth || !synth.getVoices) return null;
      if (!voicesHooked && "onvoiceschanged" in synth) {
        voicesHooked = true;
        synth.addEventListener("voiceschanged", () => { voiceCache.clear(); });
      }
      const key = String(want || "en-US");
      if (voiceCache.has(key)) return voiceCache.get(key);
      const voices = synth.getVoices() || [];
      let best = null;
      let bestScore = 0;
      for (const v of voices) {
        const s = scoreVoice(v, key);
        if (s > bestScore) { best = v; bestScore = s; }
      }
      if (voices.length) voiceCache.set(key, best);
      return best;
    } catch { return null; }
  }
  function applyVoice(u, lang) {
    const want = lang || speakLang();
    const v = pickVoice(want);
    if (v) {
      u.voice = v;
      u.lang = v.lang || want;
    } else {
      u.lang = want;
    }
    u.rate = 1;
    u.pitch = 1.02;
  }

  function browserSpeak(spoken, lang) {
    if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) return;
    try {
      const u = new SpeechSynthesisUtterance(spoken);
      applyVoice(u, lang);
      setNeuralTalking(true);
      u.onend = u.onerror = () => { setNeuralTalking(false); };
      window.speechSynthesis.speak(u);
    } catch { setNeuralTalking(false); }
  }

  function speak(text, force, lang) {
    if ((!speakOn && !force) || !text) return;
    try {
      stopSpeaking();
      const spoken = spokenText(text);
      if (!spoken) return;
      const nl = neuralLanguage(spoken, lang);
      if (nl && typeof fetch === "function" && window.URL && URL.createObjectURL) {
        playNeural(spoken, nl, {
          fallback: (remaining) => browserSpeak(remaining, lang),
        });
        return;
      }
      browserSpeak(spoken, lang);
    } catch {}
  }

  function renderSpeakToggle() {
    if (!speakToggle) return;
    speakToggle.setAttribute("aria-pressed", speakOn ? "true" : "false");
    speakToggle.setAttribute("aria-label", speakOn ? "Speak replies is on. Tap to mute." : "Speak replies is off. Tap to turn on.");
    const label = speakToggle.querySelector(".concierge-speak-text");
    if (label) label.textContent = speakOn ? "Speak replies" : "Muted";
  }
  renderSpeakToggle();

  function conciergeContext() {
    let airport = "";
    try {
      const a = resolveAirport(state.airportQuery);
      if (a && a.code) airport = a.code;
    } catch {}
    let gate = "";
    try { gate = (state.gate || "").trim(); } catch {}
    let mode = "";
    try { mode = state.mode === "upcoming" ? "upcoming" : "live"; } catch {}
    return { airport, gate, mode };
  }

  function applyView() {
    const voice = voiceFirst;
    panel.classList.toggle("voice-only", voice);
    panel.classList.toggle("text-open", !voice);
    if (voiceOnlyBtn) voiceOnlyBtn.hidden = voice;
    if (showTextBtn) showTextBtn.setAttribute("aria-pressed", voice ? "false" : "true");
    if (live) {
      const showLive = voice;
      live.classList.toggle("hidden", !showLive);
      if (showLive) {
        const head = panel.querySelector(".concierge-head");
        if (head) live.style.setProperty("--live-top", head.offsetHeight + "px");
        if (!liveOn) liveIdle();
      }
      panel.classList.toggle("is-live", showLive);
      setLiveBackground(showLive);
    }
    if (!voice) log.scrollTop = log.scrollHeight;
    syncComposer();
  }

  function liveIdle() {
    if (!live || liveOn) return;
    liveState = "idle";
    live.setAttribute("data-state", "idle");
    live.classList.remove("is-muted");
    if (liveStatus) liveStatus.textContent = SpeechRec ? "Tap mic to talk" : "Voice isn't available here. Tap Show text to type.";
    liveSetCaption("");
    if (liveMute) {
      liveMuted = false;
      liveMute.setAttribute("aria-pressed", "false");
    }
  }

  function setTextVisible(show) {
    voiceFirst = !show;
    applyView();
  }

  function wantsTextPhrase(text) {
    const raw = String(text || "");
    const m = " " + raw.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^\p{L}\p{N}']+/gu, " ").trim() + " ";
    const textWord = /\b(text|texto|texte|testo|tekst|metin|metni)\b|текстом|текст|文字|テキスト|텍스트|نص|टेक्स्ट/;
    const action = /\b(share|send|show|write|give|put|see|read|display|type|want|please|comparte\w*|muestra\w*|envia\w*|manda\w*|escribe\w*|partage\w*|montre\w*|envoie\w*|zeig\w*|schreib\w*|mostra\w*|scrivi\w*|goster\w*|yaz\w*)\b|покажи|пришли|напиши|отправь|显示|見せて|보여/;
    if (textWord.test(m) && action.test(m)) return true;
    if (textWord.test(raw) && action.test(raw)) return true;
    if (/\b(write|jot|note) (that|it|this|them) down\b|\bwrite down\b|\btext me\b|\btext please\b|\bin writing\b|\bpor escrito\b|\bpar ecrit\b|\bschriftlich\b/.test(m)) return true;
    return false;
  }

  function openPanel() {
    panel.classList.remove("hidden");
    document.body.classList.add("concierge-open");
    fab.setAttribute("aria-expanded", "true");
    setStatus("");
    syncComposer();
    if (!SpeechRec) {
      if (micBtn) {
        micBtn.title = "Voice not supported here";
        micBtn.disabled = true;
      }
      setStatus("Voice input isn't available in this browser. Type your question below.");
    }
    applyView();
    if (SpeechRec && voiceFirst && live && !liveOn && !busy) startLive();
    setTimeout(() => { if (!voiceFirst && !liveOn && input && window.matchMedia && window.matchMedia("(min-width: 768px)").matches) input.focus(); }, 60);
  }

  function closePanel() {
    speechCloseCount++;
    endLive(false);
    panel.classList.add("hidden");
    document.body.classList.remove("concierge-open");
    fab.setAttribute("aria-expanded", "false");
    if (voiceMode === "dictate") finishVoice(recognition);
    else stopListening(true);
    stopSpeaking();
  }

  window.meetportOpenConcierge = openPanel;

  fab.addEventListener("click", () => {
    if (panel.classList.contains("hidden")) openPanel();
    else closePanel();
  });
  if (closeBtn) closeBtn.addEventListener("click", closePanel);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !panel.classList.contains("hidden")) {
      if (liveOn) endLive(true);
      else closePanel();
    }
  });

  if (speakToggle) speakToggle.addEventListener("click", () => {
    speakOn = !speakOn;
    if (!speakOn) {
      const wasLiveSpeaking = liveOn && (liveState === "speaking" || !!neuralSession);
      if (liveOn) {
        liveStopSpeech();
        liveSpeechSuppressedTurn = liveTurn;
        if (wasLiveSpeaking && !(busy && liveState === "thinking")) {
          liveSetState(liveMuted ? "muted" : "paused");
        }
      } else stopSpeaking();
    } else unlockNeuralAudio();
    try { localStorage.setItem("meetport_concierge_speak", speakOn ? "on" : "off"); } catch {}
    renderSpeakToggle();
  });

  async function ask(raw, viaVoice, signal) {
    const message = String(raw || "").trim().slice(0, 400);
    if (!message || busy) return "";
    busy = true;
    const closeCount = speechCloseCount;
    if (micBtn) micBtn.disabled = true;
    syncComposer();
    stopSpeaking();
    addMsg("user", message);
    const pending = addMsg("bot", "Thinking…", true);
    setStatus("");
    const ctx = conciergeContext();
    const payload = { message, history: history.slice(-4) };
    if (ctx.airport) payload.airport = ctx.airport;
    if (ctx.gate) payload.gate = ctx.gate;
    if (ctx.mode) payload.mode = ctx.mode;
    payload.lang = requestLang();
    let reply = "";
    let replyLang = "";
    let serverShowText = false;
    try {
      const res = await fetch(API_BASE + "/api/concierge", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        signal: signal,
      });
      let data = {};
      try { data = await res.json(); } catch {}
      if (res.ok && data && typeof data.reply === "string" && data.reply.trim()) {
        reply = data.reply.trim();
        if (typeof data.replyLang === "string") replyLang = supportedLang(data.replyLang);
        serverShowText = data.showText === true;
      }
      else if (data && data.error) reply = data.error;
    } catch {}
    if (!reply) reply = "Sorry, I couldn't reach MeetPort AI just now. Please try again in a moment.";
    pending.remove();
    lastReplyLang = replyLang || "";
    const botEl = addMsg("bot", reply);
    if (lastReplyLang) {
      botEl.lang = lastReplyLang;
      botEl.dir = langBase(lastReplyLang) === "ar" ? "rtl" : "ltr";
    }
    lastBotReply = reply;
    if (serverShowText || wantsTextPhrase(message)) setTextVisible(true);
    history.push({ role: "user", content: message });
    history.push({ role: "assistant", content: reply.slice(0, 400) });
    while (history.length > 4) history.shift();
    if (viaVoice !== "live" && closeCount === speechCloseCount && !panel.classList.contains("hidden")) speak(reply, viaVoice === true, lastReplyLang || undefined);
    busy = false;
    if (micBtn) micBtn.disabled = !SpeechRec;
    syncComposer();
    return reply;
  }

  if (form) form.addEventListener("submit", (e) => {
    e.preventDefault();
    const text = input ? input.value : "";
    if (busy || voiceMode === "talk" || !text.trim()) return;
    if (voiceMode) abortVoice();
    if (input) input.value = "";
    syncComposer();
    if (speakOn) {
      stopSpeaking();
      unlockNeuralAudio();
    }
    ask(text);
  });

  panel.querySelectorAll("[data-concierge-prompt]").forEach((chip) => {
    chip.addEventListener("click", () => {
      let prompt = chip.getAttribute("data-concierge-prompt") || "";
      // Airport-aware chips: fill [AIRPORT] with the traveler's current airport code at click time.
      if (prompt.includes("[AIRPORT]")) {
        const code = conciergeContext().airport;
        prompt = code ? prompt.replace(/\[AIRPORT\]/g, code) : prompt.replace(/\s*(for|at)\s*\[AIRPORT\]/g, " at my current airport");
      }
      if (speakOn) {
        stopSpeaking();
        unlockNeuralAudio();
      }
      ask(prompt);
    });
  });

  function syncComposer() {
    if (!form) return;
    const hasText = !!(input && input.value.trim());
    const showSend = voiceMode !== "talk" && (hasText || !SpeechRec || !micBtn);
    form.classList.toggle("has-text", showSend);
    if (sendBtn) {
      sendBtn.hidden = !showSend;
      sendBtn.classList.toggle("hidden", !showSend);
      sendBtn.disabled = busy || !hasText;
    }
    if (micBtn) {
      micBtn.hidden = showSend;
      micBtn.classList.toggle("hidden", showSend);
    }
    if (dictateBtn) dictateBtn.disabled = !SpeechRec || voiceMode === "talk" || busy;
  }

  function setVoiceState(mode) {
    voiceMode = mode;
    [[micBtn, "talk", "Talk to MeetPort AI"], [dictateBtn, "dictate", "Dictate your message"]].forEach(([btn, kind, idle]) => {
      if (!btn) return;
      const on = mode === kind;
      btn.classList.toggle("is-listening", on);
      btn.setAttribute("aria-pressed", on ? "true" : "false");
      if (SpeechRec) {
        const label = on ? "Stop listening" : idle;
        btn.setAttribute("aria-label", label);
        btn.title = label;
      }
    });
    if (form) form.classList.toggle("is-listening", !!mode);
    if (!mode && statusEl && statusEl.textContent.indexOf("Listening") === 0) setStatus("");
    syncComposer();
  }

  function abortVoice() {
    voiceSession++;
    const rec = recognition;
    recognition = null;
    if (rec) {
      rec.onstart = rec.onresult = rec.onerror = rec.onend = null;
      try { rec.abort(); } catch {}
    }
    setVoiceState("");
  }

  function stopListening(abort) {
    if (!recognition) { if (voiceMode) setVoiceState(""); return; }
    if (abort && voiceMode === "talk") { abortVoice(); return; }
    const session = voiceSession;
    const rec = recognition;
    try { rec.stop(); } catch { abortVoice(); return; }
    // Some browsers never fire onend after stop().
    setTimeout(() => { if (session === voiceSession && recognition === rec) finishVoice(rec); }, 1500);
  }

  let finishVoice = () => {};

  function primeSpeech() {
    unlockNeuralAudio();
    try {
      if (window.speechSynthesis && window.SpeechSynthesisUtterance) {
        const u = new SpeechSynthesisUtterance(" ");
        u.volume = 0;
        window.speechSynthesis.speak(u);
      }
    } catch {}
  }

  function startVoice(mode) {
    if (!SpeechRec || busy) return;
    if (voiceMode) {
      stopListening(voiceMode !== mode);
      if (voiceMode) return;
    }
    stopSpeaking();
    if (mode === "talk") primeSpeech();
    const session = ++voiceSession;
    const prefix = mode === "dictate" && input ? input.value.replace(/\s+$/, "") : "";
    let finalText = "";
    let heard = "";
    let failed = false;
    let finished = false;
    try {
      const rec = new SpeechRec();
      recognition = rec;
      rec.lang = listenLang();
      rec.interimResults = true;
      rec.continuous = false;
      rec.maxAlternatives = 1;
      setVoiceState(mode);
      setStatus(mode === "talk" ? "Listening… speak your question." : "Listening… dictate your message.");
      rec.onstart = () => {};
      rec.onresult = (event) => {
        if (session !== voiceSession) return;
        let done = "";
        let interim = "";
        for (let i = 0; i < event.results.length; i++) {
          const r = event.results[i];
          if (r.isFinal) done += r[0].transcript + " ";
          else interim += r[0].transcript + " ";
        }
        finalText = done.trim();
        heard = (finalText + " " + interim).trim();
        if (input) {
          input.value = (prefix && heard ? prefix + " " + heard : (heard || prefix)).slice(0, 400);
          input.scrollLeft = input.scrollWidth;
        }
        syncComposer();
      };
      rec.onerror = (event) => {
        if (session !== voiceSession) return;
        const err = event && event.error;
        failed = true;
        if (err === "not-allowed" || err === "service-not-allowed") setStatus("Microphone access was blocked. You can type your question instead.");
        else if (err === "no-speech") setStatus("I didn't hear anything. Tap the button to try again.");
        else if (err !== "aborted") setStatus("Voice input had a problem. You can type your question instead.");
        finishVoice(rec);
      };
      finishVoice = (target) => {
        if (finished || target !== rec || session !== voiceSession) return;
        finished = true;
        recognition = null;
        const text = heard.trim();
        if (mode === "talk" && input) input.value = (failed ? text : "").slice(0, 400);
        setVoiceState("");
        if (mode === "talk" && text && !failed) ask(text, true);
        else if (mode === "dictate" && text && input && !panel.classList.contains("hidden")) {
          // Auto-send once the traveler finishes speaking, so nothing sits in the box.
          const full = input.value.trim();
          input.value = "";
          syncComposer();
          if (full && !failed) ask(full, true);
        }
      };
      rec.onend = () => finishVoice(rec);
      rec.start();
    } catch {
      abortVoice();
      setStatus("Voice input isn't available right now. You can type your question instead.");
    }
  }

  [[micBtn, "talk"], [dictateBtn, "dictate"]].forEach(([btn, mode]) => {
    if (!btn) return;
    if (!SpeechRec) {
      btn.disabled = true;
      btn.title = "Voice not supported here";
      return;
    }
    btn.addEventListener("click", () => {
      if (mode === "talk" && live && voiceFirst) startLive();
      else startVoice(mode);
    });
  });
  if (input) {
    input.addEventListener("input", () => {
      if (voiceMode) abortVoice();
      syncComposer();
    });
  }
  syncComposer();

  // ---- Live Voice Mode: continuous hands-free conversation using browser speech ----
  const live = document.getElementById("conciergeLive");
  const livePin = document.getElementById("conciergeLivePin");
  const liveStatus = document.getElementById("conciergeLiveStatus");
  const liveCaption = document.getElementById("conciergeLiveCaption");
  const liveMute = document.getElementById("conciergeLiveMute");
  const liveEnd = document.getElementById("conciergeLiveEnd");
  let liveOn = false;
  let liveMuted = false;
  let liveState = "";
  let liveRec = null;
  let liveTimer = null;
  let liveTurn = 0;
  let liveUtterance = null;
  let liveQuickEnds = 0;
  let liveAbort = null;
  let liveKeepAlive = null;
  let liveCancelSpeech = null;
  let liveSpeechSuppressedTurn = -1;
  const showTextBtn = document.getElementById("conciergeShowText");
  const voiceOnlyBtn = document.getElementById("conciergeVoiceOnly");
  let voiceFirst = true; // voice-only view (no transcript, no text box) unless the traveler asks for text
  let lastBotReply = "";

  function liveClearTimer() { clearTimeout(liveTimer); liveTimer = null; }
  function liveSetCaption(text) { if (liveCaption) liveCaption.textContent = ""; }

  function liveSetState(next, message) {
    liveState = next;
    if (!live) return;
    live.setAttribute("data-state", next);
    live.classList.toggle("is-muted", liveMuted);
    const labels = {
      listening: "Listening…",
      thinking: "Thinking…",
      speaking: "Speaking…",
      muted: "Mic muted",
      paused: "Tap pin to speak",
    };
    liveStatus.textContent = next === "speaking" && liveMuted ? "Speaking… · Mic muted" : (labels[next] || "");
    if (message) liveSetCaption(message);
    liveMute.setAttribute("aria-pressed", liveMuted ? "true" : "false");
    liveMute.setAttribute("aria-label", liveMuted ? "Unmute microphone" : "Mute microphone");
    liveMute.querySelector(".live-mute-label").textContent = liveMuted ? "Unmute Mic" : "Mute Mic";
    livePin.setAttribute("aria-label", next === "speaking" ? "Interrupt and speak" : next === "paused" ? "Tap pin to speak" : "MeetPort AI");
  }

  function liveStopRec() {
    const rec = liveRec;
    liveRec = null;
    if (rec) {
      rec.onstart = rec.onresult = rec.onerror = rec.onend = null;
      try { rec.abort(); } catch {}
    }
  }

  function liveStopSpeech() {
    if (liveCancelSpeech) { liveCancelSpeech(); liveCancelSpeech = null; }
    if (liveKeepAlive) { clearInterval(liveKeepAlive); liveKeepAlive = null; }
    if (liveUtterance) {
      liveUtterance.onstart = liveUtterance.onend = liveUtterance.onerror = null;
      liveUtterance = null;
    }
    stopSpeaking();
  }

  function livePause(message) {
    liveClearTimer();
    liveStopRec();
    if (!liveOn) return;
    liveSetState(liveMuted ? "muted" : "paused", message);
  }

  function liveSchedule(delay) {
    liveClearTimer();
    if (!liveOn) return;
    if (liveMuted) { liveSetState("muted"); return; }
    const turn = liveTurn;
    liveTimer = setTimeout(() => {
      liveTimer = null;
      if (liveOn && turn === liveTurn) liveListen();
    }, delay);
  }

  function liveListen() {
    liveClearTimer();
    if (!liveOn) return;
    if (neuralSession) { liveStopRec(); return; }
    if (liveMuted) { liveStopRec(); liveSetState("muted"); return; }
    liveStopRec();
    const turn = liveTurn;
    const started = Date.now();
    let heard = "";
    let done = false;
    let silenceTimer = null;
    let rec;
    try { rec = new SpeechRec(); } catch { livePause("Tap the pin to start listening again."); return; }
    liveRec = rec;
    rec.lang = listenLang();
    rec.interimResults = true;
    rec.continuous = false;
    rec.maxAlternatives = 1;
    liveSetState("listening");

    const finish = () => {
      if (done || liveRec !== rec || !liveOn || turn !== liveTurn) return;
      done = true;
      clearTimeout(silenceTimer);
      liveStopRec();
      const text = heard.trim();
      if (text) { liveQuickEnds = 0; liveAsk(text); return; }
      if (Date.now() - started < 1200) liveQuickEnds++; else liveQuickEnds = 0;
      if (liveQuickEnds >= 4) { livePause("Listening paused. Tap the pin when you're ready."); return; }
      liveSchedule(liveQuickEnds ? 500 : 250);
    };

    rec.onresult = (event) => {
      if (liveRec !== rec || !liveOn) return;
      let all = "";
      let final = false;
      for (let i = 0; i < event.results.length; i++) {
        const r = event.results[i];
        all += r[0].transcript + " ";
        final = !!r.isFinal;
      }
      heard = all.replace(/\s+/g, " ").trim().slice(0, 400);
      liveSetCaption(heard);
      clearTimeout(silenceTimer);
      silenceTimer = setTimeout(finish, final ? 450 : 1400);
    };
    rec.onerror = (event) => {
      if (liveRec !== rec || !liveOn) return;
      const err = event && event.error;
      if (err === "no-speech" || err === "aborted") return; // onend restarts listening
      done = true;
      clearTimeout(silenceTimer);
      if (heard) { liveStopRec(); liveAsk(heard); return; }
      if (err === "not-allowed" || err === "service-not-allowed") livePause("Microphone access was blocked. Allow the microphone, then tap the pin.");
      else if (err === "audio-capture") livePause("No microphone was found. Tap the pin to try again.");
      else if (err === "network") livePause("Voice recognition lost its connection. Tap the pin to try again.");
      else livePause("Tap the pin to try again.");
    };
    rec.onend = finish;
    try { rec.start(); } catch { livePause("Tap the pin to start listening again."); }
  }

  async function liveAsk(text) {
    const turn = ++liveTurn;
    liveClearTimer();
    liveSetState("thinking", text);
    const controller = typeof AbortController === "function" ? new AbortController() : null;
    liveAbort = controller;
    const timeout = setTimeout(() => { if (controller) controller.abort(); }, 30000);
    let reply = "";
    try {
      reply = await ask(text, "live", controller ? controller.signal : undefined);
    } catch {} finally {
      clearTimeout(timeout);
      if (liveAbort === controller) liveAbort = null;
    }
    if (!liveOn || turn !== liveTurn) return;
    if (!reply) { livePause("Tap the pin to try again."); return; }
    if (liveSpeechSuppressedTurn === turn) {
      liveSetCaption(reply);
      if (liveMuted) liveSetState("muted");
      else liveSchedule(250);
      return;
    }
    liveSpeak(reply);
  }

  function liveSpeak(reply) {
    liveStopSpeech();
    const turn = liveTurn;
    let finished = false;
    let guard = null;
    const done = () => {
      if (finished) return;
      finished = true;
      clearTimeout(guard);
        if (!liveOn || turn !== liveTurn) return;
      liveUtterance = null;
      setNeuralTalking(false);
      liveSchedule(250);
    };
    liveCancelSpeech = () => {
      finished = true;
      clearTimeout(guard);
    };

    const fallback = (remaining) => {
      if (finished || !liveOn || turn !== liveTurn) return;
      clearTimeout(guard);
      liveClearTimer();
      liveStopRec();
      if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) {
        liveSetState("speaking", reply);
        liveTimer = setTimeout(done, 1200);
        return;
      }
      liveSetState("speaking", reply);
      try {
        const u = new SpeechSynthesisUtterance(remaining || spokenText(reply) || reply);
        applyVoice(u, lastReplyLang || undefined);
        u.onend = done;
        u.onerror = done;
        liveUtterance = u;
        guard = setTimeout(() => {
          if (finished) return;
          if (liveUtterance) liveUtterance.onstart = liveUtterance.onend = liveUtterance.onerror = null;
          cancelNeural();
          liveUtterance = null;
          try { window.speechSynthesis.cancel(); } catch {}
          done();
        }, Math.min(90000, 6000 + reply.length * 110));
        window.speechSynthesis.speak(u);
        // Chrome/Safari can silently pause long utterances; keep the voice going.
        liveKeepAlive = setInterval(() => {
          if (finished || !liveOn) { clearInterval(liveKeepAlive); liveKeepAlive = null; return; }
          try { if (window.speechSynthesis.speaking && window.speechSynthesis.paused) window.speechSynthesis.resume(); } catch {}
        }, 4000);
      } catch {
        liveTimer = setTimeout(done, 800);
      }
    };

    liveClearTimer();
    liveStopRec();
    const spoken = spokenText(reply) || reply;
    const nl = neuralLanguage(spoken, lastReplyLang || "");
    if (nl && typeof fetch === "function" && window.URL && URL.createObjectURL) {
      liveSetState("thinking", reply);
      playNeural(spoken, nl, {
        start: () => {
          if (finished || !liveOn || turn !== liveTurn) return;
          liveClearTimer();
          liveStopRec();
          liveSetState("speaking", reply);
        },
        waiting: () => {
          if (finished || !liveOn || turn !== liveTurn) return;
          liveStopRec();
          liveSetState("thinking", reply);
        },
        end: done,
        fallback: fallback,
      });
      return;
    }
    fallback(spoken);
  }

  function startLive() {
    if (!live || liveOn || busy || !SpeechRec) return;
    if (voiceMode === "dictate") finishVoice(recognition);
    else if (voiceMode) abortVoice();
    stopSpeaking();
    primeSpeech();
    setStatus("");
    if (input) input.blur();
    liveOn = true;
    liveMuted = false;
    liveQuickEnds = 0;
    liveTurn++;
    liveSetCaption("Go ahead — I'm listening.");
    live.classList.remove("hidden");
    panel.classList.add("is-live");
    const head = panel.querySelector(".concierge-head");
    if (head) live.style.setProperty("--live-top", head.offsetHeight + "px");
    setLiveBackground(true);
    liveSetState("listening");
    liveListen();
    try { liveEnd.focus({ preventScroll: true }); } catch {}
  }

  function setLiveBackground(hide) {
    Array.from(panel.children).forEach((child) => {
      if (child === live || child.classList.contains("concierge-head")) return;
      if (hide) {
        child.setAttribute("inert", "");
        child.setAttribute("aria-hidden", "true");
      } else {
        child.removeAttribute("inert");
        child.removeAttribute("aria-hidden");
      }
    });
  }

  function endLive(returnFocus) {
    if (!liveOn) return;
    liveOn = false;
    liveTurn++;
    liveClearTimer();
    liveStopRec();
    liveStopSpeech();
    liveMuted = false;
    liveSetState("");
    liveSetCaption("");
    syncComposer();
    log.scrollTop = log.scrollHeight;
    applyView();
    if (returnFocus && !voiceFirst) {
      const target = micBtn && !micBtn.hidden ? micBtn : input;
      try { target.focus({ preventScroll: true }); } catch {}
    }
  }

  if (showTextBtn) showTextBtn.addEventListener("click", () => setTextVisible(true));
  if (voiceOnlyBtn) voiceOnlyBtn.addEventListener("click", () => {
    setTextVisible(false);
    if (SpeechRec && live && !liveOn && !busy && !panel.classList.contains("hidden")) startLive();
  });

  if (live) {
    liveMute.addEventListener("click", () => {
      if (!liveOn) return;
      liveMuted = !liveMuted;
      if (liveMuted) {
        liveClearTimer();
        liveStopRec();
        liveStopSpeech();
        if (liveState === "thinking" && busy) {
          liveSpeechSuppressedTurn = liveTurn;
          liveSetState("thinking");
        } else if (liveState === "thinking" || liveState === "speaking") {
          liveSpeechSuppressedTurn = liveTurn;
          liveSetState("muted");
        } else liveSetState("muted");
      } else if (liveState === "thinking" || liveState === "speaking") {
        liveSetState(liveState);
      } else {
        liveQuickEnds = 0;
        liveListen();
      }
    });
    liveEnd.addEventListener("click", () => endLive(true));
    livePin.addEventListener("click", () => {
      if (!liveOn) { if (SpeechRec && !busy) startLive(); return; }
      if (liveState === "thinking") return;
      if (liveState === "listening" && liveRec) return;
      liveTurn++;
      liveClearTimer();
      liveStopSpeech();
      liveQuickEnds = 0;
      if (liveMuted) {
        liveMuted = false;
      }
      liveListen();
    });
    window.addEventListener("pagehide", () => { endLive(false); stopSpeaking(); });
  }

  // Empty match-board "Ask Concierge" button (delegated, since the board re-renders).
  document.addEventListener("click", (e) => {
    const btn = e.target.closest && e.target.closest(".people-concierge-btn");
    if (btn) openPanel();
  });
})();

(function trackFooterHeight() {
  const footer = document.querySelector(".footer");
  if (!footer) return;
  const update = () => {
    const h = Math.ceil(footer.getBoundingClientRect().height);
    if (h > 0) document.documentElement.style.setProperty("--footer-h", h + "px");
  };
  update();
  if (window.ResizeObserver) new ResizeObserver(update).observe(footer);
  window.addEventListener("resize", update);
  window.addEventListener("orientationchange", update);
})();

})();
