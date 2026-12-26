const GLOBAL_HUBS = [
  { code: "IAD", city: "Washington, DC", name: "Washington Dulles International", region: "North America", defaultGate: "B42", spot: "Concourse B Coffee Bar near Gate B45" },
  { code: "LHR", city: "London", name: "London Heathrow", region: "Europe", defaultGate: "T5-A18", spot: "Terminal 5 Central Espresso Bar near Gate A16" },
  { code: "IST", city: "Istanbul", name: "Istanbul Airport", region: "Europe / Asia", defaultGate: "B12", spot: "Concourse B Central Coffee Kiosk near Gate B10" },
  { code: "DXB", city: "Dubai", name: "Dubai International", region: "Middle East", defaultGate: "C22", spot: "Terminal 3 Concourse C Coffee Lounge near Gate C20" },
  { code: "SIN", city: "Singapore", name: "Singapore Changi", region: "Asia-Pacific", defaultGate: "T3-B6", spot: "Terminal 3 Transit Coffee Bar near Gate B4" },
  { code: "HND", city: "Tokyo", name: "Tokyo Haneda", region: "Asia-Pacific", defaultGate: "112", spot: "Terminal 3 Airside Roastery near Gate 110" },
  { code: "FRA", city: "Frankfurt", name: "Frankfurt Airport", region: "Europe", defaultGate: "Z54", spot: "Pier Z Airside Bakery & Espresso near Gate Z52" },
  { code: "JFK", city: "New York", name: "John F. Kennedy International", region: "North America", defaultGate: "T4-B28", spot: "Terminal 4 Retail Hall Coffee Bar near Gate B26" },
  { code: "TAS", city: "Tashkent", name: "Tashkent International", region: "Central Asia", defaultGate: "G4", spot: "International Departures Airside Cafe near Gate 4" },
];

const ALL_INTERESTS = [
  "Global Health",
  "Policy & Diplomacy",
  "Climate & Water",
  "Venture & Investing",
  "AI & Tech",
  "Entrepreneurship",
];

const TRAVELERS = [
  {
    id: "t1", name: "Nadia Al-Mansoor", role: "Director of Partnerships", org: "MedBridge International",
    hub: "IAD", flight: "UA 918", gate: "B44", overlap: "85 min overlap · 2 gates away",
    interests: ["Global Health", "Policy & Diplomacy", "Entrepreneurship"], linkedin: true, phone: true,
    icebreakers: [
      "Saw you are also heading through Concourse B — curious how your NGO partnerships are evolving this year.",
      "Have 25 minutes before boarding near B44; want to grab a quick espresso and compare notes on global health logistics?",
    ],
  },
  {
    id: "t2", name: "Henrik Lindholm", role: "Principal", org: "Nordic Impact Ventures",
    hub: "IAD", flight: "LH 419", gate: "B38", overlap: "70 min overlap · 4 min walk",
    interests: ["Venture & Investing", "Climate & Water", "AI & Tech"], linkedin: true, phone: false,
    icebreakers: [
      "Waiting on LH 419 at B38 — would love a 15-minute coffee to trade views on water-tech and emerging market funds.",
      "Looks like we share an interest in impact investing and climate. Up for a quick chat near the B45 coffee bar?",
    ],
  },
  {
    id: "t3", name: "Priya Deshmukh", role: "VP of Product", org: "Helios Health AI",
    hub: "IAD", flight: "BA 216", gate: "B46", overlap: "90 min overlap · 2 gates away",
    interests: ["AI & Tech", "Global Health", "Entrepreneurship"], linkedin: true, phone: true,
    icebreakers: [
      "Two gates over at B46 — always happy to meet another builder working near global health and AI.",
      "Got a 2-hour layover here. Want to swap stories over a quick tea before boarding?",
    ],
  },
  {
    id: "t4", name: "Kerem Yilmaz", role: "Regional Infrastructure Lead", org: "Eurasia Water Forum",
    hub: "IST", flight: "TK 8", gate: "B14", overlap: "95 min overlap · 2 gates away",
    interests: ["Climate & Water", "Policy & Diplomacy", "Global Health"], linkedin: true, phone: true,
    icebreakers: [
      "Connecting through IST Concourse B — noticed our shared focus on transboundary water and policy. Quick Turkish coffee?",
      "Two gates away before TK 8 boards. Would enjoy a 20-minute chat on regional infrastructure.",
    ],
  },
  {
    id: "t5", name: "Claire Beaumont", role: "Managing Partner", org: "Meridian Growth Capital",
    hub: "LHR", flight: "BA 107", gate: "T5-A16", overlap: "75 min overlap · 2 gates away",
    interests: ["Venture & Investing", "Entrepreneurship", "AI & Tech"], linkedin: true, phone: true,
    icebreakers: [
      "Grabbing a flat white near T5 A16 before BA 107 — happy to compare notes on cross-border startups.",
      "Same layover window in Terminal 5. Up for a quick 15-minute intro before boarding?",
    ],
  },
  {
    id: "t6", name: "Tariq Al-Hashimi", role: "Head of Strategic Alliances", org: "Gulf Relief Logistics",
    hub: "DXB", flight: "EK 232", gate: "C20", overlap: "110 min overlap · 2 gates away",
    interests: ["Global Health", "Policy & Diplomacy", "Climate & Water"], linkedin: true, phone: true,
    icebreakers: [
      "Two gates over at C20 — would love to hear how your team handles humanitarian supply chains.",
      "Long connection in Terminal 3. Fancy a 20-minute coffee near the C20 lounge area?",
    ],
  },
  {
    id: "t7", name: "Mei-Ling Tan", role: "Founder", org: "Aether BioSystems",
    hub: "SIN", flight: "SQ 24", gate: "T3-B4", overlap: "80 min overlap · 3 min walk",
    interests: ["Global Health", "AI & Tech", "Entrepreneurship"], linkedin: true, phone: true,
    icebreakers: [
      "Near Gate B4 in Changi T3 — noticed we both care about global health and new tech. Quick kopi before SQ 24?",
      "Have about an hour before boarding. Would love to trade founder notes over a quick coffee.",
    ],
  },
  {
    id: "t8", name: "Dilshod Karimov", role: "Investment Director", org: "Silk Road Ventures",
    hub: "TAS", flight: "HY 271", gate: "G3", overlap: "70 min overlap · 1 gate away",
    interests: ["Venture & Investing", "Climate & Water", "Entrepreneurship"], linkedin: true, phone: true,
    icebreakers: [
      "Right next door at Gate 3 in Tashkent — would love a quick tea to compare notes on regional investing and water projects.",
      "Saw our shared interest in entrepreneurship and Central Asia. Free for a 15-minute chat before HY 271?",
    ],
  },
];

const state = {
  mode: "preset",
  hubCode: "IAD",
  customCode: "CDG",
  flight: "TK 8",
  gate: "B42",
  window: "medium",
  name: "Ayoob",
  headline: "Global Health Executive & Investor",
  linkedin: true,
  phone: true,
  interests: ["Global Health", "Policy & Diplomacy", "Venture & Investing"],
  disclaimer: true,
  activeMatchId: null,
  icebreakerIdx: 0,
  sentIds: new Set(),
};

const els = {
  modePreset: document.getElementById("modePreset"),
  modeCustom: document.getElementById("modeCustom"),
  presetWrap: document.getElementById("presetWrap"),
  customWrap: document.getElementById("customWrap"),
  hubSelect: document.getElementById("hubSelect"),
  customAirport: document.getElementById("customAirport"),
  flightInput: document.getElementById("flightInput"),
  gateInput: document.getElementById("gateInput"),
  windowSelect: document.getElementById("windowSelect"),
  airportSummary: document.getElementById("airportSummary"),
  nameInput: document.getElementById("nameInput"),
  headlineInput: document.getElementById("headlineInput"),
  linkedinToggle: document.getElementById("linkedinToggle"),
  phoneToggle: document.getElementById("phoneToggle"),
  trustBadge: document.getElementById("trustBadge"),
  interestChips: document.getElementById("interestChips"),
  matchesHeading: document.getElementById("matchesHeading"),
  disclaimerGateWarn: document.getElementById("disclaimerGateWarn"),
  matchesGrid: document.getElementById("matchesGrid"),
  icebreakerSub: document.getElementById("icebreakerSub"),
  inviteStatusBadge: document.getElementById("inviteStatusBadge"),
  icebreakerMeta: document.getElementById("icebreakerMeta"),
  icebreakerQuote: document.getElementById("icebreakerQuote"),
  swapPromptBtn: document.getElementById("swapPromptBtn"),
  sendInviteBtn: document.getElementById("sendInviteBtn"),
  disclaimerToggle: document.getElementById("disclaimerToggle"),
};

GLOBAL_HUBS.forEach((hub) => {
  const opt = document.createElement("option");
  opt.value = hub.code;
  opt.textContent = `${hub.code} — ${hub.city} (${hub.region})`;
  els.hubSelect.appendChild(opt);
});

function getActiveAirport() {
  const code = state.mode === "custom"
    ? (state.customCode.trim().toUpperCase().slice(0, 4) || "ANY")
    : state.hubCode;
  const found = GLOBAL_HUBS.find((h) => h.code === code);
  if (found) return found;
  return {
    code,
    city: "Worldwide Airport",
    name: `${code} International Terminal`,
    region: "Global Network",
    defaultGate: state.gate || "B12",
    spot: `${code} Post-Security Coffee Bar near Gate ${state.gate || "B12"}`,
  };
}

function getRankedMatches(airport) {
  return TRAVELERS.map((t) => {
    const shared = t.interests.filter((i) => state.interests.includes(i));
    const sameHub = t.hub === airport.code;
    const score = Math.min(98, (sameHub ? 38 : 22) + shared.length * 19 + (t.linkedin ? 10 : 0) + (t.phone ? 6 : 0));
    const gateNum = parseInt((state.gate || "14").replace(/\D/g, ""), 10) || 14;
    const prefix = (state.gate || "B").slice(0, 1);
    const displayGate = sameHub ? t.gate : `${prefix}${Math.max(1, gateNum + (t.id.charCodeAt(1) % 5) - 2)}`;
    const mins = state.window === "short" ? "45" : state.window === "long" ? "110" : "75";
    const displayOverlap = sameHub ? t.overlap : `${mins} min overlap · near Gate ${displayGate} (${airport.code})`;
    return { ...t, score, shared, displayGate, displayOverlap };
  }).sort((a, b) => b.score - a.score).slice(0, 3);
}

function initials(name) {
  return name.split(" ").map((p) => p[0]).slice(0, 2).join("").toUpperCase();
}

function render() {
  const airport = getActiveAirport();

  els.modePreset.classList.toggle("active", state.mode === "preset");
  els.modeCustom.classList.toggle("active", state.mode === "custom");
  els.presetWrap.classList.toggle("hidden", state.mode !== "preset");
  els.customWrap.classList.toggle("hidden", state.mode !== "custom");

  els.airportSummary.innerHTML = `<strong>${airport.code} · ${airport.name}</strong> — Flight ${state.flight || "TBD"}, Gate ${state.gate || "TBD"} · Nearest public spot: ${airport.spot}`;

  if (state.linkedin && state.phone) {
    els.trustBadge.className = "badge badge-success";
    els.trustBadge.textContent = "LinkedIn + Phone Verified";
  } else if (state.linkedin) {
    els.trustBadge.className = "badge badge-accent";
    els.trustBadge.textContent = "LinkedIn Verified";
  } else {
    els.trustBadge.className = "badge badge-warn";
    els.trustBadge.textContent = "Unverified Preview Profile";
  }

  els.interestChips.innerHTML = "";
  ALL_INTERESTS.forEach((interest) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `chip ${state.interests.includes(interest) ? "active" : ""}`;
    btn.textContent = interest;
    btn.onclick = () => {
      if (state.interests.includes(interest)) {
        if (state.interests.length > 1) state.interests = state.interests.filter((x) => x !== interest);
      } else {
        state.interests = [...state.interests, interest];
      }
      render();
    };
    els.interestChips.appendChild(btn);
  });

  els.matchesHeading.textContent = `3. Compatible Travelers at ${airport.code}`;
  els.disclaimerGateWarn.classList.toggle("hidden", state.disclaimer);

  const matches = getRankedMatches(airport);
  let active = matches.find((m) => m.id === state.activeMatchId) || matches[0];
  state.activeMatchId = active.id;

  els.matchesGrid.innerHTML = "";
  matches.forEach((m) => {
    const sent = state.sentIds.has(m.id);
    const card = document.createElement("div");
    card.className = `match-card ${m.id === active.id ? "selected" : ""}`;
    card.innerHTML = `
      <div class="match-head">
        <div class="avatar">${initials(m.name)}</div>
        <div>
          <div class="match-name">${m.name}</div>
          <div class="match-role">${m.role} · ${m.org}</div>
        </div>
      </div>
      <div class="kv-list">
        <div class="kv-row"><span>Match Score</span><span>${m.score}% fit</span></div>
        <div class="kv-row"><span>Gate &amp; Flight</span><span>Gate ${m.displayGate} · ${m.flight}</span></div>
        <div class="kv-row"><span>Overlap</span><span>${m.displayOverlap}</span></div>
        <div class="kv-row"><span>Verification</span><span>${m.phone ? "LinkedIn + Phone" : "LinkedIn Only"}</span></div>
        <div class="kv-row"><span>Shared Topics</span><span>${(m.shared.length ? m.shared : m.interests.slice(0, 2)).join(", ")}</span></div>
      </div>
      <div class="actions-row">
        <button type="button" class="btn ${sent ? "btn-secondary" : "btn-primary"} suggest-btn" ${state.disclaimer ? "" : "disabled"}>
          ${sent ? "Coffee Suggested" : "Suggest 20-Min Coffee"}
        </button>
        <button type="button" class="btn btn-secondary preview-btn">
          ${m.id === active.id ? "Viewing Icebreaker" : "Preview Icebreaker"}
        </button>
      </div>
    `;
    card.querySelector(".suggest-btn").onclick = () => {
      if (!state.disclaimer) return;
      state.activeMatchId = m.id;
      state.sentIds.add(m.id);
      render();
    };
    card.querySelector(".preview-btn").onclick = () => {
      state.activeMatchId = m.id;
      state.icebreakerIdx = 0;
      render();
    };
    els.matchesGrid.appendChild(card);
  });

  const isActiveSent = state.sentIds.has(active.id);
  els.icebreakerSub.textContent = `Prepared for ${state.name || "Traveler"} and ${active.name} at ${airport.code}.`;
  els.inviteStatusBadge.className = `badge ${isActiveSent ? "badge-success" : "badge-neutral"}`;
  els.inviteStatusBadge.textContent = isActiveSent ? "Suggestion queued (preview)" : "Ready to send";
  els.icebreakerMeta.innerHTML = `
    <div class="meta-item"><strong>Recipient</strong>${active.name} (${active.role}, ${active.org})</div>
    <div class="meta-item"><strong>Suggested Public Spot</strong>${airport.spot}</div>
    <div class="meta-item"><strong>Duration &amp; Area</strong>15–20 min · Post-security airside only</div>
  `;
  els.icebreakerQuote.textContent = `"${active.icebreakers[state.icebreakerIdx % active.icebreakers.length]}"`;
  els.sendInviteBtn.textContent = isActiveSent ? "Withdraw Preview Suggestion" : "Send One-Tap Coffee Suggestion";
  els.sendInviteBtn.className = `btn ${isActiveSent ? "btn-secondary" : "btn-primary"}`;
  els.sendInviteBtn.disabled = !state.disclaimer && !isActiveSent;
}

els.modePreset.onclick = () => { state.mode = "preset"; render(); };
els.modeCustom.onclick = () => { state.mode = "custom"; render(); };
els.hubSelect.onchange = (e) => {
  state.hubCode = e.target.value;
  const hub = GLOBAL_HUBS.find((h) => h.code === state.hubCode);
  if (hub) { state.gate = hub.defaultGate; els.gateInput.value = hub.defaultGate; }
  state.activeMatchId = null;
  render();
};
els.customAirport.oninput = (e) => { state.customCode = e.target.value.toUpperCase(); render(); };
els.flightInput.oninput = (e) => { state.flight = e.target.value; render(); };
els.gateInput.oninput = (e) => { state.gate = e.target.value; render(); };
els.windowSelect.onchange = (e) => { state.window = e.target.value; render(); };
els.nameInput.oninput = (e) => { state.name = e.target.value; render(); };
els.headlineInput.oninput = (e) => { state.headline = e.target.value; render(); };
els.linkedinToggle.onchange = (e) => { state.linkedin = e.target.checked; render(); };
els.phoneToggle.onchange = (e) => { state.phone = e.target.checked; render(); };
els.disclaimerToggle.onchange = (e) => { state.disclaimer = e.target.checked; render(); };
els.swapPromptBtn.onclick = () => { state.icebreakerIdx += 1; render(); };
els.sendInviteBtn.onclick = () => {
  if (!state.activeMatchId) return;
  if (state.sentIds.has(state.activeMatchId)) {
    state.sentIds.delete(state.activeMatchId);
  } else if (state.disclaimer) {
    state.sentIds.add(state.activeMatchId);
  }
  render();
};

render();
