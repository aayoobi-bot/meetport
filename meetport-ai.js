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
  let listening = false;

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

  function speak(text) {
    if (!speakOn || !window.speechSynthesis || !text) return;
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
    stopListening(true);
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

  async function ask(raw) {
    const message = String(raw || "").trim().slice(0, 400);
    if (!message || busy) return;
    busy = true;
    if (sendBtn) sendBtn.disabled = true;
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
    speak(reply);
    busy = false;
    if (sendBtn) sendBtn.disabled = false;
  }

  if (form) form.addEventListener("submit", (e) => {
    e.preventDefault();
    const text = input ? input.value : "";
    if (input) input.value = "";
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

  function setListening(on) {
    listening = on;
    if (!micBtn) return;
    micBtn.classList.toggle("is-listening", on);
    micBtn.setAttribute("aria-pressed", on ? "true" : "false");
    if (SpeechRec) {
      const label = on ? "Stop listening" : "Speak to MeetPort AI";
      micBtn.setAttribute("aria-label", label);
      micBtn.title = label;
    }
    if (!on && statusEl && statusEl.textContent.indexOf("Listening") === 0) setStatus("");
  }

  function stopListening(abort) {
    if (recognition && listening) {
      try { abort ? recognition.abort() : recognition.stop(); } catch {}
    }
    setListening(false);
  }

  if (micBtn && SpeechRec) {
    micBtn.addEventListener("click", () => {
      if (listening) { stopListening(false); return; }
      if (busy) return;
      stopSpeaking();
      try {
        recognition = new SpeechRec();
        recognition.lang = navigator.language || "en-US";
        recognition.interimResults = true;
        recognition.continuous = false;
        recognition.maxAlternatives = 1;
        let finalText = "";
        recognition.onstart = () => { setListening(true); setStatus("Listening… speak now."); };
        recognition.onresult = (event) => {
          let interim = "";
          for (let i = event.resultIndex; i < event.results.length; i++) {
            const r = event.results[i];
            if (r.isFinal) finalText += r[0].transcript;
            else interim += r[0].transcript;
          }
          if (input && (interim || finalText)) input.value = (finalText + interim).trim();
        };
        recognition.onerror = (event) => {
          setListening(false);
          const err = event && event.error;
          if (err === "not-allowed" || err === "service-not-allowed") setStatus("Microphone access was blocked. You can type your question below.");
          else if (err === "no-speech") setStatus("I didn't hear anything. Tap the mic to try again.");
          else if (err !== "aborted") setStatus("Voice input had a problem. You can type your question below.");
        };
        recognition.onend = () => {
          const wasListening = listening;
          setListening(false);
          const text = (finalText || (input ? input.value : "")).trim();
          if (wasListening || text) setStatus("");
          if (text) {
            if (input) input.value = "";
            ask(text);
          }
        };
        recognition.start();
      } catch {
        setListening(false);
        setStatus("Voice input isn't available right now. You can type your question below.");
      }
    });
  } else if (micBtn) {
    micBtn.disabled = true;
    micBtn.title = "Voice not supported here";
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
