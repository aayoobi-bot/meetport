// Meetport — global airport layover networking (early preview)

const AIRPORTS = [
  { code: "IAD", city: "Washington, D.C.", name: "Washington Dulles International" },
  { code: "JFK", city: "New York", name: "John F. Kennedy International" },
  { code: "EWR", city: "Newark", name: "Newark Liberty International" },
  { code: "LAX", city: "Los Angeles", name: "Los Angeles International" },
  { code: "ORD", city: "Chicago", name: "Chicago O'Hare International" },
  { code: "ATL", city: "Atlanta", name: "Hartsfield-Jackson Atlanta International" },
  { code: "SFO", city: "San Francisco", name: "San Francisco International" },
  { code: "MIA", city: "Miami", name: "Miami International" },
  { code: "YYZ", city: "Toronto", name: "Toronto Pearson International" },
  { code: "MEX", city: "Mexico City", name: "Mexico City International" },
  { code: "GRU", city: "São Paulo", name: "São Paulo/Guarulhos International" },
  { code: "BOG", city: "Bogotá", name: "El Dorado International" },
  { code: "LHR", city: "London", name: "London Heathrow" },
  { code: "CDG", city: "Paris", name: "Paris Charles de Gaulle" },
  { code: "FRA", city: "Frankfurt", name: "Frankfurt Airport" },
  { code: "MUC", city: "Munich", name: "Munich Airport" },
  { code: "AMS", city: "Amsterdam", name: "Amsterdam Airport Schiphol" },
  { code: "MAD", city: "Madrid", name: "Adolfo Suárez Madrid-Barajas" },
  { code: "BCN", city: "Barcelona", name: "Josep Tarradellas Barcelona-El Prat" },
  { code: "FCO", city: "Rome", name: "Rome Fiumicino" },
  { code: "ZRH", city: "Zurich", name: "Zurich Airport" },
  { code: "VIE", city: "Vienna", name: "Vienna International" },
  { code: "CPH", city: "Copenhagen", name: "Copenhagen Airport" },
  { code: "ARN", city: "Stockholm", name: "Stockholm Arlanda" },
  { code: "IST", city: "Istanbul", name: "Istanbul Airport" },
  { code: "DXB", city: "Dubai", name: "Dubai International" },
  { code: "DOH", city: "Doha", name: "Hamad International" },
  { code: "AUH", city: "Abu Dhabi", name: "Zayed International" },
  { code: "CAI", city: "Cairo", name: "Cairo International" },
  { code: "JNB", city: "Johannesburg", name: "O. R. Tambo International" },
  { code: "NBO", city: "Nairobi", name: "Jomo Kenyatta International" },
  { code: "ADD", city: "Addis Ababa", name: "Addis Ababa Bole International" },
  { code: "LOS", city: "Lagos", name: "Murtala Muhammed International" },
  { code: "DEL", city: "Delhi", name: "Indira Gandhi International" },
  { code: "BOM", city: "Mumbai", name: "Chhatrapati Shivaji Maharaj International" },
  { code: "BKK", city: "Bangkok", name: "Suvarnabhumi Airport" },
  { code: "KUL", city: "Kuala Lumpur", name: "Kuala Lumpur International" },
  { code: "SIN", city: "Singapore", name: "Singapore Changi" },
  { code: "HKG", city: "Hong Kong", name: "Hong Kong International" },
  { code: "ICN", city: "Seoul", name: "Incheon International" },
  { code: "HND", city: "Tokyo", name: "Tokyo Haneda" },
  { code: "NRT", city: "Tokyo", name: "Narita International" },
  { code: "TAS", city: "Tashkent", name: "Tashkent International" },
  { code: "ALA", city: "Almaty", name: "Almaty International" },
  { code: "SYD", city: "Sydney", name: "Sydney Kingsford Smith" },
  { code: "MEL", city: "Melbourne", name: "Melbourne Airport" },
  { code: "AKL", city: "Auckland", name: "Auckland Airport" },
];

const QUICK_HUBS = ["IST", "LHR", "DXB", "JFK", "IAD", "SIN", "HND", "TAS", "CDG"];

const ALL_INTERESTS = [
  "Startups & Tech",
  "Investing & Finance",
  "Healthcare",
  "Energy & Climate",
  "Design & Media",
  "Consulting & Strategy",
  "Travel & Aviation",
  "Global Affairs",
];

// Example traveler profiles shown during the early preview.
const TRAVELERS = [
  {
    id: "t1", name: "Sarah Miller", role: "Product Lead", org: "Northwind Software", gateOffset: 2, flight: "UA 857",
    interests: ["Startups & Tech", "Design & Media"], verified: "LinkedIn + Phone",
    icebreakers: [
      "Looks like we're both waiting near the same gate — up for a quick coffee to swap notes on building products?",
      "I have about 30 minutes before boarding. Would love to hear what you're working on over an espresso.",
    ],
  },
  {
    id: "t2", name: "David Morales", role: "Investment Associate", org: "Harbor Point Capital", gateOffset: -3, flight: "AA 104",
    interests: ["Investing & Finance", "Consulting & Strategy"], verified: "LinkedIn + Phone",
    icebreakers: [
      "Saw we share an interest in investing — fancy a 20-minute coffee before our flights?",
      "Long layover on my end. Happy to trade market views over a quick coffee near the gate.",
    ],
  },
  {
    id: "t3", name: "Lauren Hayes", role: "Strategy Consultant", org: "Beacon Advisory", gateOffset: 1, flight: "AF 023",
    interests: ["Consulting & Strategy", "Global Affairs"], verified: "LinkedIn",
    icebreakers: [
      "Fellow consultant passing through? I'd enjoy a short chat about strategy work over coffee.",
      "Two gates away and some time to spare — up for a quick conversation before boarding?",
    ],
  },
  {
    id: "t4", name: "Jason Carter", role: "Aviation Operations Manager", org: "Pacific Air Services", gateOffset: 4, flight: "NH 110",
    interests: ["Travel & Aviation", "Startups & Tech"], verified: "LinkedIn + Phone",
    icebreakers: [
      "Always curious how other frequent flyers handle connections — quick coffee near the gate?",
      "I work in aviation operations and love hearing travelers' airport hacks. 15 minutes for a coffee?",
    ],
  },
  {
    id: "t5", name: "Emily Brooks", role: "Healthcare Program Manager", org: "Lakeside Health Network", gateOffset: -1, flight: "DL 402",
    interests: ["Healthcare", "Consulting & Strategy"], verified: "LinkedIn + Phone",
    icebreakers: [
      "Noticed we share an interest in healthcare — would you be up for a quick coffee before boarding?",
      "I have a bit of time before my flight. Happy to compare notes on healthcare programs over tea.",
    ],
  },
  {
    id: "t6", name: "Michael Grant", role: "Energy Analyst", org: "Verde Power", gateOffset: 3, flight: "LA 8084",
    interests: ["Energy & Climate", "Investing & Finance"], verified: "LinkedIn",
    icebreakers: [
      "Fellow energy and climate enthusiast? Let's grab a coffee and swap ideas before our flights.",
      "Short layover, good conversation — up for 20 minutes near the gate?",
    ],
  },
  {
    id: "t7", name: "Amanda Collins", role: "Founder", org: "Brightpath Logistics", gateOffset: -2, flight: "KQ 101",
    interests: ["Startups & Tech", "Global Affairs"], verified: "LinkedIn + Phone",
    icebreakers: [
      "Founder to founder — I'd love to hear your story over a quick coffee before boarding.",
      "Connecting through here with an hour to spare. Up for a short chat about startups?",
    ],
  },
  {
    id: "t8", name: "Ryan Brooks", role: "Principal", org: "Nordic Growth Partners", gateOffset: 5, flight: "SK 903",
    interests: ["Investing & Finance", "Energy & Climate"], verified: "LinkedIn + Phone",
    icebreakers: [
      "Waiting on my connection — would love a 15-minute coffee to trade views on growth investing.",
      "Looks like we share an interest in investing. Up for a quick chat near the gate?",
    ],
  },
  {
    id: "t9", name: "Ashley Morgan", role: "Design Director", org: "Studio Meridian", gateOffset: -4, flight: "AI 101",
    interests: ["Design & Media", "Startups & Tech"], verified: "LinkedIn + Phone",
    icebreakers: [
      "Always happy to meet another design-minded traveler — quick coffee before boarding?",
      "A couple of gates over with time to spare. Want to swap creative notes over tea?",
    ],
  },
  {
    id: "t10", name: "Matt Turner", role: "Media Producer", org: "Lumen Studios", gateOffset: 2, flight: "AZ 610",
    interests: ["Design & Media", "Travel & Aviation"], verified: "LinkedIn",
    icebreakers: [
      "I'm working on a travel documentary and love meeting fellow travelers — coffee before boarding?",
      "Have some time before my flight. Up for a quick chat about media and travel?",
    ],
  },
  {
    id: "t11", name: "Daniel Kim", role: "Engineering Manager", org: "Orbit Cloud", gateOffset: -1, flight: "KE 082",
    interests: ["Startups & Tech", "Investing & Finance"], verified: "LinkedIn + Phone",
    icebreakers: [
      "Fellow tech traveler? I'd enjoy a quick coffee to talk about what you're building.",
      "Near your gate with 30 minutes to spare — up for a short conversation?",
    ],
  },
  {
    id: "t12", name: "Rachel Bennett", role: "Policy Advisor", org: "Civic Futures Institute", gateOffset: 3, flight: "BA 178",
    interests: ["Global Affairs", "Healthcare"], verified: "LinkedIn + Phone",
    icebreakers: [
      "Saw we share an interest in global affairs — fancy a 20-minute coffee before our flights?",
      "Long connection ahead. Happy to chat about policy and international work over coffee.",
    ],
  },
];

const state = {
  airportQuery: "",
  flight: "",
  gate: "",
  window: "medium",
  name: "",
  headline: "",
  linkedin: false,
  phone: false,
  interests: [],
  disclaimer: false,
  openIcebreakers: new Set(),
  icebreakerIdx: {},
  sentIds: new Set(),
};

const $ = (id) => document.getElementById(id);
const els = {
  airportInput: $("airportInput"),
  airportList: $("airportList"),
  hubPills: $("hubPills"),
  flightInput: $("flightInput"),
  gateInput: $("gateInput"),
  windowSelect: $("windowSelect"),
  airportSummary: $("airportSummary"),
  nameInput: $("nameInput"),
  headlineInput: $("headlineInput"),
  linkedinBtn: $("linkedinBtn"),
  linkedinBtnLabel: $("linkedinBtnLabel"),
  phoneBtn: $("phoneBtn"),
  phoneBtnLabel: $("phoneBtnLabel"),
  trustBadge: $("trustBadge"),
  interestChips: $("interestChips"),
  matchesHeading: $("matchesHeading"),
  matchesSub: $("matchesSub"),
  matchesEmpty: $("matchesEmpty"),
  disclaimerGateWarn: $("disclaimerGateWarn"),
  matchesGrid: $("matchesGrid"),
  disclaimerToggle: $("disclaimerToggle"),
};

// Populate the worldwide airport list.
AIRPORTS.forEach((a) => {
  const opt = document.createElement("option");
  opt.value = a.code;
  opt.label = a.city + " — " + a.name;
  opt.textContent = a.city + " — " + a.name;
  els.airportList.appendChild(opt);
});

QUICK_HUBS.forEach((code) => {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "hub-pill";
  btn.dataset.code = code;
  btn.textContent = code;
  btn.setAttribute("aria-label", "Select " + code);
  btn.onclick = () => {
    state.airportQuery = code;
    els.airportInput.value = code;
    render();
  };
  els.hubPills.appendChild(btn);
});

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  }[c]));
}

// Resolve whatever the traveler typed: a code, "CODE — City", a city, or any 3-letter code.
function resolveAirport(raw) {
  const text = (raw || "").trim();
  if (!text) return null;
  const upper = text.toUpperCase();

  const exact = AIRPORTS.find((a) => a.code === upper);
  if (exact) return exact;

  const leading = upper.match(/^([A-Z]{3})\b/);
  if (leading) {
    const found = AIRPORTS.find((a) => a.code === leading[1]);
    if (found) return found;
    return { code: leading[1], city: "", name: leading[1] + " Airport", custom: true };
  }

  const lower = text.toLowerCase();
  const byPlace = AIRPORTS.find((a) =>
    a.city.toLowerCase() === lower ||
    a.name.toLowerCase() === lower ||
    (lower.length >= 3 && (a.city.toLowerCase().startsWith(lower) || a.name.toLowerCase().includes(lower)))
  );
  if (byPlace) return byPlace;

  return { pending: true };
}

function hashCode(str) {
  let h = 0;
  for (let i = 0; i < str.length; i += 1) h = (h * 31 + str.charCodeAt(i)) >>> 0;
  return h;
}

function nearbyGate(userGate, offset) {
  const gate = (userGate || "").trim().toUpperCase();
  const m = gate.match(/^(.*?)(\d+)(\D*)$/);
  if (!m) {
    const letters = "ABCDEFGH";
    return letters[(Math.abs(offset) + 1) % letters.length] + (10 + Math.abs(offset) * 3);
  }
  const num = Math.max(1, parseInt(m[2], 10) + offset);
  return m[1] + num + m[3];
}

function getRankedMatches(airport) {
  const shift = hashCode(airport.code) % TRAVELERS.length;
  const rotated = TRAVELERS.map((_, i) => TRAVELERS[(i + shift) % TRAVELERS.length]);
  const windowMins = state.window === "short" ? 50 : state.window === "long" ? 120 : 80;

  return rotated.map((t, idx) => {
    const shared = t.interests.filter((i) => state.interests.includes(i));
    const gate = nearbyGate(state.gate, t.gateOffset);
    const walk = Math.max(1, Math.abs(t.gateOffset)) * 2;
    const overlap = Math.max(30, windowMins - idx * 5);
    const variety = hashCode(airport.code + t.id) % 9;
    const score = Math.min(97, 58 + shared.length * 11 + (t.verified.includes("Phone") ? 3 : 0) + Math.max(0, 5 - Math.abs(t.gateOffset)) + variety);
    return { ...t, shared, displayGate: gate, walk, overlap, score };
  }).sort((a, b) => b.score - a.score).slice(0, 3);
}

function initials(name) {
  return name.split(" ").map((p) => p[0]).slice(0, 2).join("").toUpperCase();
}

function render() {
  const airport = resolveAirport(state.airportQuery);
  const ready = airport && !airport.pending;

  // Step 1
  els.hubPills.querySelectorAll(".hub-pill").forEach((btn) => {
    btn.classList.toggle("active", !!ready && btn.dataset.code === airport.code);
  });

  if (!state.airportQuery.trim()) {
    els.airportSummary.textContent = "Choose any airport worldwide to get started.";
  } else if (!ready) {
    els.airportSummary.textContent = "Keep typing — enter a 3-letter airport code or a city name.";
  } else {
    const place = airport.city ? airport.code + " · " + airport.name + ", " + airport.city : airport.code + " · " + airport.name;
    const flight = state.flight.trim() ? " · Flight " + escapeHtml(state.flight.trim()) : "";
    const gate = state.gate.trim() ? " · Gate " + escapeHtml(state.gate.trim()) : "";
    els.airportSummary.innerHTML = "<strong>" + escapeHtml(place) + "</strong>" + flight + gate;
  }

  // Step 2
  els.linkedinBtn.classList.toggle("verified", state.linkedin);
  els.linkedinBtn.setAttribute("aria-pressed", String(state.linkedin));
  els.linkedinBtnLabel.textContent = state.linkedin ? "✓ LinkedIn Verified" : "Continue with LinkedIn";

  els.phoneBtn.classList.toggle("verified", state.phone);
  els.phoneBtn.setAttribute("aria-pressed", String(state.phone));
  els.phoneBtnLabel.textContent = state.phone ? "✓ Phone Verified" : "Verify Phone (Optional)";

  if (state.linkedin && state.phone) {
    els.trustBadge.className = "badge badge-success";
    els.trustBadge.textContent = "LinkedIn + Phone Verified";
  } else if (state.linkedin) {
    els.trustBadge.className = "badge badge-accent";
    els.trustBadge.textContent = "LinkedIn Verified";
  } else if (state.phone) {
    els.trustBadge.className = "badge badge-accent";
    els.trustBadge.textContent = "Phone Verified";
  } else {
    els.trustBadge.className = "badge badge-neutral";
    els.trustBadge.textContent = "Not verified";
  }

  els.interestChips.innerHTML = "";
  ALL_INTERESTS.forEach((interest) => {
    const btn = document.createElement("button");
    btn.type = "button";
    const active = state.interests.includes(interest);
    btn.className = "chip" + (active ? " active" : "");
    btn.textContent = interest;
    btn.setAttribute("aria-pressed", String(active));
    btn.onclick = () => {
      state.interests = active
        ? state.interests.filter((x) => x !== interest)
        : [...state.interests, interest];
      render();
    };
    els.interestChips.appendChild(btn);
  });

  // Step 3
  els.matchesEmpty.classList.toggle("hidden", !!ready);
  els.matchesGrid.classList.toggle("hidden", !ready);
  els.disclaimerGateWarn.classList.toggle("hidden", !ready || state.disclaimer);

  if (!ready) {
    els.matchesHeading.textContent = "Travelers Near Your Gate";
    els.matchesGrid.innerHTML = "";
    return;
  }

  els.matchesHeading.textContent = "Travelers Near Your Gate at " + airport.code;
  const matches = getRankedMatches(airport);
  els.matchesGrid.innerHTML = "";

  matches.forEach((m) => {
    const sent = state.sentIds.has(m.id);
    const open = state.openIcebreakers.has(m.id);
    const idx = state.icebreakerIdx[m.id] || 0;
    const tags = (m.shared.length ? m.shared : m.interests).map((t) => '<span class="tag">' + escapeHtml(t) + "</span>").join("");

    const card = document.createElement("article");
    card.className = "match-card";
    card.innerHTML =
      '<div class="match-head">' +
        '<div class="avatar" aria-hidden="true">' + initials(m.name) + "</div>" +
        "<div>" +
          '<div class="match-name">' + escapeHtml(m.name) + "</div>" +
          '<div class="match-role">' + escapeHtml(m.role) + " · " + escapeHtml(m.org) + "</div>" +
        "</div>" +
        '<span class="match-score">' + m.score + "% match</span>" +
      "</div>" +
      '<div class="match-meta">' +
        "<span>Gate <strong>" + escapeHtml(m.displayGate) + "</strong> · " + escapeHtml(m.flight) + " · ~" + m.walk + " min walk</span>" +
        "<span><strong>" + m.overlap + " min</strong> layover overlap · " + escapeHtml(m.verified) + " verified</span>" +
      "</div>" +
      '<div class="match-tags">' + tags + "</div>" +
      '<div class="match-actions">' +
        '<button type="button" class="btn ' + (sent ? "btn-done" : "btn-primary") + ' suggest-btn"' + (state.disclaimer ? "" : " disabled") + ">" +
          (sent ? "✓ Coffee Suggested" : "Suggest 20-Min Coffee") +
        "</button>" +
        (sent ? '<div class="sent-note">Suggestion saved for ' + escapeHtml(m.name.split(" ")[0]) + " · public post-security area only</div>" : "") +
        '<button type="button" class="link-btn ice-toggle" aria-expanded="' + open + '">' + (open ? "Hide Icebreaker" : "Show Icebreaker") + "</button>" +
        (open
          ? '<div class="icebreaker"><p>“' + escapeHtml(m.icebreakers[idx % m.icebreakers.length]) + "”</p>" +
            '<button type="button" class="btn btn-secondary swap-btn">Swap Icebreaker</button></div>'
          : "") +
      "</div>";

    card.querySelector(".suggest-btn").onclick = () => {
      if (!state.disclaimer) return;
      if (sent) state.sentIds.delete(m.id);
      else state.sentIds.add(m.id);
      render();
    };
    card.querySelector(".ice-toggle").onclick = () => {
      if (open) state.openIcebreakers.delete(m.id);
      else state.openIcebreakers.add(m.id);
      render();
    };
    const swap = card.querySelector(".swap-btn");
    if (swap) {
      swap.onclick = () => {
        state.icebreakerIdx[m.id] = idx + 1;
        render();
      };
    }
    els.matchesGrid.appendChild(card);
  });
}

els.airportInput.addEventListener("input", (e) => { state.airportQuery = e.target.value; render(); });
els.flightInput.addEventListener("input", (e) => { state.flight = e.target.value; render(); });
els.gateInput.addEventListener("input", (e) => { state.gate = e.target.value; render(); });
els.windowSelect.addEventListener("change", (e) => { state.window = e.target.value; render(); });
els.nameInput.addEventListener("input", (e) => { state.name = e.target.value; });
els.headlineInput.addEventListener("input", (e) => { state.headline = e.target.value; });
els.linkedinBtn.addEventListener("click", () => { state.linkedin = !state.linkedin; render(); });
els.phoneBtn.addEventListener("click", () => { state.phone = !state.phone; render(); });
els.disclaimerToggle.addEventListener("change", (e) => { state.disclaimer = e.target.checked; render(); });

render();
