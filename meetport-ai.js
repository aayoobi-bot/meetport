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

  function stopSpeaking() {
    try { if (window.speechSynthesis) window.speechSynthesis.cancel(); } catch {}
  }

  function speak(text, force) {
    if ((!speakOn && !force) || !window.speechSynthesis || !text) return;
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = (navigator.language || "en-US");
      u.rate = 1;
      u.pitch = 1;
      window.speechSynthesis.speak(u);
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

  function openPanel() {
    panel.classList.remove("hidden");
    document.body.classList.add("concierge-open");
    fab.setAttribute("aria-expanded", "true");
    setStatus("");
    syncComposer();
    if (!SpeechRec && micBtn) {
      micBtn.title = "Voice not supported here";
      micBtn.disabled = true;
      setStatus("Voice input isn't available in this browser. Type your question below.");
    }
    setTimeout(() => { if (input && window.matchMedia && window.matchMedia("(min-width: 768px)").matches) input.focus(); }, 60);
  }

  function closePanel() {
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
    if (e.key === "Escape" && !panel.classList.contains("hidden")) closePanel();
  });

  if (speakToggle) speakToggle.addEventListener("click", () => {
    speakOn = !speakOn;
    if (!speakOn) stopSpeaking();
    try { localStorage.setItem("meetport_concierge_speak", speakOn ? "on" : "off"); } catch {}
    renderSpeakToggle();
  });

  async function ask(raw, viaVoice) {
    const message = String(raw || "").trim().slice(0, 400);
    if (!message || busy) return;
    busy = true;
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
    let reply = "";
    try {
      const res = await fetch(API_BASE + "/api/concierge", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      let data = {};
      try { data = await res.json(); } catch {}
      if (res.ok && data && typeof data.reply === "string" && data.reply.trim()) reply = data.reply.trim();
      else if (data && data.error) reply = data.error;
    } catch {}
    if (!reply) reply = "Sorry, I couldn't reach MeetPort AI just now. Please try again in a moment.";
    pending.remove();
    addMsg("bot", reply);
    history.push({ role: "user", content: message });
    history.push({ role: "assistant", content: reply.slice(0, 400) });
    while (history.length > 4) history.shift();
    speak(reply, viaVoice === true && !panel.classList.contains("hidden"));
    busy = false;
    if (micBtn) micBtn.disabled = !SpeechRec;
    syncComposer();
  }

  if (form) form.addEventListener("submit", (e) => {
    e.preventDefault();
    const text = input ? input.value : "";
    if (busy || voiceMode === "talk" || !text.trim()) return;
    if (voiceMode) abortVoice();
    if (input) input.value = "";
    syncComposer();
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
      rec.lang = navigator.language || "en-US";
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
          try { input.setSelectionRange(input.value.length, input.value.length); } catch {}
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
    btn.addEventListener("click", () => startVoice(mode));
  });
  if (input) {
    input.addEventListener("input", () => {
      if (voiceMode) abortVoice();
      syncComposer();
    });
  }
  syncComposer();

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
