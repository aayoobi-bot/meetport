// MeetPort — global airport layover networking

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
  "AI & Data",
  "Engineering",
  "Marketing & Sales",
  "Law & Policy",
  "Education & Research",
  "Science & Medicine",
  "Nonprofit & Social Impact",
  "Real Estate & Infrastructure",
  "Arts & Culture",
  "Books & Writing",
  "Food & Hospitality",
  "Sports & Outdoors",
  "Entrepreneurship",
  "Sustainability",
];
const POPULAR_INTEREST_COUNT = 9; // shown by default in the Edit pop-up
const OTHER_INTEREST = "Other";
const MAX_INTERESTS = 12; // matches the API limit

// Example traveler profiles.
const TRAVELERS = [
  {
    id: "t1", name: "Sarah Miller", role: "Product Lead", org: "Northwind Software", gateOffset: 2, flight: "UA 857",
    interests: ["Startups & Tech", "Design & Media"],
    icebreakers: [
      "Looks like we're both waiting near the same gate — up for a quick conversation about what you're building?",
      "I have about 30 minutes before boarding. Would love to hear what you're working on.",
    ],
  },
  {
    id: "t2", name: "David Morales", role: "Investment Associate", org: "Harbor Point Capital", gateOffset: -3, flight: "AA 104",
    interests: ["Investing & Finance", "Consulting & Strategy"],
    icebreakers: [
      "Saw we share an interest in investing — up for a good conversation before our flights?",
      "Long layover on my end. Happy to trade market views with a quick chat near the gate.",
    ],
  },
  {
    id: "t3", name: "Lauren Hayes", role: "Strategy Consultant", org: "Beacon Advisory", gateOffset: 1, flight: "AF 023",
    interests: ["Consulting & Strategy", "Global Affairs"],
    icebreakers: [
      "Fellow consultant passing through? I'd enjoy a short, genuine chat about strategy work.",
      "Two gates away and some time to spare — up for a quick conversation before boarding?",
    ],
  },
  {
    id: "t4", name: "Jason Carter", role: "Aviation Operations Manager", org: "Pacific Air Services", gateOffset: 4, flight: "NH 110",
    interests: ["Travel & Aviation", "Startups & Tech"],
    icebreakers: [
      "Always curious how other frequent flyers handle connections — up for a quick chat near the gate?",
      "I work in aviation operations and love hearing travelers' airport stories. 15 minutes for a chat?",
    ],
  },
  {
    id: "t5", name: "Emily Brooks", role: "Healthcare Program Manager", org: "Lakeside Health Network", gateOffset: -1, flight: "DL 402",
    interests: ["Healthcare", "Consulting & Strategy"],
    icebreakers: [
      "Noticed we share an interest in healthcare — would you be up for a good conversation before boarding?",
      "I have a bit of time before my flight. Happy to compare notes on healthcare programs.",
    ],
  },
  {
    id: "t6", name: "Michael Grant", role: "Energy Analyst", org: "Verde Power", gateOffset: 3, flight: "LA 8084",
    interests: ["Energy & Climate", "Investing & Finance"],
    icebreakers: [
      "Fellow energy and climate enthusiast? Let's swap ideas and have a real conversation before our flights.",
      "Short layover, good conversation — up for 20 minutes near the gate?",
    ],
  },
  {
    id: "t7", name: "Amanda Collins", role: "Founder", org: "Brightpath Logistics", gateOffset: -2, flight: "KQ 101",
    interests: ["Startups & Tech", "Global Affairs"],
    icebreakers: [
      "Founder to founder — I'd love to hear your story before boarding.",
      "Connecting through here with an hour to spare. Up for a short chat about startups?",
    ],
  },
  {
    id: "t8", name: "Ryan Brooks", role: "Principal", org: "Nordic Growth Partners", gateOffset: 5, flight: "SK 903",
    interests: ["Investing & Finance", "Energy & Climate"],
    icebreakers: [
      "Waiting on my connection — would love a 15-minute conversation to trade views on growth investing.",
      "Looks like we share an interest in investing. Up for a quick chat near the gate?",
    ],
  },
  {
    id: "t9", name: "Ashley Morgan", role: "Design Director", org: "Studio Meridian", gateOffset: -4, flight: "AI 101",
    interests: ["Design & Media", "Startups & Tech"],
    icebreakers: [
      "Always happy to meet another design-minded traveler — up for a quick chat before boarding?",
      "A couple of gates over with time to spare. Want to swap creative notes?",
    ],
  },
  {
    id: "t10", name: "Matt Turner", role: "Media Producer", org: "Lumen Studios", gateOffset: 2, flight: "AZ 610",
    interests: ["Design & Media", "Travel & Aviation"],
    icebreakers: [
      "I'm working on a travel documentary and love meeting fellow travelers — up for a chat before boarding?",
      "Have some time before my flight. Up for a quick chat about media and travel?",
    ],
  },
  {
    id: "t11", name: "Daniel Kim", role: "Engineering Manager", org: "Orbit Cloud", gateOffset: -1, flight: "KE 082",
    interests: ["Startups & Tech", "Investing & Finance"],
    icebreakers: [
      "Fellow tech traveler? I'd enjoy a good conversation about what you're building.",
      "Near your gate with 30 minutes to spare — up for a short conversation?",
    ],
  },
  {
    id: "t12", name: "Rachel Bennett", role: "Policy Advisor", org: "Civic Futures Institute", gateOffset: 3, flight: "BA 178",
    interests: ["Global Affairs", "Healthcare"],
    icebreakers: [
      "Saw we share an interest in global affairs — up for a 20-minute conversation before our flights?",
      "Long connection ahead. Happy to have a genuine chat about policy and international work.",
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
  otherOpen: false,
  interestsExpanded: false,
  interests: [],
  disclaimer: false,
  activeTab: "matches", // signed-in workspace tab: "messages" | "matches" | "layover"
  tabChosen: false,
  landed: false,
  fromSharedLink: false,
  openThread: null,
  setupOpen: false,
  openIcebreakers: new Set(),
  icebreakerIdx: {},
  sentIds: new Set(),
  token: null,
  user: null,
  liveByAirport: {},
  liveTotal: {},
  hellos: { sent: [], received: [] },
  threadDrafts: {},
  threadStatus: {},
  freshHelloIds: new Set(),
  liveLayover: null,
  signingIn: false,
  mode: "live", // "live" = at the airport now, "upcoming" = plan ahead
  travelDate: "",
  matchFilter: "live", // Step 3 view: "all" | "live" | "upcoming"
  myLayovers: [],
  availability: "available",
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
  interestChips: $("interestChips"),
  otherInterestField: $("otherInterestField"),
  otherInterestInput: $("otherInterestInput"),
  otherInterestAdd: $("otherInterestAdd"),
  otherInterestStatus: $("otherInterestStatus"),
  matchesHeading: $("matchesHeading"),
  availabilityToggle: $("availabilityToggle"),
  availabilityHint: $("availabilityHint"),
  matchesSub: $("matchesSub"),
  matchesEmpty: $("matchesEmpty"),
  matchesGrid: $("matchesGrid"),
  joinSlot: $("joinSlot"),
  profileSigninSlot: $("profileSigninSlot"),
  setupAccountSlot: $("setupAccountSlot"),
  setupModal: $("setupModal"),
  setupCloseBtn: $("setupCloseBtn"),
  editSetupBtn: $("editSetupBtn"),
  livePill: $("livePill"),
  livePillText: $("livePillText"),
  threadView: $("threadView"),
  matchesSetupBtn: $("matchesSetupBtn"),
  flightDetails: $("flightDetails"),
  emailSignin: $("emailSignin"),
  appTabs: $("appTabs"),
  tabMessagesBadge: $("tabMessagesBadge"),
  howToggle: $("howToggle"),
  howSection: $("howSection"),
  messagesEmpty: $("messagesEmpty"),
  safetyModal: $("safetyModal"),
  safetyAgreeBtn: $("safetyAgreeBtn"),
  safetyCloseBtn: $("safetyCloseBtn"),
  safetyCancelBtn: $("safetyCancelBtn"),
  safetyNoticeLink: $("safetyNoticeLink"),
  emailInput: $("emailInput"),
  emailSigninBtn: $("emailSigninBtn"),
  signinActions: $("signinActions"),
  signedInRow: $("signedInRow"),
  signedInBadge: $("signedInBadge"),
  signOutBtn: $("signOutBtn"),
  signinStatus: $("signinStatus"),
  goLiveBtn: $("goLiveBtn"),
  goLiveStatus: $("goLiveStatus"),
  hellosPanel: $("hellosPanel"),
  conversations: $("conversations"),
  hellosBadge: $("hellosBadge"),
  hellosRefreshBtn: $("hellosRefreshBtn"),
  hellosLiveNote: $("hellosLiveNote"),
  helloBanner: $("helloBanner"),
  helloBannerBtn: $("helloBannerBtn"),
  helloBannerClose: $("helloBannerClose"),
  messagePops: $("messagePops"),
  modeLiveBtn: $("modeLiveBtn"),
  modeUpcomingBtn: $("modeUpcomingBtn"),
  modeHint: $("modeHint"),
  travelDateField: $("travelDateField"),
  travelDateInput: $("travelDateInput"),
  matchFilters: $("matchFilters"),
  shareLayoverBtn: $("shareLayoverBtn"),
  shareToast: $("shareToast"),
  matchesSection: $("matchesSection"),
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
    const shared = t.interests.filter((i) => hasInterest(i));
    const gate = nearbyGate(state.gate, t.gateOffset);
    const walk = Math.max(1, Math.abs(t.gateOffset)) * 2;
    const overlap = Math.max(30, windowMins - idx * 5);
    const variety = hashCode(airport.code + t.id) % 9;
    const score = Math.min(97, 58 + shared.length * 11 + Math.max(0, 5 - Math.abs(t.gateOffset)) + variety);
    return { ...t, shared, displayGate: gate, walk, overlap, score };
  }).sort((a, b) => b.score - a.score).slice(0, 3);
}

// Local calendar dates as YYYY-MM-DD.
function localYmd(d) {
  return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
}
function addDaysLocal(days) {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return localYmd(d);
}
function formatTravelDate(ymd) {
  if (!ymd || !/^\d{4}-\d{2}-\d{2}$/.test(ymd)) return "";
  const d = new Date(ymd + "T12:00:00");
  if (isNaN(d)) return ymd;
  return d.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
}
function setupTravelDate() {
  const today = addDaysLocal(0);
  els.travelDateInput.min = today;
  els.travelDateInput.max = addDaysLocal(180);
  if (!state.travelDate || state.travelDate < today) state.travelDate = addDaysLocal(1);
  els.travelDateInput.value = state.travelDate;
}
setupTravelDate();

function setMode(mode) {
  state.mode = mode === "upcoming" ? "upcoming" : "live";
  state.matchFilter = state.mode;
  matchesLoadedFor = {};
  render();
}

function hasInterest(interest) {
  const key = String(interest || "").trim().toLowerCase();
  return state.interests.some((i) => String(i).trim().toLowerCase() === key);
}

function initials(name) {
  return name.split(" ").map((p) => p[0]).slice(0, 2).join("").toUpperCase();
}



function currentAvailability() {
  return state.availability === "busy" ? "busy" : "available";
}


const AVAIL_HINT_KEY = "meetport_avail_hint_seen";
let availHintStarted = false;
let availHintTimer = null;
function dismissAvailabilityHint() {
  const hint = els.availabilityHint;
  if (availHintTimer) {
    clearTimeout(availHintTimer);
    availHintTimer = null;
  }
  if (els.availabilityToggle) els.availabilityToggle.classList.remove("is-hinting");
  if (!hint || hint.classList.contains("hidden")) return;
  hint.classList.add("is-fading");
  setTimeout(() => {
    hint.classList.add("hidden");
    hint.classList.remove("is-fading");
  }, 600);
}
function maybeShowAvailabilityHint() {
  const toggle = els.availabilityToggle;
  const hint = els.availabilityHint;
  if (!toggle || !hint || availHintStarted) return;
  if (toggle.classList.contains("hidden")) return;
  let seen = false;
  try { seen = localStorage.getItem(AVAIL_HINT_KEY) === "1"; } catch {}
  if (seen) return;
  availHintStarted = true;
  try { localStorage.setItem(AVAIL_HINT_KEY, "1"); } catch {}
  toggle.classList.add("is-hinting");
  hint.classList.remove("hidden", "is-fading");
  availHintTimer = setTimeout(dismissAvailabilityHint, 5000);
}

function renderAvailabilityToggle() {
  const toggle = els.availabilityToggle;
  if (!toggle) return;
  const signedIn = !!state.user && !!state.token;
  toggle.classList.toggle("hidden", !signedIn);
  const current = currentAvailability();
  toggle.querySelectorAll(".availability-option").forEach((btn) => {
    btn.setAttribute("aria-pressed", String(btn.dataset.availability === current));
  });
  if (signedIn) maybeShowAvailabilityHint();
  else if (els.availabilityHint) els.availabilityHint.classList.add("hidden");
}

async function setAvailability(next) {
  if (!state.token || (next !== "available" && next !== "busy")) return;
  const previous = currentAvailability();
  if (next === previous) return;
  state.availability = next;
  renderAvailabilityToggle();
  try {
    const data = await api("/api/status", { method: "POST", body: JSON.stringify({ availability: next }) });
    state.availability = data.availability === "busy" ? "busy" : "available";
    renderAvailabilityToggle();
  } catch (e) {
    state.availability = previous;
    renderAvailabilityToggle();
  }
}

// Join alerts live only in this tab's memory; nothing is saved or sent to the server.
const joinAlerts = {
  enabled: false, userId: null, seen: new Map(), blocked: new Set(),
  audio: null, timer: null, notifications: [], generation: 0
};

function joinAlertsSignedIn() { return !!state.user && !!state.token; }

function clearJoinAlerts() {
  joinAlerts.enabled = false;
  joinAlerts.userId = null;
  joinAlerts.seen.clear();
  joinAlerts.blocked.clear();
  joinAlerts.generation += 1;
  clearTimeout(joinAlerts.timer);
  joinAlerts.timer = null;
  const toast = document.getElementById("joinAlertToast");
  if (toast) { toast.textContent = ""; toast.classList.add("hidden"); }
  joinAlerts.notifications.forEach((n) => { try { n.close(); } catch {} });
  joinAlerts.notifications = [];
  if (joinAlerts.audio) {
    try { Promise.resolve(joinAlerts.audio.close()).catch(() => {}); } catch {}
    joinAlerts.audio = null;
  }
  document.querySelectorAll(".join-alert-panel, .join-alert-header").forEach((el) => el.remove());
}

function syncJoinAlertSession() {
  const id = joinAlertsSignedIn() ? String(state.user.id) : null;
  if (joinAlerts.userId !== null && joinAlerts.userId !== id) clearJoinAlerts();
  if (id !== null) joinAlerts.userId = id;
}

function joinAlertEligible(t, code) {
  if (!t || t.id === null || t.id === undefined) return false;
  const id = String(t.id);
  if (state.user && id === String(state.user.id)) return false;
  if (joinAlerts.blocked.has(id) || t.blocked === true || t.is_blocked === true) return false;
  if (t.airport_code && String(t.airport_code).toUpperCase() !== code) return false;
  return true;
}

function rememberJoinTravelers(code, travelers, quiet) {
  let seen = joinAlerts.seen.get(code);
  const initial = !seen;
  if (!seen) {
    seen = new Set();
    joinAlerts.seen.set(code, seen);
  }
  const arrived = [];
  (travelers || []).forEach((t) => {
    if (!joinAlertEligible(t, code)) return;
    const id = String(t.id);
    if (seen.has(id)) return;
    seen.add(id);
    if (initial || quiet || !joinAlerts.enabled) return;
    const current = resolveAirport(state.airportQuery);
    if (!current || current.code !== code) return;
    // A planned traveler has not arrived yet; announce them when viewing planned or all travelers.
    if (t.mode === "upcoming" && state.matchFilter === "live" && !(state.liveLayover && state.liveLayover.mode === "upcoming")) return;
    arrived.push(t);
  });
  return arrived;
}

function joinAlertContext() {
  syncJoinAlertSession();
  return { generation: joinAlerts.generation, signedIn: joinAlertsSignedIn() };
}

function processJoinAlerts(code, data, context) {
  syncJoinAlertSession();
  if (!joinAlertsSignedIn() || context.generation !== joinAlerts.generation) return;
  const arrived = rememberJoinTravelers(code, data.travelers || [], !context.signedIn);
  if (!arrived.length) return;
  const names = arrived.map((t) => String(t.name || "A traveler"));
  const who = names.length === 1 ? names[0]
    : names.length === 2 ? names[0] + " and " + names[1]
    : names[0] + " and " + (names.length - 1) + " other travelers";
  const message = who + " just joined " + code + "!";

  let toast = document.getElementById("joinAlertToast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "joinAlertToast";
    toast.className = "join-alert-toast";
    toast.setAttribute("role", "status");
    toast.setAttribute("aria-live", "polite");
    document.body.appendChild(toast);
  }
  toast.textContent = "";
  const label = document.createElement("span");
  label.textContent = message;
  const close = document.createElement("button");
  close.type = "button";
  close.className = "join-alert-close";
  close.setAttribute("aria-label", "Dismiss arrival alert");
  close.textContent = "×";
  close.onclick = () => toast.classList.add("hidden");
  toast.append(label, close);
  toast.classList.remove("hidden");
  clearTimeout(joinAlerts.timer);
  joinAlerts.timer = setTimeout(() => toast.classList.add("hidden"), 7000);

  playJoinChime();
  try {
    if (document.hidden && window.Notification && window.Notification.permission === "granted") {
      const n = new window.Notification("MeetPort", {
        body: message, icon: "/favicon.png", tag: "meetport-join-" + code
      });
      joinAlerts.notifications.push(n);
      n.onclick = () => { try { window.focus(); n.close(); } catch {} };
      if (joinAlerts.notifications.length > 10) joinAlerts.notifications.shift();
    }
  } catch {
    // Some mobile browsers only support notifications from a service worker; in-page alerts still work.
  }
}

function unlockJoinAudio() {
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    if (!joinAlerts.audio || joinAlerts.audio.state === "closed") joinAlerts.audio = new AC();
    const ctx = joinAlerts.audio;
    if (ctx.state === "suspended") Promise.resolve(ctx.resume()).catch(() => {});
    const source = ctx.createBufferSource();
    source.buffer = ctx.createBuffer(1, 1, 22050);
    source.connect(ctx.destination);
    source.start(0);
  } catch {}
}

function playJoinChime() {
  try {
    const ctx = joinAlerts.audio;
    if (!ctx || ctx.state === "closed") return;
    const play = () => {
      if (!joinAlerts.enabled || joinAlerts.audio !== ctx) return;
      [523.25, 659.25].forEach((frequency, i) => {
        const start = ctx.currentTime + 0.02 + i * 0.16;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(frequency, start);
        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.exponentialRampToValueAtTime(0.08, start + 0.025);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.45);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(start);
        osc.stop(start + 0.48);
      });
    };
    if (ctx.state === "suspended") Promise.resolve(ctx.resume()).then(play).catch(() => {});
    else play();
  } catch {}
}

function toggleJoinAlerts() {
  syncJoinAlertSession();
  if (!joinAlertsSignedIn()) return;
  if (joinAlerts.enabled) {
    joinAlerts.enabled = false;
  } else {
    const airport = resolveAirport(state.airportQuery);
    if (airport && !airport.pending && Object.prototype.hasOwnProperty.call(state.liveByAirport, airport.code)) {
      rememberJoinTravelers(airport.code, state.liveByAirport[airport.code], true);
    }
    joinAlerts.enabled = true;
    unlockJoinAudio();
    try {
      if (window.Notification && window.Notification.permission === "default") {
        const permission = window.Notification.requestPermission();
        if (permission && typeof permission.catch === "function") permission.catch(() => {});
      }
    } catch {}
  }
  renderJoinAlerts();
}

function makeJoinAlertToggle(extraClass) {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "join-alert-toggle " + extraClass;
  btn.setAttribute("role", "switch");
  btn.innerHTML =
    '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/></svg>' +
    '<span>Notify me when someone joins</span><span class="join-alert-switch" aria-hidden="true"></span>';
  return btn;
}

function renderJoinAlerts() {
  syncJoinAlertSession();
  const head = document.getElementById("matchesHead");
  const grid = document.getElementById("matchesGrid");
  if (!head || !grid) return;
  const airport = resolveAirport(state.airportQuery);
  const visible = joinAlertsSignedIn() && state.activeTab === "matches" && !!airport && !airport.pending;
  const empty = grid.querySelector(".people-empty");
  let header = head.querySelector(".join-alert-header");

  if (!visible || empty) {
    if (header) header.remove();
  } else if (grid.querySelector(".match-card")) {
    if (!header) {
      header = makeJoinAlertToggle("join-alert-header");
      document.getElementById("matchesSub").insertAdjacentElement("afterend", header);
    }
  }
  if (visible && empty && !empty.querySelector(".join-alert-panel")) {
    const panel = document.createElement("div");
    panel.className = "join-alert-panel";
    panel.appendChild(makeJoinAlertToggle("join-alert-prominent"));
    const note = document.createElement("p");
    note.className = "join-alert-note";
    note.textContent = "No email or phone needed—alerts while this tab is open.";
    panel.appendChild(note);
    const aiButton = empty.querySelector(".people-concierge-btn");
    if (aiButton) empty.insertBefore(panel, aiButton);
    else empty.appendChild(panel);
  } else if (!visible && empty) {
    empty.querySelectorAll(".join-alert-panel").forEach((el) => el.remove());
  }
  document.querySelectorAll(".join-alert-toggle").forEach((btn) => {
    btn.setAttribute("aria-checked", String(joinAlerts.enabled));
    btn.title = joinAlerts.enabled ? "Arrival alerts are on" : "Turn on arrival alerts";
  });
}

document.addEventListener("click", (e) => {
  const btn = e.target && e.target.closest && e.target.closest(".join-alert-toggle");
  if (btn) toggleJoinAlerts();
});

function render() {
  renderAvailabilityToggle();
  applyLayout();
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

  const upcomingMode = state.mode === "upcoming";
  els.modeLiveBtn.classList.toggle("active", !upcomingMode);
  els.modeLiveBtn.setAttribute("aria-pressed", String(!upcomingMode));
  els.modeUpcomingBtn.classList.toggle("active", upcomingMode);
  els.modeUpcomingBtn.setAttribute("aria-pressed", String(upcomingMode));
  els.travelDateField.classList.toggle("hidden", !upcomingMode);
  els.modeHint.textContent = upcomingMode
    ? "Planning ahead — connect before you fly with travelers who will be at your airport on the same day."
    : "You're at the airport now — meet travelers who are here with you.";
  if (ready && upcomingMode && state.travelDate) {
    els.airportSummary.innerHTML += " · Travel date <strong>" + escapeHtml(formatTravelDate(state.travelDate)) + "</strong>";
  }

  updateShareButton(ready ? airport : null);

  renderAccount(ready ? airport : null);

  els.interestChips.innerHTML = "";
  const custom = state.interests.filter((i) => !ALL_INTERESTS.some((a) => a.toLowerCase() === String(i).toLowerCase()));
  const makeChip = (interest, active, isCustom) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "chip" + (active ? " active" : "") + (isCustom ? " chip-custom" : "");
    btn.textContent = interest;
    btn.setAttribute("aria-pressed", String(active));
    if (isCustom) btn.setAttribute("aria-label", "Remove custom interest " + interest);
    btn.onclick = () => {
      if (active) {
        state.interests = state.interests.filter((x) => String(x).toLowerCase() !== String(interest).toLowerCase());
      } else if (state.interests.length >= MAX_INTERESTS) {
        state.otherOpen = true;
        render();
        setOtherStatus("You can pick up to " + MAX_INTERESTS + " interests. Remove one to add another.", "error");
        return;
      } else {
        state.interests = [...state.interests, interest];
      }
      render();
    };
    els.interestChips.appendChild(btn);
  };
  // Compact interests: show the popular set by default; "+ More interests" reveals the rest in place.
  const popular = ALL_INTERESTS.slice(0, POPULAR_INTEREST_COUNT);
  const rest = ALL_INTERESTS.slice(POPULAR_INTEREST_COUNT);
  const expanded = !!state.interestsExpanded;
  popular.forEach((interest) => makeChip(interest, hasInterest(interest), false));
  // Keep any already-selected interest from the hidden set visible so nothing looks lost.
  rest.forEach((interest) => { if (expanded || hasInterest(interest)) makeChip(interest, hasInterest(interest), false); });
  custom.forEach((interest) => makeChip(interest, true, true));
  if (rest.length) {
    const moreBtn = document.createElement("button");
    moreBtn.type = "button";
    moreBtn.className = "chip chip-more" + (expanded ? " is-open" : "");
    moreBtn.textContent = expanded ? "− Fewer interests" : "+ More interests";
    moreBtn.setAttribute("aria-expanded", String(expanded));
    moreBtn.onclick = () => {
      state.interestsExpanded = !expanded;
      render();
    };
    els.interestChips.appendChild(moreBtn);
  }
  const otherBtn = document.createElement("button");
  otherBtn.type = "button";
  const otherOn = state.otherOpen || custom.length > 0;
  otherBtn.className = "chip chip-other" + (otherOn ? " active" : "");
  otherBtn.textContent = "+ Other";
  otherBtn.setAttribute("aria-pressed", String(state.otherOpen));
  otherBtn.setAttribute("aria-expanded", String(state.otherOpen));
  otherBtn.setAttribute("aria-controls", "otherInterestField");
  otherBtn.onclick = () => {
    state.otherOpen = !state.otherOpen;
    render();
    if (state.otherOpen) els.otherInterestInput.focus();
  };
  els.interestChips.appendChild(otherBtn);
  els.otherInterestField.classList.toggle("hidden", !state.otherOpen);

  // Step 3
  els.matchesEmpty.classList.toggle("hidden", !!ready);
  els.matchesGrid.classList.toggle("hidden", !ready);
  els.matchFilters.classList.toggle("hidden", !ready);
  els.matchFilters.querySelectorAll(".filter-pill").forEach((btn) => {
    const on = btn.dataset.filter === state.matchFilter;
    btn.classList.toggle("active", on);
    btn.setAttribute("aria-pressed", String(on));
  });

  if (!ready) {
    els.matchesHeading.textContent = "Travelers Near Your Gate";
    els.matchesSub.textContent = "Top 3 travelers matched by gate, layover window, and shared interests.";
    els.matchesGrid.innerHTML = "";
    renderHellos();
    applyLayout();
    return;
  }

  if (state.matchFilter === "upcoming") {
    els.matchesHeading.textContent = "Travelers Planning a Layover at " + airport.code;
  } else if (state.matchFilter === "all") {
    els.matchesHeading.textContent = "Travelers at " + airport.code + " — Live & Upcoming";
  } else {
    els.matchesHeading.textContent = "Travelers Near Your Gate at " + airport.code;
  }
  const matches = getCombinedMatches(airport);
  els.matchesGrid.innerHTML = "";
  if (!matches.length) {
    const code = escapeHtml(airport.code);
    const empty = document.createElement("div");
    empty.className = "empty-state people-empty";
    empty.innerHTML =
      "<p><strong>No travelers here yet at " + code + "</strong></p>" +
      "<p>You're early! Invite someone you're traveling with, or check back soon — new travelers appear here automatically.</p>" +
      '<button type="button" class="btn btn-primary people-concierge-btn">Ask MeetPort AI</button>';
    els.matchesGrid.appendChild(empty);
  }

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
          '<div class="match-name">' + escapeHtml(m.name) + statusBadge(m) + travelerBadgeHtml(m.plannedTrip) + "</div>" +
          '<div class="match-role">' + escapeHtml(m.role) + (m.org ? " · " + escapeHtml(m.org) : "") + "</div>" +
        "</div>" +
        '<div class="match-head-side">' +
          '<span class="match-mood' + (m.availability === "busy" ? " is-busy" : "") + '">' + (m.availability === "busy" ? "Busy" : "Available") + '</span>' +
        '</div>' +
      "</div>" +
      '<div class="match-meta">' +
        "<span>" + gateLabelHtml(m) +
          (m.flight ? " · " + escapeHtml(m.flight) : "") + (m.live ? "" : " · ~" + m.walk + " min walk") + "</span>" +
        "<span>" + (m.live && m.mode === "upcoming"
          ? "Planning to be at <strong>" + escapeHtml(airport.code) + "</strong> on <strong>" + escapeHtml(formatTravelDate(m.travelDate)) + "</strong>"
          : "<strong>" + m.overlap + " min</strong> layover overlap") + (m.live && m.plannedTrip ? " · Planned trip" : "") + "</span>" +
      "</div>" +
      '<div class="match-tags">' + tags + "</div>" +
      '<div class="match-actions">' +
        '<button type="button" class="btn ' + (sent && m.live ? "btn-secondary open-chat-btn" : sent ? "btn-done" : "btn-primary") + ' suggest-btn">' +
          (sent && m.live ? "Open chat" : sent ? "✓ Hello Sent" : "Say Hello &amp; Meet") +
        "</button>" +
        (sent ? '<div class="sent-note">' + (m.live ? "Hello sent to " : "Suggestion saved for ") + escapeHtml((m.name || "traveler").split(" ")[0]) + " · public post-security area only</div>" : "") +
        '<button type="button" class="link-btn ice-toggle" aria-expanded="' + open + '">' + (open ? "Hide Icebreaker" : "Show Icebreaker") + "</button>" +
        (open
          ? '<div class="icebreaker"><p>“' + escapeHtml(m.icebreakers[idx % m.icebreakers.length]) + "”</p>" +
            '<button type="button" class="btn btn-secondary swap-btn">Swap Icebreaker</button></div>'
          : "") +
        (m.userId ? '<div class="match-card-safety">' + safetyShieldHtml(m.userId, m.name) + "</div>" : "") +
      "</div>";

    card.querySelector(".suggest-btn").onclick = () => {
      if (m.live && sent) {
        state.openThread = String(m.userId);
        setTab("messages", true);
        render();
        return;
      }
      if (m.live) {
        if (!sent && !requireSafety(() => sendHello(m, airport))) return;
        if (!sent) sendHello(m, airport);
        return;
      }
      if (!sent && !requireSafety(() => { state.sentIds.add(m.id); render(); })) return;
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

  renderHellos();
  scheduleMatchesLoad(airport.code);
  updateMatchesSub(airport);
  applyLayout();
}

function statusBadge(m) {
  if (!m.live) return "";
  if (m.mode === "upcoming") {
    return '<span class="upcoming-badge">Upcoming · ' + escapeHtml(formatTravelDate(m.travelDate) || "Soon") + "</span>";
  }
  return '<span class="live-badge">Live Now</span>';
}

function updateMatchesSub(airport) {
  const list = state.liveByAirport[airport.code] || [];
  const liveN = list.filter((t) => t.mode !== "upcoming").length;
  const dateLabel = formatTravelDate(state.travelDate);
  if (state.matchFilter === "upcoming") {
    const sameN = list.filter((t) => t.mode === "upcoming" && t.travel_date === state.travelDate).length;
    const otherN = list.filter((t) => t.mode === "upcoming" && t.travel_date !== state.travelDate).length;
    if (sameN > 0) {
      els.matchesSub.textContent = sameN + (sameN === 1 ? " traveler is" : " travelers are") + " planning to be at " + airport.code + " on " + dateLabel +
        (otherN ? ", plus " + otherN + " on other upcoming dates." : ". Say hello ahead of time.");
    } else if (otherN > 0) {
      els.matchesSub.textContent = "No travelers yet for " + dateLabel + " at " + airport.code + ". Here are " + otherN + " planning other upcoming dates.";
    } else {
      els.matchesSub.textContent = "Be the first to plan ahead at " + airport.code + " for " + dateLabel + ".";
    }
  } else if (state.matchFilter === "all") {
    const upN = list.filter((t) => t.mode === "upcoming").length;
    els.matchesSub.textContent = liveN + " live now and " + upN + " upcoming at " + airport.code + ".";
  } else if (liveN === 0 && state.matchFilter !== "all") {
    els.matchesSub.textContent = "No one else is live at " + airport.code + " yet.";
  } else if (liveN > 0) {
    els.matchesSub.textContent = liveN + (liveN === 1 ? " live traveler is" : " live travelers are") + " at " + airport.code + " right now, matched with you by shared interests.";
  } else {
    els.matchesSub.textContent = "Top 3 travelers matched by gate, layover window, and shared interests.";
  }
}

els.airportInput.addEventListener("input", (e) => { state.airportQuery = e.target.value; render(); });
els.flightInput.addEventListener("input", (e) => { state.flight = e.target.value; render(); });
els.gateInput.addEventListener("input", (e) => { state.gate = e.target.value; render(); });
els.windowSelect.addEventListener("change", (e) => { state.window = e.target.value; render(); });
els.nameInput.addEventListener("input", (e) => {
  state.name = e.target.value;
  const signedInAs = document.getElementById("setupSignedInAs");
  if (signedInAs && state.user) {
    const displayName = String(state.name || state.user.name || "").trim();
    signedInAs.textContent = displayName ? "Signed in as " + displayName : "Signed in";
  }
});
els.headlineInput.addEventListener("input", (e) => { state.headline = e.target.value; });
function setOtherStatus(text, kind) {
  els.otherInterestStatus.textContent = text;
  els.otherInterestStatus.classList.toggle("error", kind === "error");
}

function addOtherInterest() {
  const value = els.otherInterestInput.value.replace(/\s+/g, " ").trim().slice(0, 40);
  if (!value) {
    setOtherStatus("Type an interest first, then tap Add.", "error");
    els.otherInterestInput.focus();
    return;
  }
  if (/^other$/i.test(value)) {
    setOtherStatus("Please type the interest itself.", "error");
    return;
  }
  const known = ALL_INTERESTS.find((a) => a.toLowerCase() === value.toLowerCase());
  const label = known || value;
  if (hasInterest(label)) {
    setOtherStatus('"' + label + '" is already selected.', "");
  } else if (state.interests.length >= MAX_INTERESTS) {
    setOtherStatus("You can pick up to " + MAX_INTERESTS + " interests. Remove one to add another.", "error");
    return;
  } else {
    state.interests = [...state.interests, label];
    setOtherStatus('Added "' + label + '". Add another, or tap it above to remove it.', "");
  }
  els.otherInterestInput.value = "";
  render();
  els.otherInterestInput.focus();
}


// ---------------------------------------------------------------------------
// Voice messages (WhatsApp-style audio notes) + voice typing (dictation).
// ---------------------------------------------------------------------------
const SpeechRecognitionCtor = window.SpeechRecognition || window.webkitSpeechRecognition || null;
const VOICE_MAX_SECONDS = 60;
const VOICE_MAX_BASE64 = 600 * 1024;
const ICON_KEYBOARD = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false"><path fill="currentColor" d="M3 6.5A1.5 1.5 0 0 1 4.5 5h15A1.5 1.5 0 0 1 21 6.5v8a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 14.5v-8zM5 7v7h14V7H5zm1.5 1.2h1.6v1.6H6.5V8.2zm3 0h1.6v1.6H9.5V8.2zm3 0h1.6v1.6h-1.6V8.2zm3 0h1.6v1.6h-1.6V8.2zM6.5 11h1.6v1.6H6.5V11zm3 0h5v1.6h-5V11zm6 0h1.6v1.6h-1.6V11z"/></svg>';
const ICON_MIC = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12 14a3 3 0 0 0 3-3V6a3 3 0 0 0-6 0v5a3 3 0 0 0 3 3zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.92V21h2v-3.08A7 7 0 0 0 19 11h-2z"/></svg>';
const ICON_WAVE = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false"><path fill="currentColor" d="M4 10h2v4H4v-4zm3.5-3h2v10h-2V7zM11 4h2v16h-2V4zm3.5 3h2v10h-2V7zM18 10h2v4h-2v-4z"/></svg>';

const voiceRec = { key: null, recorder: null, stream: null, chunks: [], startedAt: 0, timer: null, seconds: 0, stopping: false, pending: null };
const dictation = { key: null, rec: null, base: "", listening: false };

function threadRoot() { return els.threadView || els.conversations; }
function threadInputEl(key) {
  const sel = '[data-thread-input="' + CSS.escape(key) + '"]';
  return (els.threadView && els.threadView.querySelector(sel)) || (els.conversations && els.conversations.querySelector(sel)) || null;
}
function threadFormEl(key) {
  const sel = '[data-thread-form="' + CSS.escape(key) + '"]';
  return (els.threadView && els.threadView.querySelector(sel)) || (els.conversations && els.conversations.querySelector(sel)) || null;
}
function formatVoiceTime(sec) {
  sec = Math.max(0, Math.round(Number(sec) || 0));
  return Math.floor(sec / 60) + ":" + String(sec % 60).padStart(2, "0");
}
function canRecordVoice() {
  return !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
}
function pickRecorderMime() {
  const candidates = ["audio/mp4", "audio/webm;codecs=opus", "audio/webm", "audio/ogg;codecs=opus", "audio/ogg"];
  if (!window.MediaRecorder || typeof MediaRecorder.isTypeSupported !== "function") return "";
  for (const c of candidates) {
    try { if (MediaRecorder.isTypeSupported(c)) return c; } catch {}
  }
  return "";
}
function blobToBase64(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const s = String(reader.result || "");
      resolve(s.slice(s.indexOf(",") + 1));
    };
    reader.onerror = () => reject(new Error("Couldn't read the recording."));
    reader.readAsDataURL(blob);
  });
}
function setThreadStatus(key, text) {
  state.threadStatus[key] = text || "";
  const form = threadFormEl(key);
  const article = form && form.closest(".conversation");
  if (!article) { renderHellos(); return; }
  let p = article.querySelector(".chat-reply-status");
  if (!text) { if (p) p.remove(); return; }
  if (!p) {
    p = document.createElement("p");
    p.className = "fine-print chat-reply-status";
    p.setAttribute("role", "status");
    form.insertAdjacentElement("afterend", p);
  }
  p.textContent = text;
}

function stopStream(stream) {
  if (stream) stream.getTracks().forEach((t) => { try { t.stop(); } catch {} });
}

async function startVoiceRecording(key) {
  if (voiceRec.key) return;
  stopDictation();
  if (!canRecordVoice()) {
    setThreadStatus(key, "Voice messages aren't supported in this browser. You can still type a message.");
    return;
  }
  let stream;
  try {
    stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  } catch (e) {
    const denied = e && (e.name === "NotAllowedError" || e.name === "SecurityError" || e.name === "PermissionDeniedError");
    setThreadStatus(key, denied
      ? "Microphone access is off. Allow the microphone for MeetPort in your browser settings to send voice messages."
      : "No microphone is available right now. You can still type a message.");
    return;
  }
  const mime = pickRecorderMime();
  let recorder;
  try {
    recorder = mime ? new MediaRecorder(stream, { mimeType: mime }) : new MediaRecorder(stream);
  } catch {
    try { recorder = new MediaRecorder(stream); } catch {
      stopStream(stream);
      setThreadStatus(key, "Voice recording isn't available in this browser. You can still type a message.");
      return;
    }
  }
  Object.assign(voiceRec, { key, recorder, stream, chunks: [], startedAt: Date.now(), seconds: 0, stopping: false });
  recorder.addEventListener("dataavailable", (e) => { if (e.data && e.data.size) voiceRec.chunks.push(e.data); });
  recorder.addEventListener("stop", onRecordingStopped);
  try { recorder.start(250); } catch { recorder.start(); }
  state.threadStatus[key] = "";
  voiceRec.timer = setInterval(() => {
    voiceRec.seconds = Math.floor((Date.now() - voiceRec.startedAt) / 1000);
    const t = threadRoot().querySelector(".rec-timer");
    if (t) t.textContent = formatVoiceTime(Math.min(voiceRec.seconds, VOICE_MAX_SECONDS));
    if (voiceRec.seconds >= VOICE_MAX_SECONDS) finishVoiceRecording(false);
  }, 250);
  renderHellos();
}

// Stops the recorder. send=true queues the note for sending; otherwise it is discarded.
function finishVoiceRecording(send) {
  if (!voiceRec.recorder || voiceRec.stopping) return;
  voiceRec.stopping = true;
  voiceRec.sendAfterStop = !!send;
  voiceRec.seconds = Math.min(VOICE_MAX_SECONDS, Math.max(1, Math.round((Date.now() - voiceRec.startedAt) / 1000)));
  clearInterval(voiceRec.timer);
  voiceRec.timer = null;
  try {
    if (voiceRec.recorder.state !== "inactive") voiceRec.recorder.stop();
    else onRecordingStopped();
  } catch {
    onRecordingStopped();
  }
}

async function onRecordingStopped() {
  const key = voiceRec.key;
  const send = !!voiceRec.sendAfterStop;
  const chunks = voiceRec.chunks;
  const type = (voiceRec.recorder && voiceRec.recorder.mimeType) || (chunks[0] && chunks[0].type) || "audio/webm";
  const seconds = voiceRec.seconds;
  stopStream(voiceRec.stream);
  clearInterval(voiceRec.timer);
  Object.assign(voiceRec, { key: null, recorder: null, stream: null, chunks: [], timer: null, stopping: false, sendAfterStop: false });
  if (!send) {
    if (key) state.threadStatus[key] = "";
    renderHellos();
    return;
  }
  const blob = new Blob(chunks, { type });
  if (!blob.size) {
    state.threadStatus[key] = "That recording was empty. Please try again.";
    renderHellos();
    return;
  }
  let b64;
  try { b64 = await blobToBase64(blob); } catch (e) {
    state.threadStatus[key] = e.message;
    renderHellos();
    return;
  }
  if (b64.length > VOICE_MAX_BASE64) {
    state.threadStatus[key] = "That voice message is too large. Please record a shorter one.";
    renderHellos();
    return;
  }
  voiceRec.pending = { key, audioBase64: b64, audioMime: type, audioDurationSec: seconds };
  renderHellos();
  sendPendingVoice();
}

async function sendPendingVoice() {
  const note = voiceRec.pending;
  if (!note || !state.user) return;
  if (!requireSafety(() => sendPendingVoice())) return;
  const conv = buildConversations().find((c) => String(c.id) === String(note.key));
  if (!conv) { voiceRec.pending = null; return; }
  voiceRec.pending = null;
  state.threadStatus[note.key] = "Sending voice message…";
  renderHellos();
  try {
    await api("/api/hellos", {
      method: "POST",
      body: JSON.stringify({
        to_user_id: conv.id,
        airport_code: conv.airport,
        message: "Voice message",
        audioBase64: note.audioBase64,
        audioMime: note.audioMime,
        audioDurationSec: note.audioDurationSec,
      }),
    });
    state.threadStatus[note.key] = "";
    markReceivedSeen();
    await pollHellos(true);
  } catch (e) {
    state.threadStatus[note.key] = e.message || "Couldn't send your voice message. Please try again.";
  }
  renderHellos();
}

// ---- Dictation (voice typing) ----
function stopDictation() {
  if (dictation.rec) {
    try { dictation.rec.stop(); } catch {}
  }
}
function setDictationUi(key, on) {
  const btn = threadRoot().querySelector('[data-dictate="' + CSS.escape(key) + '"]');
  if (btn) {
    btn.classList.toggle("is-listening", on);
    btn.setAttribute("aria-pressed", String(on));
  }
  const input = threadInputEl(key);
  if (input) input.placeholder = on ? "Listening..." : "Say hello… (chat erases when conversation ends)";
  const hint = threadRoot().querySelector(".dictate-hint");
  if (hint) hint.classList.toggle("hidden", !on);
}
function startDictation(key) {
  if (!SpeechRecognitionCtor) return;
  if (dictation.listening && dictation.key === key) { stopDictation(); return; }
  stopDictation();
  const input = threadInputEl(key);
  const rec = new SpeechRecognitionCtor();
  rec.interimResults = true;
  rec.continuous = false;
  rec.lang = navigator.language || "en-US";
  dictation.key = key;
  dictation.rec = rec;
  dictation.base = ((input ? input.value : state.threadDrafts[key]) || "").trim();
  rec.onstart = () => { dictation.listening = true; setDictationUi(key, true); };
  rec.onresult = (e) => {
    let text = "";
    for (let i = 0; i < e.results.length; i++) text += e.results[i][0].transcript;
    text = text.trim();
    const value = (dictation.base ? dictation.base + " " : "") + text;
    state.threadDrafts[key] = value.slice(0, 500);
    const el = threadInputEl(key);
    if (el) {
      el.value = state.threadDrafts[key];
      try { el.setSelectionRange(el.value.length, el.value.length); } catch {}
    }
  };
  rec.onerror = (e) => {
    const err = e && e.error;
    if (err === "not-allowed" || err === "service-not-allowed") {
      setThreadStatus(key, "Microphone access is off. Allow the microphone to use voice typing.");
    } else if (err === "no-speech") {
      setThreadStatus(key, "Didn't catch that. Tap Voice type and try again.");
    } else if (err && err !== "aborted") {
      setThreadStatus(key, "Voice typing isn't available right now. You can still type.");
    }
  };
  rec.onend = () => {
    dictation.listening = false;
    dictation.rec = null;
    setDictationUi(key, false);
    const el = threadInputEl(key);
    if (el) el.focus({ preventScroll: true });
  };
  try {
    rec.start();
    dictation.listening = true;
    setDictationUi(key, true);
    state.threadStatus[key] = "";
  } catch {
    dictation.listening = false;
    dictation.rec = null;
  }
}

// ---- Compose bar markup ----
function composeBarHtml(key, first, draft) {
  const recording = voiceRec.key === key;
  const listening = dictation.listening && dictation.key === key;
  const normal =
    '<div class="chat-compose-normal' + (recording ? " hidden" : "") + '">' +
      (SpeechRecognitionCtor
        ? '<button type="button" class="chat-icon-btn chat-dictate' + (listening ? " is-listening" : "") + '" data-dictate="' + escapeHtml(key) + '" aria-label="Voice type" title="Voice type" aria-pressed="' + String(listening) + '">' + ICON_KEYBOARD + '<span class="chat-icon-caption">Dictate</span></button>'
        : "") +
      '<label class="sr-only" for="thread-' + escapeHtml(key) + '">Message ' + escapeHtml(first) + "</label>" +
      '<input type="text" id="thread-' + escapeHtml(key) + '" class="chat-reply-input" data-thread-input="' + escapeHtml(key) + '" maxlength="500" autocomplete="off" enterkeyhint="send" placeholder="' + (listening ? "Listening..." : "Say hello… (chat erases when conversation ends)") + '" value="' + escapeHtml(draft) + '" />' +
      (canRecordVoice()
        ? '<button type="button" class="chat-icon-btn chat-record" data-record="' + escapeHtml(key) + '" aria-label="Record voice message" title="Record voice message">' + ICON_MIC + '<span class="chat-icon-caption">Voice</span></button>'
        : "") +
      '<button type="submit" class="btn btn-primary chat-reply-send">Send</button>' +
    "</div>";
  const recBar =
    '<div class="chat-recording' + (recording ? "" : " hidden") + '" role="group" aria-label="Recording voice message">' +
      '<button type="button" class="chat-icon-btn rec-cancel" data-record-cancel="' + escapeHtml(key) + '" aria-label="Cancel recording">&times;</button>' +
      '<span class="rec-dot" aria-hidden="true"></span>' +
      '<span class="rec-timer" aria-live="off">' + formatVoiceTime(recording ? Math.min(voiceRec.seconds, VOICE_MAX_SECONDS) : 0) + "</span>" +
      '<span class="rec-label">Recording…</span>' +
      '<button type="button" class="btn btn-primary rec-send" data-record-send="' + escapeHtml(key) + '">Send voice</button>' +
    "</div>";
  return normal + recBar;
}

function voiceNoteHtml(m) {
  const dur = Number(m.audioDurationSec) || 0;
  return '<div class="voice-note">' +
    '<audio controls playsinline preload="metadata" data-audio-id="' + escapeHtml(m.id) + '" src="' + escapeHtml(m.audioUrl) + '" aria-label="Voice message' + (dur ? ", " + dur + " seconds" : "") + '"></audio>' +
    (dur ? '<span class="voice-dur">' + formatVoiceTime(dur) + "</span>" : "") +
  "</div>";
}

// Keep <audio> elements that are playing (or paused mid-way) alive across re-renders.
function captureAudioNodes(root) {
  const saved = [];
  if (!root) return saved;
  root.querySelectorAll("audio[data-audio-id]").forEach((a) => {
    if (!a.paused || a.currentTime > 0) saved.push(a);
  });
  return saved;
}
function restoreAudioNodes(root, saved) {
  if (!root || !saved.length) return;
  saved.forEach((old) => {
    const fresh = root.querySelector('audio[data-audio-id="' + CSS.escape(old.dataset.audioId) + '"]');
    if (fresh && fresh !== old) fresh.replaceWith(old);
  });
}

[els.conversations, els.threadView].filter(Boolean).forEach((root) => {
  root.addEventListener("click", (e) => {
    const dictate = e.target.closest("[data-dictate]");
    if (dictate) { startDictation(dictate.dataset.dictate); return; }
    const rec = e.target.closest("[data-record]");
    if (rec) { startVoiceRecording(rec.dataset.record); return; }
    if (e.target.closest("[data-record-cancel]")) { finishVoiceRecording(false); return; }
    if (e.target.closest("[data-record-send]")) { finishVoiceRecording(true); return; }
  });
});

// ---------------------------------------------------------------------------
// Individual floating message pop-ups: one card per sender.
// ---------------------------------------------------------------------------
const POPUP_MAX = 3;
const messagePops = new Map(); // senderId -> { senderId, name, airport, snippet, at, ids: [] }
const popupDismissedIds = new Set();
let popupSeeded = false;

function popupSnippet(h) {
  if (h.hasAudio) return "🎤 Voice message";
  return h.message || "Said hello";
}
function threadIsOpen(senderId) {
  return !!state.openThread && String(state.openThread) === String(senderId) && state.activeTab === "messages";
}
function queueMessagePops(list) {
  (list || []).forEach((h) => {
    const sid = String(h.from_user_id || "");
    if (!sid || popupDismissedIds.has(h.id)) return;
    if (threadIsOpen(sid)) return;
    const cur = messagePops.get(sid);
    if (cur) {
      if (!cur.ids.includes(h.id)) cur.ids.push(h.id);
      if (String(h.created_at || "") >= String(cur.at || "")) {
        cur.snippet = popupSnippet(h);
        cur.at = h.created_at;
        cur.airport = h.airport_code || cur.airport;
      }
      if (h.from_name) cur.name = h.from_name;
    } else {
      messagePops.set(sid, { senderId: sid, name: h.from_name || "A traveler", airport: h.airport_code || "", snippet: popupSnippet(h), at: h.created_at || "", ids: [h.id] });
    }
  });
}
function seedMessagePops() {
  if (popupSeeded || !state.user) return;
  popupSeeded = true;
  queueMessagePops(unseenReceived());
}
function clearPopsForSender(senderId) {
  const cur = messagePops.get(String(senderId));
  if (cur) cur.ids.forEach((id) => popupDismissedIds.add(id));
  messagePops.delete(String(senderId));
}
function renderMessagePops() {
  const host = els.messagePops;
  if (!host) return;
  if (!state.user) messagePops.clear();
  [...messagePops.keys()].forEach((sid) => { if (threadIsOpen(sid)) clearPopsForSender(sid); });
  const readingThread = !!state.openThread && state.activeTab === "messages";
  const cards = [...messagePops.values()].sort((a, b) => String(b.at).localeCompare(String(a.at))).slice(0, POPUP_MAX);
  const sig = (readingThread ? "thread|" : "") + cards.map((c) => c.senderId + ":" + c.ids.length + ":" + c.snippet).join("|");
  if (host.dataset.sig === sig) return;
  host.dataset.sig = sig;
  host.innerHTML = cards.map((c) => {
    const extra = c.ids.length > 1 ? '<span class="msg-pop-count">' + c.ids.length + " new</span>" : "";
    return '<div class="msg-pop" role="status">' +
      '<button type="button" class="msg-pop-open" data-pop-open="' + escapeHtml(c.senderId) + '">' +
        '<span class="conversation-avatar msg-pop-avatar" aria-hidden="true">' + escapeHtml(initials(c.name)) + "</span>" +
        '<span class="msg-pop-main">' +
          '<span class="msg-pop-top"><span class="msg-pop-name">' + escapeHtml(c.name) + "</span>" +
            (c.airport ? '<span class="msg-pop-airport">' + escapeHtml(c.airport) + "</span>" : "") + extra + "</span>" +
          '<span class="msg-pop-snippet">' + escapeHtml(c.snippet) + "</span>" +
          '<span class="msg-pop-erase-hint">Erases automatically when the conversation ends</span>' +
        "</span>" +
      "</button>" +
      '<button type="button" class="msg-pop-close" data-pop-close="' + escapeHtml(c.senderId) + '" aria-label="Dismiss message from ' + escapeHtml(c.name) + '">&times;</button>' +
    "</div>";
  }).join("");
  host.classList.toggle("hidden", cards.length === 0 || readingThread);
  document.body.classList.toggle("has-pops", cards.length > 0 && !readingThread);
}
if (els.messagePops) {
  els.messagePops.addEventListener("click", (e) => {
    const close = e.target.closest("[data-pop-close]");
    if (close) {
      clearPopsForSender(close.dataset.popClose);
      renderMessagePops();
      return;
    }
    const open = e.target.closest("[data-pop-open]");
    if (open) {
      const sid = open.dataset.popOpen;
      clearPopsForSender(sid);
      state.openThread = String(sid);
      setTab("messages", true);
      renderHellos();
      renderMessagePops();
      window.scrollTo({ top: 0 });
    }
  });
}

render();

// ---------------------------------------------------------------------------
// Live backend: https://api.meetportapp.com
// ---------------------------------------------------------------------------
const API_BASE = "https://api.meetportapp.com";
const TOKEN_KEY = "meetport_session";


const LAYOVER_WINDOW_MINUTES = { short: 90, medium: 180, long: 720 };
function layoverTimingPayload() {
  const payload = {};
  if (state.departureAt) payload.departure_at = state.departureAt;
  const mins = LAYOVER_WINDOW_MINUTES[state.window];
  if (mins) payload.layover_minutes = mins;
  return payload;
}
let autoLogoutNoticeShown = false;
function handleAutoLogout() {
  if (!state.token && !state.user) return;
  state.token = null;
  state.user = null;
  state.liveLayover = null;
  state.myLayovers = [];
  state.hellos = { sent: [], received: [] };
  state.threadDrafts = {};
  messagePops.clear();
  popupSeeded = false;
  state.threadStatus = {};
  clearJoinAlerts();
  stopHelloPolling();
  try { localStorage.removeItem(TOKEN_KEY); } catch {}
  try { sessionStorage.removeItem(TAB_KEY); } catch {}
  state.landed = false;
  document.body.classList.remove("show-how", "signed-in", "booting");
  matchesLoadedFor = {};
  if (!autoLogoutNoticeShown) {
    autoLogoutNoticeShown = true;
    showShareToast("Your layover ended — you've been signed out and your chats were erased. Safe travels!");
    setTimeout(() => { autoLogoutNoticeShown = false; }, 6500);
  }
  render();
}

async function api(path, options = {}) {
  const headers = { "Content-Type": "application/json", ...(options.headers || {}) };
  if (state.token) headers.Authorization = "Bearer " + state.token;
  const res = await fetch(API_BASE + path, { ...options, headers });
  let data = {};
  try { data = await res.json(); } catch { data = {}; }
  if (!res.ok) {
    if (res.status === 401 && state.token && !String(path).includes("/api/auth/signout")) {
      handleAutoLogout();
    }
    const err = new Error(data.error || "Something went wrong. Please try again.");
    err.status = res.status;
    throw err;
  }
  return data;
}

function setSigninStatus(text, isError) {
  els.signinStatus.textContent = text;
  els.signinStatus.classList.toggle("error", !!isError);
}

function renderAccount(airport) {
  const signedIn = !!state.user;
  if (els.signinActions) els.signinActions.classList.toggle("hidden", signedIn);
  els.signedInRow.classList.toggle("hidden", !signedIn);
  if (els.emailInput) els.emailInput.disabled = signedIn;
  if (signedIn) {
    if (state.user.plannedTrip) els.signedInBadge.textContent = "✓ Planned Trip · " + (state.user.name || "signed in");
    else if (isPassAccount(state.user)) els.signedInBadge.textContent = "✓ Signed in";
    else els.signedInBadge.textContent = "✓ Signed in" + (state.user.name ? " as " + state.user.name : "");
    if (els.emailInput) els.emailInput.value = state.user.email;
  }
  const signedInAs = document.getElementById("setupSignedInAs");
  if (signedInAs) {
    const displayName = String(state.name || (state.user && state.user.name) || "").trim();
    signedInAs.textContent = signedIn ? (displayName ? "Signed in as " + displayName : "Signed in") : "";
    signedInAs.classList.toggle("hidden", !signedIn);
  }
  if (els.emailSigninBtn) {
    els.emailSigninBtn.disabled = state.signingIn;
    els.emailSigninBtn.textContent = state.signingIn ? "Signing in…" : "Sign in with Email";
  }

  const upcomingMode = state.mode === "upcoming";
  els.goLiveBtn.disabled = !airport || (upcomingMode && !state.travelDate);
  if (upcomingMode) {
    els.goLiveBtn.textContent = airport ? "Schedule Layover at " + airport.code : "Schedule Layover";
  } else {
    els.goLiveBtn.textContent = airport ? "Save & Go Live at " + airport.code : "Save & Go Live";
  }
  const mine = state.myLayovers || [];
  const live = mine.find((l) => l.mode !== "upcoming") || null;
  const planned = mine.filter((l) => l.mode === "upcoming");
  els.goLiveStatus.classList.remove("live", "scheduled");
  if (!signedIn) {
    els.goLiveStatus.textContent = upcomingMode
      ? "Join with your name and airport to schedule your layover."
      : "Join with your name and airport to appear to travelers at your airport.";
  } else if (upcomingMode) {
    const same = airport && planned.find((l) => l.airport_code === airport.code && l.travel_date === state.travelDate);
    if (same) {
      els.goLiveStatus.textContent = "🗓 Scheduled at " + same.airport_code + " on " + formatTravelDate(same.travel_date) + (same.gate ? " · Gate " + same.gate : "");
      els.goLiveStatus.classList.add("scheduled");
    } else if (planned.length) {
      els.goLiveStatus.textContent = "Your upcoming layovers: " + planned.map((l) => l.airport_code + " · " + formatTravelDate(l.travel_date)).join(", ") + ".";
    } else {
      els.goLiveStatus.textContent = airport ? "Tap to let travelers planning " + airport.code + " on " + formatTravelDate(state.travelDate) + " see you." : "Choose your airport in Step 1 first.";
    }
  } else if (live && airport && live.airport_code === airport.code) {
    els.goLiveStatus.textContent = "● You're live at " + live.airport_code + (live.gate ? " · Gate " + live.gate : "");
    els.goLiveStatus.classList.add("live");
  } else if (live) {
    els.goLiveStatus.textContent = "You're currently live at " + live.airport_code + ". Save to update your airport.";
  } else {
    els.goLiveStatus.textContent = airport ? "Tap to let travelers at " + airport.code + " see you." : "Choose your airport in Step 1 first.";
  }
}

function liveToMatch(t, idx) {
  const interests = Array.isArray(t.interests) ? t.interests : [];
  const shared = interests.filter((i) => hasInterest(i));
  const windowMins = state.window === "short" ? 50 : state.window === "long" ? 120 : 80;
  const score = Math.min(98, 70 + shared.length * 9);
  const first = (t.name || "there").split(" ")[0];
  const mode = t.mode === "upcoming" ? "upcoming" : "live";
  return {
    id: "live-" + t.id,
    mode,
    travelDate: t.travel_date || "",
    userId: t.id,
    live: true,
    name: t.name || "Traveler",
    role: t.headline || "Traveler",
    org: "",
    interests,
    shared,
    displayGate: t.gateHidden ? "" : (t.gate || ""),
    gateRevealed: t.gateHidden === false || (t.gateHidden === undefined && !!t.gate && isMutuallyConnected(t.id)),
    flight: t.flight_number || "",
    walk: 0,
    overlap: Math.max(30, windowMins - idx * 5),
    score,
    plannedTrip: !!t.plannedTrip,
    availability: t.availability === "busy" ? "busy" : "available",
    windowType: t.window_type || "",
    icebreakers: [
      "Hi " + first + ", I see we're both at " + t.airport_code + " — up for a good conversation before our flights?",
      "Looks like we're connecting through the same airport. Would love to say hello in person near the gate.",
    ],
  };
}

function getCombinedMatches(airport) {
  let real = (state.liveByAirport[airport.code] || []).slice();
  if (state.matchFilter === "live") {
    real = real.filter((t) => t.mode !== "upcoming");
  } else if (state.matchFilter === "upcoming") {
    real = real.filter((t) => t.mode === "upcoming");
    // Travelers on the selected date first, then other upcoming dates.
    real.sort((a, b) => {
      const sa = a.travel_date === state.travelDate ? 0 : 1;
      const sb = b.travel_date === state.travelDate ? 0 : 1;
      return sa - sb || String(a.travel_date).localeCompare(String(b.travel_date));
    });
  }
  // Only real travelers are shown; no example profiles mixed in.
  return real.slice(0, 3).map(liveToMatch);
}

let matchesTimer = null;
let matchesLoadedFor = {};
function matchesKey(code) {
  return code + "|" + (state.travelDate || "");
}

function scheduleMatchesLoad(code) {
  const key = matchesKey(code);
  if (matchesLoadedFor[key] && Date.now() - matchesLoadedFor[key] < 30000) return;
  clearTimeout(matchesTimer);
  matchesTimer = setTimeout(() => loadMatches(code), 350);
}

let matchesRefreshInFlight = false;
async function loadMatches(code) {
  if (matchesRefreshInFlight) return;
  matchesRefreshInFlight = true;
  matchesLoadedFor[matchesKey(code)] = Date.now();
  const alertContext = joinAlertContext();
  try {
    let q = "/api/matches?airport=" + encodeURIComponent(code) + "&mode=all";
    if (state.travelDate) q += "&travel_date=" + encodeURIComponent(state.travelDate);
    const data = await api(q);
    state.liveByAirport[code] = data.travelers || [];
    state.liveTotal[code] = data.live_total || 0;
    try { processJoinAlerts(code, data, alertContext); } catch {}
    const airport = resolveAirport(state.airportQuery);
    if (airport && airport.code === code) render();
  } catch {
    // Keep the sample travelers if the live list can't be reached.
  } finally {
    matchesRefreshInFlight = false;
  }
}

const MATCHES_REFRESH_MS = 15000;
setInterval(() => {
  if (document.visibilityState !== "visible" && !joinAlerts.enabled) return;
  if (!state.token || !state.user) return;
  if (state.activeTab !== "matches" && !joinAlerts.enabled) return;
  const airport = resolveAirport(state.airportQuery);
  if (!airport) return;
  loadMatches(airport.code);
}, MATCHES_REFRESH_MS);

async function signInWithEmail() {
  if (!state.user && !requireAge()) {
    setSigninStatus("Please confirm you are at least 18 years old.", true);
    return;
  }
  const email = els.emailInput.value.trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    setSigninStatus("Please enter a valid email address.", true);
    els.emailInput.focus();
    return;
  }
  state.signingIn = true;
  setSigninStatus("Signing you in…", false);
  render();
  try {
    const data = await api("/api/auth/email", {
      method: "POST",
      body: JSON.stringify({
        email,
        ageConfirmed: true,
        name: state.name.trim() || undefined,
        headline: state.headline.trim() || undefined,
        interests: state.interests,
      }),
    });
    state.token = data.token;
    state.user = data.user;
    state.liveLayover = data.layover || null;
    state.myLayovers = data.layovers || (data.layover ? [data.layover] : []);
    state.availability = data.availability === "busy" || (data.layover && data.layover.availability === "busy") ? "busy" : "available";
    try { localStorage.setItem(TOKEN_KEY, data.token); } catch {}
    setSigninStatus(state.mode === "upcoming"
      ? "You're signed in. Tap Schedule Layover to connect ahead of time with travelers on your travel date."
      : "You're signed in. Tap Save & Go Live to appear to travelers at your airport.", false);
    matchesLoadedFor = {};
    state.landed = false;
    try { sessionStorage.removeItem(TAB_KEY); } catch {}
    await refreshMe();
  } catch (e) {
    setSigninStatus(e.message || "Couldn't sign in. Please try again.", true);
  } finally {
    state.signingIn = false;
    render();
  }
}

async function signOut() {
  try { await api("/api/auth/signout", { method: "POST" }); } catch {}
  state.token = null;
  state.user = null;
  state.liveLayover = null;
  state.myLayovers = [];
  state.hellos = { sent: [], received: [] };
  state.threadDrafts = {};
  messagePops.clear();
  popupSeeded = false;
  state.threadStatus = {};
  clearJoinAlerts();
  stopHelloPolling();
  try { localStorage.removeItem(TOKEN_KEY); } catch {}
  try { sessionStorage.removeItem(TAB_KEY); } catch {}
  state.landed = false;
  document.body.classList.remove("show-how");
  if (els.emailInput) els.emailInput.value = "";
  setSigninStatus("Signed out. Join with your name and airport.", false);
  matchesLoadedFor = {};
  render();
}

async function refreshMe() {
  if (!state.token) return;
  try {
    const data = await api("/api/me");
    state.user = data.user;
    state.liveLayover = data.layover || null;
    state.myLayovers = data.layovers || (data.layover ? [data.layover] : []);
    state.hellos = data.hellos || { sent: [], received: [] };
    if (state.user) {
      if (!state.name && state.user.name) { state.name = state.user.name; els.nameInput.value = state.user.name; }
      if (!state.headline && state.user.headline) { state.headline = state.user.headline; els.headlineInput.value = state.user.headline; }
      if (!state.interests.length && Array.isArray(state.user.interests)) state.interests = state.user.interests.slice();
    }
    (state.hellos.sent || []).forEach((h) => state.sentIds.add("live-" + h.to_user_id));
    if (state.user) {
      restoreLayoverIntoForm();
      chooseLandingTab();
    }
    if (state.token) startHelloPolling();
  } catch (e) {
    if (e.status === 401) {
      state.token = null;
      state.user = null;
      try { localStorage.removeItem(TOKEN_KEY); } catch {}
    }
  }
  document.body.classList.remove("booting");
  render();
}

async function goLive() {
  const airport = resolveAirport(state.airportQuery);
  if (!airport || airport.pending) return;
  if (!state.user) {
    setSigninStatus(state.mode === "upcoming" ? "Please join with your name and airport first." : "Please join with your name and airport first.", true);
    if (els.emailInput) { els.emailInput.focus(); els.emailInput.scrollIntoView({ behavior: "smooth", block: "center" }); }
    return;
  }
  els.goLiveBtn.disabled = true;
  els.goLiveStatus.textContent = "Saving…";
  try {
    // Keep the profile current before going live.
    await api("/api/auth/email", {
      method: "POST",
      body: JSON.stringify({
        email: state.user.email,
        name: state.name.trim() || undefined,
        headline: state.headline.trim() || undefined,
        interests: state.interests,
      }),
    }).then((d) => {
      // Re-signing creates a fresh session; keep the newest token.
      if (d.token) {
        state.token = d.token;
        try { localStorage.setItem(TOKEN_KEY, d.token); } catch {}
      }
      if (d.user) state.user = d.user;
    });
    const upcomingMode = state.mode === "upcoming";
    if (upcomingMode && !state.travelDate) {
      els.goLiveStatus.textContent = "Please choose your travel date in Step 1.";
      render();
      return;
    }
    const data = await api("/api/layovers", {
      method: "POST",
      body: JSON.stringify({
        airport_code: airport.code,
        flight_number: state.flight.trim() || undefined,
        gate: state.gate.trim() || undefined,
        window_type: state.window,
        mode: upcomingMode ? "upcoming" : "live",
        travel_date: upcomingMode ? state.travelDate : undefined,
        ...(upcomingMode ? {} : layoverTimingPayload()),
      }),
    });
    state.liveLayover = data.layover;
    state.myLayovers = data.layovers || (data.layover ? [data.layover] : []);
    state.matchFilter = upcomingMode ? "upcoming" : "live";
    matchesLoadedFor = {};
    await loadMatches(airport.code);
    if (state.user) {
      closeSetupModal();
      state.openThread = null;
      setTab("messages", true);
    }
  } catch (e) {
    els.goLiveStatus.textContent = e.message || "Couldn't save. Please try again.";
  }
  render();
}

async function sendHello(m, airport) {
  if (!state.user) {
    setSigninStatus("Please join with your name and airport to say hello.", true);
    if (els.emailInput) els.emailInput.scrollIntoView({ behavior: "smooth", block: "center" });
    return;
  }
  try {
    await api("/api/hellos", {
      method: "POST",
      body: JSON.stringify({
        to_user_id: m.userId,
        airport_code: airport.code,
        message: m.icebreakers[0],
      }),
    });
    state.sentIds.add(m.id);
    await refreshMe();
    state.openThread = String(m.userId);
    setTab("messages", true);
  } catch (e) {
    setSigninStatus(e.message || "Couldn't send your hello. Please try again.", true);
  }
  render();
}

// ---------------------------------------------------------------------------
// Incoming Hellos / Messages inbox: prominent, auto-refreshing, with inline replies.
// ---------------------------------------------------------------------------
const SEEN_KEY_PREFIX = "meetport_seen_hellos_";
const HELLO_POLL_MS = 2500;
let helloPollTimer = null;
let helloPollInFlight = false;
let lastHellosSignature = null;
let bannerDismissedIds = new Set();

function seenKey() {
  return SEEN_KEY_PREFIX + (state.user ? state.user.id : "anon");
}
function loadSeenHellos() {
  try { return new Set(JSON.parse(localStorage.getItem(seenKey()) || "[]")); } catch { return new Set(); }
}
function saveSeenHellos(set) {
  try { localStorage.setItem(seenKey(), JSON.stringify([...set].slice(-300))); } catch {}
}
function unseenReceived() {
  const seen = loadSeenHellos();
  return (state.hellos.received || []).filter((h) => !seen.has(h.id));
}
function markReceivedSeen() {
  const rec = state.hellos.received || [];
  if (!rec.length) return;
  const seen = loadSeenHellos();
  let changed = false;
  rec.forEach((h) => { if (!seen.has(h.id)) { seen.add(h.id); changed = true; } });
  if (changed) saveSeenHellos(seen);
}
function hellosSignature(h) {
  const ids = (list) => (list || []).map((x) => x.id + (x.hasAudio ? "a" : "")).join(",");
  return ids(h && h.received) + "|" + ids(h && h.sent);
}

function helloTime(h) {
  const when = h.created_at ? new Date(h.created_at) : null;
  return when && !isNaN(when) ? when.toLocaleString([], { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" }) : "";
}

function helloClock(h) {
  const when = h.created_at ? new Date(h.created_at) : null;
  if (!when || isNaN(when)) return "";
  const sameDay = when.toDateString() === new Date().toDateString();
  const time = when.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
  return sameDay ? time : when.toLocaleDateString([], { month: "short", day: "numeric" }) + ", " + time;
}

// Group every sent and received hello with the same traveler into one conversation.
function buildConversations() {
  const map = new Map();
  const touch = (id, name, headline) => {
    if (!map.has(id)) map.set(id, { id, name: name || "", headline: headline || "", airports: [], messages: [] });
    const c = map.get(id);
    if (!c.name && name) c.name = name;
    if (!c.headline && headline) c.headline = headline;
    return c;
  };
  (state.hellos.received || []).forEach((h) => {
    const c = touch(h.from_user_id, h.from_name, h.from_headline);
    c.messages.push({ id: h.id, mine: false, message: h.message, created_at: h.created_at, airport_code: h.airport_code, hasAudio: !!h.hasAudio, audioUrl: h.audioUrl || "", audioDurationSec: h.audioDurationSec || 0 });
    if (h.airport_code) c.airports.push(h.airport_code);
  });
  (state.hellos.sent || []).forEach((h) => {
    const c = touch(h.to_user_id, h.to_name, h.to_headline);
    c.messages.push({ id: h.id, mine: true, message: h.message, created_at: h.created_at, airport_code: h.airport_code, hasAudio: !!h.hasAudio, audioUrl: h.audioUrl || "", audioDurationSec: h.audioDurationSec || 0 });
    if (h.airport_code) c.airports.push(h.airport_code);
  });
  const list = [...map.values()];
  list.forEach((c) => {
    c.messages.sort((a, b) => String(a.created_at || "").localeCompare(String(b.created_at || "")) || String(a.id).localeCompare(String(b.id)));
    const last = c.messages[c.messages.length - 1];
    c.lastAt = last ? String(last.created_at || "") : "";
    c.airport = (last && last.airport_code) || c.airports[0] || "";
    if (!c.name) c.name = "a traveler";
  });
  // Most recently active conversation first.
  return list.sort((a, b) => b.lastAt.localeCompare(a.lastAt));
}

function chatBubble(m, unseenIds) {
  const fresh = !m.mine && (unseenIds.has(m.id) || state.freshHelloIds.has(m.id));
  const clock = helloClock(m);
  return '<div class="chat-row ' + (m.mine ? "chat-mine" : "chat-theirs") + '">' +
    '<div class="chat-bubble' + (fresh ? " chat-new" : "") + (m.hasAudio && m.audioUrl ? " chat-bubble-voice" : "") + '">' +
      (m.hasAudio && m.audioUrl
        ? voiceNoteHtml(m) + (m.message && m.message !== "Voice message" ? '<div class="voice-caption">' + escapeHtml(m.message) + "</div>" : "")
        : (m.message ? escapeHtml(m.message) : '<em>' + (m.mine ? "You said hello" : "Said hello") + "</em>")) +
    "</div>" +
    '<span class="chat-time">' + (m.mine ? "You" : "") + (m.mine && clock ? " · " : "") + escapeHtml(clock) + (fresh ? " · New" : "") + "</span>" +
  "</div>";
}

function conversationRow(c, unseenIds) {
  const key = String(c.id);
  const last = c.messages[c.messages.length - 1] || {};
  const unread = c.messages.filter((m) => !m.mine && (unseenIds.has(m.id) || state.freshHelloIds.has(m.id))).length;
  const preview = (last.mine ? "You: " : "") + (last.hasAudio ? "🎤 Voice message" : (last.message || (last.mine ? "You said hello" : "Said hello")));
  return '<button type="button" class="convo-row' + (unread ? " has-new" : "") + '" data-open-thread="' + escapeHtml(key) + '">' +
    '<span class="conversation-avatar" aria-hidden="true">' + escapeHtml(initials(c.name)) + "</span>" +
    '<span class="convo-row-main">' +
      '<span class="convo-row-top"><span class="convo-row-name">' + escapeHtml(c.name) + "</span>" +
        '<span class="convo-row-time">' + escapeHtml(helloClock(last)) + "</span></span>" +
      '<span class="convo-row-preview">' + escapeHtml(preview) + "</span>" +
    "</span>" +
    (unread ? '<span class="convo-unread" aria-label="' + unread + ' new">' + unread + "</span>" : '<span class="convo-chevron" aria-hidden="true">›</span>') +
  "</button>";
}

function conversationCard(c, unseenIds) {
  const key = String(c.id);
  const first = String(c.name).split(" ")[0];
  const hasNew = c.messages.some((m) => !m.mine && (unseenIds.has(m.id) || state.freshHelloIds.has(m.id)));
  const draft = state.threadDrafts[key] || "";
  const status = state.threadStatus[key] || "";
  return '<article class="conversation' + (hasNew ? " has-new" : "") + '" data-conversation="' + escapeHtml(key) + '">' +
    '<header class="conversation-head">' +
      '<button type="button" class="thread-back" data-close-thread aria-label="Back to messages">‹</button>' +
      '<div class="conversation-avatar" aria-hidden="true">' + escapeHtml(initials(c.name)) + "</div>" +
      "<div class=\"conversation-head-main\"><h4>" + escapeHtml(c.name) + (c.airport ? " · " + escapeHtml(c.airport) : "") +
        (isMutuallyConnected(key) ? (peerGate(key) ? ' <span class="conversation-gate">Gate ' + escapeHtml(peerGate(key)) + "</span>" : "") : ' <span class="conversation-gate gate-near-you">Near you</span>') +
        (hasNew ? ' <span class="hello-new-pill">New</span>' : "") + "</h4>" +
        (c.headline ? '<span class="muted">' + escapeHtml(c.headline) + "</span>" : "") + "</div>" +
      '<button type="button" class="chat-erase-btn" data-erase-thread="' + escapeHtml(key) + '" title="End this chat and permanently erase its messages and voice notes">End &amp; erase</button>' +
      '<div class="conversation-safety">' + safetyShieldHtml(key, c.name) + "</div>" +
    "</header>" +
    '<p class="chat-erase-hint">Your chat erases automatically right after your conversation ends.</p>' +
    '<div class="chat-thread" data-thread="' + escapeHtml(key) + '">' +
      c.messages.map((m) => chatBubble(m, unseenIds)).join("") +
    "</div>" +
    '<div class="meet-suggest"><button type="button" data-suggest-meetup="' + escapeHtml(key) + '">Suggest a meetup</button></div>' +
    '<form class="chat-reply" data-thread-form="' + escapeHtml(key) + '">' +
      composeBarHtml(key, first, draft) +
    "</form>" +
    '<p class="fine-print dictate-hint' + (dictation.listening && dictation.key === key ? "" : " hidden") + '" aria-live="polite"><span class="dictate-pulse" aria-hidden="true"></span>Listening... speak now, then tap Send.</p>' +
    (status ? '<p class="fine-print chat-reply-status" role="status">' + escapeHtml(status) + "</p>" : "") +
  "</article>";
}


let eraseConfirmKey = null;
let eraseConfirmTimer = null;

function showErasedNotice(text) {
  const note = document.getElementById("hellosLiveNote");
  if (note) note.textContent = text || "Your conversations with other travelers. New messages appear here automatically.";
}

async function eraseThread(key, btn) {
  if (!key || !state.token) return;
  if (eraseConfirmKey !== key) {
    eraseConfirmKey = key;
    if (btn) {
      btn.textContent = "Confirm erase";
      btn.classList.add("is-confirm");
    }
    clearTimeout(eraseConfirmTimer);
    eraseConfirmTimer = setTimeout(() => {
      eraseConfirmKey = null;
      renderHellos();
    }, 4000);
    return;
  }
  clearTimeout(eraseConfirmTimer);
  eraseConfirmKey = null;
  if (btn) { btn.disabled = true; btn.textContent = "Erasing…"; }
  try {
    await api("/api/hellos/erase", { method: "POST", body: JSON.stringify({ peer_user_id: key }) });
    state.hellos.sent = (state.hellos.sent || []).filter((h) => String(h.to_user_id) !== String(key));
    state.hellos.received = (state.hellos.received || []).filter((h) => String(h.from_user_id) !== String(key));
    delete state.threadDrafts[key];
    delete state.threadStatus[key];
    clearPopsForSender(key);
    if (String(state.openThread) === String(key)) state.openThread = null;
    showErasedNotice("Conversation erased");
    renderHellos();
    renderMessagePops();
  } catch (e) {
    state.threadStatus[key] = e.message || "Could not erase this conversation. Please try again.";
    renderHellos();
  }
}

function renderHelloBanner(unseen) {
  const visible = unseen.filter((h) => !bannerDismissedIds.has(h.id));
  if (!state.user || !visible.length) {
    els.helloBanner.classList.add("hidden");
    return;
  }
  const latest = visible[0];
  const who = latest.from_name || "A traveler";
  els.helloBannerBtn.textContent = visible.length === 1
    ? "✉ New message from " + who + (latest.airport_code ? " at " + latest.airport_code : "") + " — tap to read & reply"
    : "✉ " + visible.length + " new messages, latest from " + who + " — tap to read & reply";
  els.helloBanner.classList.remove("hidden");
}

function captureReplyFocus() {
  const a = document.activeElement;
  if (a && a.dataset && a.dataset.threadInput) {
    return { id: a.dataset.threadInput, start: a.selectionStart, end: a.selectionEnd };
  }
  return null;
}
function restoreReplyFocus(f) {
  if (!f || !els.conversations) return;
  const el = els.conversations.querySelector('[data-thread-input="' + CSS.escape(f.id) + '"]');
  if (el) {
    el.focus({ preventScroll: true });
    try { el.setSelectionRange(f.start, f.end); } catch {}
  }
}

function renderHellos() {
  const signedIn = !!state.user;
  const rec = state.hellos.received || [];
  const sent = state.hellos.sent || [];
  const hasAny = rec.length > 0 || sent.length > 0;
  const onMessagesTab = signedIn && state.activeTab === "messages";
  const show = signedIn && (hasAny || onMessagesTab);
  els.hellosPanel.classList.toggle("hidden", !show);
  if (els.messagesEmpty) els.messagesEmpty.classList.toggle("hidden", !(onMessagesTab && !hasAny));
  updateTabBadge();
  if (!signedIn) {
    els.helloBanner.classList.add("hidden");
    messagePops.clear();
    renderMessagePops();
    return;
  }
  const unseen = unseenReceived();
  const unseenIds = new Set(unseen.map((h) => h.id));
  renderHelloBanner(unseen);
  const conversations = hasAny ? buildConversations() : [];
  const open = state.openThread ? conversations.find((c) => String(c.id) === String(state.openThread)) : null;
  if (state.openThread && !open) state.openThread = null;
  els.hellosBadge.textContent = unseen.length ? unseen.length + " new" : String(conversations.length);
  els.hellosBadge.classList.toggle("hidden", conversations.length === 0);
  els.hellosBadge.classList.toggle("is-new", unseen.length > 0);
  els.hellosPanel.classList.toggle("has-new", unseen.length > 0 && !open);
  els.hellosPanel.classList.toggle("thread-open", !!open);
  document.body.classList.toggle("thread-open", !!open && onMessagesTab);
  if (!hasAny) {
    els.conversations.innerHTML = "";
    if (els.threadView) { els.threadView.innerHTML = ""; els.threadView.classList.add("hidden"); }
    els.conversations.classList.remove("hidden");
    lastHellosSignature = hellosSignature(state.hellos);
    return;
  }
  seedMessagePops();
  renderMessagePops();
  const focus = captureReplyFocus();
  const savedAudio = captureAudioNodes(els.threadView);
  const threadScroll = els.threadView && els.threadView.querySelector(".chat-thread");
  const prevScroll = threadScroll ? threadScroll.scrollTop : 0;
  const nearBottom = threadScroll ? (threadScroll.scrollHeight - threadScroll.scrollTop - threadScroll.clientHeight < 60) : true;
  if (open && els.threadView) {
    const html = conversationCard(open, unseenIds);
    const unchanged = els.threadView.dataset.renderSig === html && els.threadView.querySelector(".conversation");
    if (!unchanged) {
      els.threadView.innerHTML = html;
      els.threadView.dataset.renderSig = html;
      restoreAudioNodes(els.threadView, savedAudio);
    }
    els.threadView.classList.remove("hidden");
    els.conversations.classList.add("hidden");
    els.conversations.innerHTML = "";
    if (!unchanged) {
      els.threadView.querySelectorAll(".chat-thread").forEach((t) => { t.scrollTop = nearBottom ? t.scrollHeight : prevScroll; });
    }
    const a = focus && els.threadView.querySelector('[data-thread-input="' + CSS.escape(focus.id) + '"]');
    if (a) {
      a.focus({ preventScroll: true });
      try { a.setSelectionRange(focus.start, focus.end); } catch {}
    }
  } else {
    if (els.threadView) { els.threadView.innerHTML = ""; els.threadView.classList.add("hidden"); }
    els.conversations.classList.remove("hidden");
    els.conversations.innerHTML = '<div class="convo-list">' + conversations.map((c) => conversationRow(c, unseenIds)).join("") + "</div>";
  }
  lastHellosSignature = hellosSignature(state.hellos);
}

function scrollToInbox(markSeen) {
  if (state.user) setTab("messages", true);
  els.hellosPanel.scrollIntoView({ behavior: "smooth", block: "start" });
  if (markSeen) {
    markReceivedSeen();
    renderHellos();
  }
}

async function pollHellos(manual) {
  if (!state.token || helloPollInFlight) return;
  if (document.hidden && !manual) return;
  helloPollInFlight = true;
  if (manual && els.hellosRefreshBtn) els.hellosRefreshBtn.textContent = "Refreshing…";
  try {
    const data = await api("/api/me");
    const next = data.hellos || { sent: [], received: [] };
    const before = new Set((state.hellos.received || []).map((h) => h.id));
    const arrived = (next.received || []).filter((h) => !before.has(h.id));
    const changed = hellosSignature(next) !== hellosSignature(state.hellos);
    state.hellos = next;
    if (!state.user && data.user) state.user = data.user;
    arrived.forEach((h) => state.freshHelloIds.add(h.id));
    if (arrived.length) queueMessagePops(arrived);
    renderMessagePops();
    if (changed || manual) renderHellos();
    if (arrived.length && els.hellosLiveNote) {
      els.hellosLiveNote.textContent = "New hello from " + (arrived[0].from_name || "a traveler") + " just arrived.";
    }
  } catch (e) {
    if (e.status === 401) {
      state.token = null;
      state.user = null;
      try { localStorage.removeItem(TOKEN_KEY); } catch {}
      stopHelloPolling();
      render();
    }
  } finally {
    helloPollInFlight = false;
    if (els.hellosRefreshBtn) els.hellosRefreshBtn.textContent = "Refresh";
  }
}

function startHelloPolling() {
  if (helloPollTimer) return;
  helloPollTimer = setInterval(() => pollHellos(false), HELLO_POLL_MS);
}
function stopHelloPolling() {
  clearInterval(helloPollTimer);
  helloPollTimer = null;
}

async function sendThreadMessage(key) {
  if (!state.user) return;
  const conv = buildConversations().find((c) => String(c.id) === String(key));
  if (!conv) return;
  const input = threadInputEl(key);
  const text = ((input ? input.value : state.threadDrafts[key]) || "").trim();
  const first = String(conv.name).split(" ")[0];
  if (!text) {
    state.threadStatus[key] = "Type a message first.";
    renderHellos();
    return;
  }
  if (!requireSafety(() => sendThreadMessage(key))) return;
  state.threadStatus[key] = "Sending…";
  renderHellos();
  try {
    const res = await api("/api/hellos", {
      method: "POST",
      body: JSON.stringify({ to_user_id: conv.id, airport_code: conv.airport, message: text }),
    });
    if (res && res.duplicate) {
      state.threadStatus[key] = "You already sent this exact message. Try adding something new.";
    } else {
      state.threadDrafts[key] = "";
      state.threadStatus[key] = "";
      markReceivedSeen();
    }
    await pollHellos(true);
  } catch (e) {
    state.threadStatus[key] = e.message || "Couldn't send your message to " + first + ". Please try again.";
  }
  renderHellos();
}

[els.conversations, els.threadView].filter(Boolean).forEach((root) => {
  root.addEventListener("submit", (e) => {
    const form = e.target.closest("[data-thread-form]");
    if (!form) return;
    e.preventDefault();
    sendThreadMessage(form.dataset.threadForm);
  });
  root.addEventListener("input", (e) => {
    const key = e.target.dataset && e.target.dataset.threadInput;
    if (key) state.threadDrafts[key] = e.target.value;
  });
  root.addEventListener("click", (e) => {
    const row = e.target.closest("[data-open-thread]");
    if (row) {
      state.openThread = row.dataset.openThread;
      clearPopsForSender(state.openThread);
      renderHellos();
      window.scrollTo({ top: 0 });
      return;
    }
    const eraseBtn = e.target.closest("[data-erase-thread]");
    if (eraseBtn) {
      eraseThread(eraseBtn.dataset.eraseThread, eraseBtn);
      return;
    }
    if (e.target.closest("[data-close-thread]")) {
      state.openThread = null;
      renderHellos();
    }
  });
});
els.hellosRefreshBtn.addEventListener("click", () => pollHellos(true));
els.helloBannerBtn.addEventListener("click", () => scrollToInbox(true));
els.helloBannerClose.addEventListener("click", () => {
  unseenReceived().forEach((h) => bannerDismissedIds.add(h.id));
  els.helloBanner.classList.add("hidden");
});

// Mark received hellos as seen once the inbox has been on screen for a moment.
if ("IntersectionObserver" in window) {
  let seenTimer = null;
  const io = new IntersectionObserver((entries) => {
    const vis = entries.some((en) => en.isIntersecting && en.intersectionRatio >= 0.5);
    clearTimeout(seenTimer);
    if (vis && state.user && unseenReceived().length) {
      seenTimer = setTimeout(() => {
        markReceivedSeen();
        state.freshHelloIds.clear();
        renderHellos();
      }, 6000);
    }
  }, { threshold: [0.5] });
  io.observe(els.hellosPanel);
}

document.addEventListener("visibilitychange", () => {
  if (!document.hidden && state.token) pollHellos(false);
});
window.addEventListener("focus", () => { if (state.token) pollHellos(false); });

els.otherInterestAdd.addEventListener("click", addOtherInterest);
els.otherInterestInput.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); addOtherInterest(); } });


if (els.emailSigninBtn) els.emailSigninBtn.addEventListener("click", signInWithEmail);
if (els.emailInput) els.emailInput.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); signInWithEmail(); } });
els.signOutBtn.addEventListener("click", signOut);
els.goLiveBtn.addEventListener("click", goLive);

// If a live traveler updates flight or gate after going live, keep their listing current.
let layoverUpdateTimer = null;
function scheduleLayoverUpdate() {
  const airport = resolveAirport(state.airportQuery);
  if (!state.user || !airport || airport.pending) return;
  const upcomingMode = state.mode === "upcoming";
  const current = (state.myLayovers || []).find((l) => upcomingMode
    ? l.mode === "upcoming" && l.airport_code === airport.code && l.travel_date === state.travelDate
    : l.mode !== "upcoming" && l.airport_code === airport.code);
  if (!current) return;
  clearTimeout(layoverUpdateTimer);
  layoverUpdateTimer = setTimeout(async () => {
    try {
      const data = await api("/api/layovers", {
        method: "POST",
        body: JSON.stringify({
          airport_code: airport.code,
          flight_number: state.flight.trim() || undefined,
          gate: state.gate.trim() || undefined,
          window_type: state.window,
          mode: state.mode === "upcoming" ? "upcoming" : "live",
          travel_date: state.mode === "upcoming" ? state.travelDate : undefined,
          ...(state.mode === "upcoming" ? {} : layoverTimingPayload()),
          }),
      });
      state.liveLayover = data.layover;
      state.myLayovers = data.layovers || state.myLayovers;
      render();
    } catch {}
  }, 1200);
}
els.flightInput.addEventListener("change", scheduleLayoverUpdate);
els.gateInput.addEventListener("change", scheduleLayoverUpdate);
els.windowSelect.addEventListener("change", scheduleLayoverUpdate);

els.modeLiveBtn.addEventListener("click", () => setMode("live"));
els.modeUpcomingBtn.addEventListener("click", () => setMode("upcoming"));
els.travelDateInput.addEventListener("change", (e) => {
  const today = addDaysLocal(0);
  let v = e.target.value;
  if (!v || v < today) v = addDaysLocal(1);
  if (v > addDaysLocal(180)) v = addDaysLocal(180);
  state.travelDate = v;
  els.travelDateInput.value = v;
  matchesLoadedFor = {};
  render();
});
els.matchFilters.addEventListener("click", (e) => {
  const btn = e.target.closest(".filter-pill");
  if (!btn) return;
  state.matchFilter = btn.dataset.filter;
  render();
});


// ---- Share My Layover ----
const SHARE_BASE = "https://meetportapp.com/";

function shareTargetAirport(airport) {
  if (airport) return { code: airport.code, mode: state.mode, date: state.travelDate };
  const mine = state.myLayovers || [];
  const live = mine.find((l) => l.mode !== "upcoming");
  if (live) return { code: live.airport_code, mode: "live", date: "" };
  const planned = mine.find((l) => l.mode === "upcoming");
  if (planned) return { code: planned.airport_code, mode: "upcoming", date: planned.travel_date || "" };
  return null;
}

function updateShareButton(airport) {
  if (!els.shareLayoverBtn) return;
  const target = shareTargetAirport(airport);
  els.shareLayoverBtn.classList.toggle("hidden", !target);
  if (target) els.shareLayoverBtn.dataset.code = target.code;
}

function buildShareLink(target) {
  const params = new URLSearchParams();
  params.set("airport", target.code);
  if (target.mode === "upcoming") {
    params.set("mode", "upcoming");
    if (target.date && /^\d{4}-\d{2}-\d{2}$/.test(target.date)) params.set("date", target.date);
  } else {
    params.set("mode", "live");
  }
  return SHARE_BASE + "?" + params.toString();
}

function buildShareMessage(target) {
  if (target.mode === "upcoming" && target.date) {
    return "I'm connecting through " + target.code + " on " + formatTravelDate(target.date) +
      " — join me on MeetPort to see who else will be at the airport";
  }
  return "I'm connecting through " + target.code + " — join me on MeetPort to see who else is at the airport";
}

let shareToastTimer = null;
function showShareToast(text) {
  if (!els.shareToast) return;
  els.shareToast.textContent = text;
  els.shareToast.classList.remove("hidden");
  clearTimeout(shareToastTimer);
  shareToastTimer = setTimeout(() => els.shareToast.classList.add("hidden"), 2800);
}

async function copyText(text) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {}
  try {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    ta.remove();
    return ok;
  } catch {
    return false;
  }
}

function prefersNativeShare() {
  if (typeof navigator.share !== "function") return false;
  const coarse = window.matchMedia && window.matchMedia("(pointer: coarse)").matches;
  const mobileUa = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent || "");
  return coarse || mobileUa;
}

let shareResetTimer = null;
async function shareMyLayover() {
  const airport = resolveAirport(state.airportQuery);
  const target = shareTargetAirport(airport && !airport.pending ? airport : null);
  if (!target) return;
  const url = buildShareLink(target);
  const text = "MeetPort — Meet Remarkable Travelers During Airport Waits. " + buildShareMessage(target);

  if (prefersNativeShare()) {
    try {
      await navigator.share({ title: "MeetPort — Meet Remarkable Travelers During Airport Waits", text, url });
      return;
    } catch (e) {
      if (e && e.name === "AbortError") return; // traveler closed the share sheet
      // otherwise fall through to copying the link
    }
  }

  const ok = await copyText(text + " " + url);
  if (ok) {
    showShareToast("Link copied!");
    els.shareLayoverBtn.classList.add("copied");
    clearTimeout(shareResetTimer);
    shareResetTimer = setTimeout(() => els.shareLayoverBtn.classList.remove("copied"), 2000);
  } else {
    showShareToast("Copy this link: " + url);
  }
}

// Open a shared link: ?airport=IAD&mode=live or ?airport=IAD&mode=upcoming&date=YYYY-MM-DD
function applySharedLink() {
  let params;
  try { params = new URLSearchParams(window.location.search); } catch { return false; }
  const rawAirport = (params.get("airport") || "").trim().toUpperCase();
  if (!/^[A-Z]{3}$/.test(rawAirport)) return false;

  const rawMode = (params.get("mode") || "live").trim().toLowerCase();
  const mode = rawMode === "upcoming" || rawMode === "plan" ? "upcoming" : "live";
  state.mode = mode;
  state.matchFilter = mode;

  if (mode === "upcoming") {
    const rawDate = (params.get("date") || "").trim();
    const today = addDaysLocal(0);
    if (/^\d{4}-\d{2}-\d{2}$/.test(rawDate) && !isNaN(new Date(rawDate + "T12:00:00"))) {
      let v = rawDate;
      if (v < today) v = addDaysLocal(1);
      if (v > addDaysLocal(180)) v = addDaysLocal(180);
      state.travelDate = v;
    }
    setupTravelDate();
  }

  state.fromSharedLink = true;
  state.airportQuery = rawAirport;
  els.airportInput.value = rawAirport;
  matchesLoadedFor = {};
  render();

  const scroll = () => {
    const target = els.matchesSection || document.getElementById("step1Title");
    if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  // Wait for layout (and the demo video metadata) before scrolling.
  setTimeout(scroll, 350);
  return true;
}

if (els.shareLayoverBtn) els.shareLayoverBtn.addEventListener("click", shareMyLayover);

try { state.token = localStorage.getItem(TOKEN_KEY); } catch {}
applySharedLink();
if (state.token) refreshMe().then(() => { if (state.token) startHelloPolling(); });
else { document.body.classList.remove("booting"); render(); }


// ---------------------------------------------------------------------------
// Simplified signed-in workspace: Messages / Matches / My Layover tabs.
// ---------------------------------------------------------------------------
const TAB_KEY = "meetport_active_tab";

function isSignedInView() {
  return !!state.user || (!!state.token && document.body.classList.contains("booting"));
}

function hasConversations() {
  return ((state.hellos.received || []).length + (state.hellos.sent || []).length) > 0;
}

function hasLayover() {
  return (state.myLayovers || []).length > 0 || !!state.liveLayover;
}

// Bring the saved layover back into the form so Matches works right after sign-in or reload.
function restoreLayoverIntoForm() {
  if (!state.user || state.airportQuery.trim() || state.fromSharedLink) return;
  const mine = state.myLayovers || [];
  const l = state.liveLayover || mine.find((x) => x.mode !== "upcoming") || mine[0];
  if (!l || !l.airport_code) return;
  state.airportQuery = l.airport_code;
  els.airportInput.value = l.airport_code;
  if (l.flight_number && !state.flight) { state.flight = l.flight_number; els.flightInput.value = l.flight_number; }
  if (l.gate && !state.gate) { state.gate = l.gate; els.gateInput.value = l.gate; }
  if (l.window_type) { state.window = l.window_type; els.windowSelect.value = l.window_type; }
  if (l.mode === "upcoming") {
    state.mode = "upcoming";
    state.matchFilter = "upcoming";
    if (l.travel_date) { state.travelDate = l.travel_date; setupTravelDate(); }
  } else {
    state.mode = "live";
    state.matchFilter = "live";
  }
  matchesLoadedFor = {};
}

function chooseLandingTab() {
  if (state.landed || !state.user) return;
  state.landed = true;
  let saved = null;
  try { saved = sessionStorage.getItem(TAB_KEY); } catch {}
  if (state.fromSharedLink) state.activeTab = "matches";
  else if (saved === "matches") state.activeTab = "matches";
  else state.activeTab = "messages";
  if (!hasLayover() && !state.fromSharedLink) openSetupModal(false);
}

function setTab(tab, userAction) {
  if (tab !== "messages" && tab !== "matches") return;
  if (tab !== "messages") state.openThread = null;
  state.activeTab = tab;
  if (userAction) {
    state.tabChosen = true;
    state.landed = true;
    try { sessionStorage.setItem(TAB_KEY, tab); } catch {}
  }
  applyLayout();
  if (userAction) window.scrollTo({ top: 0, behavior: "smooth" });
  if (tab === "messages") {
    markReceivedSeen();
  }
}

function placeSignin() {
  const block = els.emailSignin;
  if (!block) return;
  const target = els.setupAccountSlot || els.profileSigninSlot;
  if (target && block.parentElement !== target) target.appendChild(block);
}

function applyLayout() {
  const signedIn = !!state.user;
  const body = document.body;
  const booting = body.classList.contains("booting") && !signedIn;
  if (signedIn || booting) body.classList.add("signed-in");
  else body.classList.remove("signed-in");
  if (signedIn) body.classList.remove("booting");
  ["messages", "matches"].forEach((t) => body.classList.toggle("tab-" + t, signedIn && state.activeTab === t));
  if (els.appTabs) {
    els.appTabs.querySelectorAll(".app-tab").forEach((btn) => {
      const on = btn.dataset.tab === state.activeTab;
      btn.setAttribute("aria-selected", String(on));
      btn.tabIndex = on ? 0 : -1;
    });
  }
  placeSignin();
}

function updateTabBadge() {
  const badge = els.tabMessagesBadge;
  if (!badge) return;
  const unseen = state.user ? unseenReceived().length : 0;
  const total = state.user ? buildConversations().length : 0;
  badge.textContent = unseen ? String(unseen) : String(total);
  badge.classList.toggle("hidden", !unseen && !total);
  badge.classList.toggle("is-new", unseen > 0);
  badge.setAttribute("aria-label", unseen ? unseen + " new" : total + " conversations");
}

if (els.appTabs) {
  els.appTabs.addEventListener("click", (e) => {
    const btn = e.target.closest(".app-tab");
    if (btn) setTab(btn.dataset.tab, true);
  });
  els.appTabs.addEventListener("keydown", (e) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    const tabs = ["messages", "matches"];
    const i = tabs.indexOf(state.activeTab);
    const next = tabs[(i + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length];
    setTab(next, true);
    const el = els.appTabs.querySelector('[data-tab="' + next + '"]');
    if (el) el.focus();
  });
}
document.addEventListener("click", (e) => {
  const go = e.target.closest("[data-goto-tab]");
  if (go) setTab(go.dataset.gotoTab, true);
});
if (els.howToggle) {
  els.howToggle.addEventListener("click", () => {
    const open = document.body.classList.toggle("show-how");
    els.howToggle.setAttribute("aria-expanded", String(open));
    els.howToggle.textContent = open ? "Hide how it works" : "How it works";
    if (open && els.howSection) els.howSection.scrollIntoView({ behavior: "smooth", block: "start" });
  });
}

// ---------------------------------------------------------------------------
// One-time Safety & Liability notice (modal).
// ---------------------------------------------------------------------------
const SAFETY_KEY = "meetport_safety_accepted_v1";
const AGREE_KEY = "meetport_safety_accepted_v2";
let safetyPendingAction = null;
let safetyReturnFocus = null;

function safetyAccepted() {
  try { return localStorage.getItem(AGREE_KEY) === "1" || localStorage.getItem(SAFETY_KEY) === "1"; } catch { return !!state.disclaimer; }
}
function joinAgreementAccepted() {
  try { return localStorage.getItem(AGREE_KEY) === "1"; } catch { return false; }
}
function saveJoinAgreement() {
  try {
    localStorage.setItem(AGREE_KEY, "1");
    localStorage.setItem(SAFETY_KEY, "1");
  } catch {}
  state.disclaimer = true;
}
state.disclaimer = safetyAccepted();

function openSafetyModal(pendingAction) {
  safetyPendingAction = typeof pendingAction === "function" ? pendingAction : null;
  safetyReturnFocus = document.activeElement;
  const accepted = safetyAccepted();
  // Reopened from the footer after accepting: just show the notice with a Close button.
  els.safetyAgreeBtn.classList.toggle("hidden", accepted && !safetyPendingAction);
  els.safetyCloseBtn.classList.toggle("hidden", !(accepted && !safetyPendingAction));
  els.safetyCancelBtn.classList.toggle("hidden", accepted && !safetyPendingAction);
  els.safetyModal.classList.remove("hidden");
  document.body.classList.add("modal-open");
  const focusTarget = accepted && !safetyPendingAction ? els.safetyCloseBtn : els.safetyAgreeBtn;
  setTimeout(() => focusTarget.focus(), 30);
}

function closeSafetyModal() {
  els.safetyModal.classList.add("hidden");
  document.body.classList.remove("modal-open");
  safetyPendingAction = null;
  if (safetyReturnFocus && typeof safetyReturnFocus.focus === "function") {
    try { safetyReturnFocus.focus({ preventScroll: true }); } catch {}
  }
  safetyReturnFocus = null;
}

// Returns true if the traveler has already accepted; otherwise shows the notice once
// and runs the pending action automatically after they agree.
function requireSafety(pendingAction) {
  if (safetyAccepted()) { state.disclaimer = true; return true; }
  openSafetyModal(pendingAction);
  return false;
}

function agreeSafety() {
  try { localStorage.setItem(SAFETY_KEY, "1"); } catch {}
  state.disclaimer = true;
  const pending = safetyPendingAction;
  closeSafetyModal();
  render();
  if (pending) pending();
}

if (els.safetyAgreeBtn) {
  els.safetyAgreeBtn.addEventListener("click", agreeSafety);
  els.safetyCloseBtn.addEventListener("click", closeSafetyModal);
  els.safetyCancelBtn.addEventListener("click", closeSafetyModal);
  if (els.safetyNoticeLink) els.safetyNoticeLink.addEventListener("click", () => openSafetyModal(null));
  els.safetyModal.addEventListener("click", (e) => { if (e.target === els.safetyModal) closeSafetyModal(); });
  document.addEventListener("keydown", (e) => {
    if (els.safetyModal.classList.contains("hidden")) return;
    if (e.key === "Escape") { e.preventDefault(); closeSafetyModal(); return; }
    if (e.key === "Tab") {
      const focusables = [...els.safetyModal.querySelectorAll("button")].filter((b) => !b.classList.contains("hidden"));
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
}

// ---------------------------------------------------------------------------
// Setup pop-up: layover + profile details, opened on first sign-in or via Edit.
// ---------------------------------------------------------------------------
let setupReturnFocus = null;
let setupAutoOpened = false;

function openSetupModal(userAction) {
  if (!state.user || !els.setupModal) return;
  if (!userAction && setupAutoOpened) return;
  setupAutoOpened = true;
  setupReturnFocus = document.activeElement;
  state.setupOpen = true;
  placeSignin();
  if (els.flightDetails && state.flight) els.flightDetails.open = true;
  els.setupModal.classList.remove("hidden");
  document.body.classList.add("modal-open");
  setTimeout(() => { try { els.setupModal.querySelector(".setup-modal").focus({ preventScroll: true }); } catch {} }, 30);
}

function closeSetupModal() {
  if (!els.setupModal) return;
  state.setupOpen = false;
  els.setupModal.classList.add("hidden");
  if (els.safetyModal.classList.contains("hidden")) document.body.classList.remove("modal-open");
  if (setupReturnFocus && typeof setupReturnFocus.focus === "function") {
    try { setupReturnFocus.focus({ preventScroll: true }); } catch {}
  }
  setupReturnFocus = null;
}

function updateLiveBar() {
  if (!els.livePillText) return;
  const airport = resolveAirport(state.airportQuery);
  const mine = state.myLayovers || [];
  const current = (airport && mine.find((l) => l.airport_code === airport.code)) || state.liveLayover || mine[0] || null;
  let text = "Set your layover";
  if (airport && !airport.pending) {
    const gate = state.gate.trim() || (current && current.airport_code === airport.code && current.gate) || "";
    const upcoming = current && current.airport_code === airport.code && current.mode === "upcoming";
    text = airport.code + (gate ? " · Gate " + gate : "") + (upcoming ? " · Planned" : "");
  } else if (current) {
    text = current.airport_code + (current.gate ? " · Gate " + current.gate : "");
  }
  els.livePillText.textContent = text;
}

if (els.setupModal) {
  els.editSetupBtn.addEventListener("click", () => openSetupModal(true));
  els.livePill.addEventListener("click", () => openSetupModal(true));
  if (els.matchesSetupBtn) els.matchesSetupBtn.addEventListener("click", () => openSetupModal(true));
  els.setupCloseBtn.addEventListener("click", closeSetupModal);
  els.setupModal.addEventListener("click", (e) => { if (e.target === els.setupModal) closeSetupModal(); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && state.setupOpen && els.safetyModal.classList.contains("hidden")) closeSetupModal();
  });
}

// Keep join-alert controls in sync with traveler rendering and preserve keyboard focus.
const _renderBeforeJoinAlerts = render;
render = function () {
  const active = document.activeElement;
  const hadFocus = !!(active && active.classList && active.classList.contains("join-alert-toggle"));
  const result = _renderBeforeJoinAlerts();
  renderJoinAlerts();
  if (hadFocus) {
    const next = Array.from(document.querySelectorAll(".join-alert-toggle")).find((btn) => btn.getClientRects().length);
    if (next && document.activeElement !== next) next.focus({ preventScroll: true });
  }
  return result;
};

const _applyLayoutBeforeJoinAlerts = applyLayout;
applyLayout = function () {
  _applyLayoutBeforeJoinAlerts();
  renderJoinAlerts();
};

// Keep the top-bar pill current whenever the page re-renders.
const _applyLayoutBeforeLiveBar = applyLayout;
applyLayout = function () {
  _applyLayoutBeforeLiveBar();
  updateLiveBar();
  if (!state.user && state.setupOpen) closeSetupModal();
};


// ---------------------------------------------------------------------------
// Join with name + airport, including an upcoming trip
// ---------------------------------------------------------------------------
const DEVICE_KEY = "meetport_device_key";



function preferredJoinName() {
  const el = document.getElementById("joinName");
  return el ? el.value.trim().slice(0, 80) : "";
}

function requireAge() {
  return true;
}

function getDeviceKey() {
  try {
    let k = localStorage.getItem(DEVICE_KEY);
    if (!k) {
      const bytes = new Uint8Array(16);
      crypto.getRandomValues(bytes);
      k = Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
      localStorage.setItem(DEVICE_KEY, k);
    }
    return k;
  } catch {
    return "anon-" + Math.random().toString(16).slice(2) + Date.now().toString(16);
  }
}

function isPassAccount(user) {
  return !!(user && (user.passAccount || /^(bp|plan)\+[a-z0-9]+@pass\.meetportapp\.com$/i.test(user.email || "")));
}

function travelerBadgeHtml(planned) {
  if (planned) return ' <span class="bp-badge planned">Planned Trip</span>';
  return "";
}


function applySignedInSession(data) {
  state.token = data.token;
  state.user = data.user;
  state.liveLayover = data.layover || null;
  state.myLayovers = data.layovers || (data.layover ? [data.layover] : []);
  try { localStorage.setItem(TOKEN_KEY, data.token); } catch {}
  if (state.user && state.user.name) {
    state.name = state.user.name;
    if (els.nameInput) els.nameInput.value = state.user.name;
  }
  matchesLoadedFor = {};
  state.landed = false;
}

async function joinPlannedTrip(e) {
  if (e) e.preventDefault();
  const name = preferredJoinName();
  const airportRaw = ($("planAirport").value || "").trim();
  const status = $("planStatus");
  const airport = resolveAirport(airportRaw);
  if (!name) { status.textContent = "Please enter your name."; const n = $("joinName"); if (n) n.focus(); return; }
  if (!airport || airport.pending || !/^[A-Z]{3}$/.test(airport.code)) { status.textContent = "Please enter a 3-letter airport code, like IAD."; return; }
  const upcoming = joinMode === "upcoming";
  const dateEl = $("joinTravelDateInput");
  if (upcoming && !(dateEl && dateEl.value)) {
    status.textContent = "Please choose your travel date so we can match you with travelers on the same day.";
    if (dateEl) { try { dateEl.focus(); } catch {} }
    return;
  }
  if (!requireAge()) { status.textContent = ""; return; }
  status.textContent = "Joining…";
  try {
    const travelDate = upcoming && dateEl && dateEl.value ? dateEl.value : undefined;
    const data = await api("/api/auth/quick-plan", {
      method: "POST",
      body: JSON.stringify({
        name,
        airport: airport.code,
        ageConfirmed: true,
        gate: undefined,
        deviceKey: getDeviceKey(),
        mode: upcoming ? "upcoming" : "now",
        travelDate,
      }),
    });
    applySignedInSession(data);
    state.airportQuery = airport.code;
    if (els.airportInput) els.airportInput.value = airport.code;
    state.mode = upcoming ? "upcoming" : "live";
    state.matchFilter = upcoming ? "upcoming" : "live";
    if (upcoming && travelDate) state.travelDate = travelDate;
    await refreshMe();
    state.activeTab = "matches";
    try { sessionStorage.setItem(TAB_KEY, "matches"); } catch {}
    render();
  } catch (err) {
    status.textContent = err.message || "Couldn't join right now. Please try again.";
  }
}

function meetupPrompt(c) {
  const airport = c.airport || (resolveAirport(state.airportQuery) || {}).code || "the airport";
  const date = state.travelDate || (state.liveLayover && state.liveLayover.travel_date) || "";
  const when = date ? " on " + (typeof formatTravelDate === "function" ? formatTravelDate(date) : date) : "";
  return "Want to meet ahead of time? I'll be at " + airport + when + ". Could we pick a time and a café or gate area?";
}

function bindMeetupSuggest() {
  const threadRoot = els.threadView;
  if (threadRoot) {
    threadRoot.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-suggest-meetup]");
      if (!btn) return;
      const key = btn.dataset.suggestMeetup;
      const conv = buildConversations().find((c) => String(c.id) === String(key));
      if (!conv) return;
      const text = meetupPrompt(conv);
      state.threadDrafts[key] = text;
      const input = threadInputEl(key);
      if (input) {
        input.value = text;
        input.focus();
      } else {
        renderHellos();
      }
    });
  }
}

bindMeetupSuggest();


async function bottomJoin() {
  const form = document.getElementById("planTripForm");
  const airportEl = document.getElementById("planAirport");
  const name = preferredJoinName();
  if (!name) {
    if (form) form.classList.remove("hidden");
    const status = document.getElementById("bottomJoinStatus");
    if (status) status.textContent = "Please enter your name.";
    const n = document.getElementById("joinName");
    if (n) n.focus();
    return;
  }
  const airportRaw = airportEl ? airportEl.value.trim() : "";
  if (!airportRaw) {
    if (form) form.classList.remove("hidden");
    const status = document.getElementById("bottomJoinStatus");
    if (status) status.textContent = "Please enter your airport.";
    if (airportEl) airportEl.focus();
    return;
  }
  const status = document.getElementById("bottomJoinStatus");
  if (status) status.textContent = "";
  const upcomingDateEl = document.getElementById("joinTravelDateInput");
  if (joinMode === "upcoming" && !(upcomingDateEl && upcomingDateEl.value)) {
    const msg = "Please choose your travel date so we can match you with travelers on the same day.";
    const planStatus = document.getElementById("planStatus");
    if (status) status.textContent = msg; else if (planStatus) planStatus.textContent = msg;
    if (upcomingDateEl) { try { upcomingDateEl.focus(); } catch {} }
    return;
  }
  await withJoinAgreement(() => joinPlannedTrip());
}

function openHowModal() {
  const m = document.getElementById("howModal");
  if (!m) return;
  m.classList.remove("hidden");
}
function closeHowModal() {
  const m = document.getElementById("howModal");
  const v = document.getElementById("howVideo");
  if (v) { try { v.pause(); } catch {} }
  if (m) m.classList.add("hidden");
}
const bottomBtn = document.getElementById("bottomJoinBtn");
if (bottomBtn) bottomBtn.addEventListener("click", () => bottomJoin());
const howBtn = document.getElementById("howItWorksBtn");
if (howBtn) howBtn.addEventListener("click", openHowModal);
const howClose = document.getElementById("howCloseBtn");
if (howClose) howClose.addEventListener("click", closeHowModal);
const howModal = document.getElementById("howModal");
if (howModal) howModal.addEventListener("click", (e) => { if (e.target === howModal) closeHowModal(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeHowModal(); });

// One-click agreement before joining: 18+, host airport laws, safety, liability.
let pendingJoinAction = null;
function openAgreeModal(action) {
  pendingJoinAction = action;
  const m = document.getElementById("agreeModal");
  if (!m) return;
  m.classList.remove("hidden");
  document.body.classList.add("modal-open");
  const btn = document.getElementById("agreeJoinBtn");
  if (btn) setTimeout(() => btn.focus(), 30);
}
function closeAgreeModal() {
  pendingJoinAction = null;
  const m = document.getElementById("agreeModal");
  if (m) m.classList.add("hidden");
  document.body.classList.remove("modal-open");
}
function withJoinAgreement(action) {
  if (joinAgreementAccepted()) {
    saveJoinAgreement();
    return action();
  }
  openAgreeModal(action);
}
(function bindAgreeModal() {
  const agree = document.getElementById("agreeJoinBtn");
  if (agree) agree.addEventListener("click", () => {
    const action = pendingJoinAction;
    saveJoinAgreement();
    closeAgreeModal();
    if (action) action();
  });
  ["agreeCloseBtn", "agreeCancelBtn"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("click", closeAgreeModal);
  });
  const modal = document.getElementById("agreeModal");
  if (modal) modal.addEventListener("click", (e) => { if (e.target === modal) closeAgreeModal(); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal && !modal.classList.contains("hidden")) closeAgreeModal();
  });
})();

// At the airport / Upcoming trip toggle on the join card.
let joinMode = "now";
function setJoinMode(mode) {
  joinMode = mode === "upcoming" ? "upcoming" : "now";
  const upcoming = joinMode === "upcoming";
  const nowBtn = document.getElementById("joinModeNowBtn");
  const upBtn = document.getElementById("joinModeUpcomingBtn");
  if (nowBtn) nowBtn.setAttribute("aria-selected", String(!upcoming));
  if (upBtn) upBtn.setAttribute("aria-selected", String(upcoming));
  const dateField = document.getElementById("joinTravelDateField");
  if (dateField) dateField.classList.toggle("hidden", !upcoming);
  const note = document.getElementById("upcomingNote");
  if (note) note.classList.toggle("hidden", !upcoming);
}
(function bindJoinMode() {
  const nowBtn = document.getElementById("joinModeNowBtn");
  const upBtn = document.getElementById("joinModeUpcomingBtn");
  if (nowBtn) nowBtn.addEventListener("click", () => setJoinMode("now"));
  if (upBtn) upBtn.addEventListener("click", () => setJoinMode("upcoming"));
  const dateEl = document.getElementById("joinTravelDateInput");
  if (dateEl) {
    dateEl.addEventListener("change", () => {
      const s = document.getElementById("planStatus");
      if (s && /travel date/.test(s.textContent)) s.textContent = "";
    });
    dateEl.required = true;
    const today = new Date();
    const iso = today.getFullYear() + "-" + String(today.getMonth() + 1).padStart(2, "0") + "-" + String(today.getDate()).padStart(2, "0");
    dateEl.min = iso;
  }
})();

if (els.availabilityToggle) {
  els.availabilityToggle.addEventListener("click", (e) => {
    dismissAvailabilityHint();
    const btn = e.target.closest(".availability-option");
    if (btn) {
      setAvailability(btn.dataset.availability);
      return;
    }
    // Clicks on the track padding still switch status, so the wider control has no dead area.
    const rect = els.availabilityToggle.getBoundingClientRect();
    const next = e.clientX < rect.left + rect.width / 2 ? "available" : "busy";
    setAvailability(next);
  });
}

const SAFETY_SHIELD_SVG = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l7 3v5c0 5-3.2 8.4-7 10-3.8-1.6-7-5-7-10V6l7-3z"/></svg>';
function safetyShieldHtml(userId, name) {
  if (!userId) return "";
  const safeName = escapeHtml(name || "this traveler");
  const attrs = ' data-safety-user="' + escapeHtml(userId) + '" data-safety-name="' + safeName + '"';
  return '<span class="safety-quick-actions">' +
    '<button type="button" class="safety-quick-btn"' + attrs + ' data-safety-action="report" aria-label="Report ' + safeName + '" title="Report ' + safeName + '">Report</button>' +
    '<button type="button" class="safety-quick-btn is-block"' + attrs + ' data-safety-action="block" aria-label="Block ' + safeName + '" title="Block ' + safeName + '">Block</button>' +
    "</span>";
}

// Gate privacy: another traveler's exact gate is shown only after both travelers have said Hello.
function gateLabelHtml(m) {
  if (m.live && !m.gateRevealed) return '<span class="gate-near-you" title="Exact gate is shared once you both say Hello">Near you</span>';
  return m.displayGate ? "Gate <strong>" + escapeHtml(m.displayGate) + "</strong>" : "Gate not shared";
}
function isMutuallyConnected(peerId) {
  const id = String(peerId);
  const sent = (state.hellos.sent || []).some((h) => String(h.to_user_id) === id);
  const received = (state.hellos.received || []).some((h) => String(h.from_user_id) === id);
  return sent && received;
}
function peerGate(peerId) {
  const id = String(peerId);
  for (const h of (state.hellos.sent || [])) if (String(h.to_user_id) === id && h.to_gate) return h.to_gate;
  for (const h of (state.hellos.received || [])) if (String(h.from_user_id) === id && h.from_gate) return h.from_gate;
  for (const code of Object.keys(state.liveByAirport || {})) {
    const t = (state.liveByAirport[code] || []).find((x) => String(x.id) === id);
    if (t && t.gate && !t.gateHidden) return t.gate;
  }
  return "";
}

// ==========================================================================
// MeetPort Concierge (free tier: browser speech + /api/concierge on Workers AI)
// ==========================================================================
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


// ==========================================================================
// Safety shield: Report & Block
// ==========================================================================
(function initSafetyShield() {
  const modal = document.getElementById("safetyShieldModal");
  const body = document.getElementById("safetyShieldBody");
  const title = document.getElementById("safetyShieldTitle");
  const closeBtn = document.getElementById("safetyShieldClose");
  if (!modal || !body) return;
  let target = null; // { id, name }
  let fromBoard = false;
  let lastFocus = null;

  const REASONS = ["Harassment or unsafe behavior", "Solicitation or spam", "Fake profile or underage", "Other"];

  function firstName() {
    return String((target && target.name) || "traveler").trim().split(/\s+/)[0] || "traveler";
  }

  function open(id, name, board) {
    if (!id) return;
    fromBoard = !!board;
    target = { id: String(id), name: name || "Traveler" };
    lastFocus = document.activeElement;
    renderMenu();
    modal.classList.remove("hidden");
    document.body.classList.add("modal-open");
    const dialog = modal.querySelector(".modal");
    if (dialog) setTimeout(() => dialog.focus(), 30);
  }

  function close() {
    modal.classList.add("hidden");
    const anyOther = [...document.querySelectorAll(".modal-backdrop")].some((m) => m !== modal && !m.classList.contains("hidden"));
    if (!anyOther) document.body.classList.remove("modal-open");
    target = null;
    if (lastFocus && lastFocus.focus) { try { lastFocus.focus(); } catch {} }
  }

  function renderMenu() {
    const n = escapeHtml(firstName());
    title.textContent = "Safety options";
    body.innerHTML =
      '<p class="shield-lead">Choose what you would like to do about ' + escapeHtml(target.name) + '.</p>' +
      '<div class="shield-actions">' +
        '<button type="button" class="shield-action shield-danger" data-shield="block"><strong>Block ' + n + '</strong><span>Hide them from your match board, erase your conversation, and stop future messages.</span></button>' +
        '<button type="button" class="shield-action" data-shield="report"><strong>Report ' + n + '</strong><span>Tell MeetPort about harassment, spam, or a fake profile.</span></button>' +
      '</div>' +
      '<p class="shield-status" role="status"></p>' +
      '<div class="modal-actions"><button type="button" class="link-btn" data-shield="' + (fromBoard ? "board" : "close") + '">' + (fromBoard ? "Back" : "Cancel") + '</button></div>';
  }

  function renderBlockConfirm() {
    const n = escapeHtml(firstName());
    title.textContent = "Block " + firstName() + "?";
    body.innerHTML =
      '<p class="shield-lead">' + escapeHtml(target.name) + ' will be hidden from your match board, your conversation will be erased, and they will not be able to message you.</p>' +
      '<div class="shield-actions">' +
        '<button type="button" class="shield-action shield-danger" data-shield="block"><strong>Block ' + n + '</strong><span>No email or phone number is needed.</span></button>' +
      '</div>' +
      '<p class="shield-status" role="status"></p>' +
      '<div class="modal-actions"><button type="button" class="link-btn" data-shield="close">Cancel</button></div>';
  }

  function renderReasons() {
    const n = escapeHtml(firstName());
    title.textContent = "Report " + firstName();
    body.innerHTML =
      '<p class="shield-lead">Why are you reporting ' + n + '?</p>' +
      '<div class="shield-reasons">' +
        REASONS.map((r) => '<button type="button" class="shield-reason" data-shield-reason="' + escapeHtml(r) + '">' + escapeHtml(r) + '</button>').join("") +
      '</div>' +
      '<p class="shield-status" role="status"></p>' +
      '<div class="modal-actions"><button type="button" class="link-btn shield-back" data-shield="menu">Back</button></div>';
  }

  function setShieldStatus(text) {
    const s = body.querySelector(".shield-status");
    if (s) s.textContent = text || "";
  }

  function refreshAfterBlock() {
    try {
      const airport = resolveAirport(state.airportQuery);
      if (airport && airport.code) {
        matchesLoadedFor = {};
        loadMatches(airport.code);
      }
    } catch {}
    try { pollHellos(true); } catch {}
  }

  async function doBlock() {
    if (!target) return;
    if (!state.token) { setShieldStatus("Please join MeetPort first to block a traveler."); return; }
    const id = target.id;
    const n = firstName();
    setShieldStatus("Blocking…");
    try {
      await api("/api/block", { method: "POST", body: JSON.stringify({ target_user_id: id }) });
    } catch (err) {
      setShieldStatus((err && err.message) || "Could not block this traveler. Please try again.");
      return;
    }
    joinAlerts.blocked.add(String(id));
    if (state.openThread && String(state.openThread) === String(id)) state.openThread = null;
    // Remove locally right away so the board updates before the refresh returns.
    try {
      Object.keys(state.liveByAirport || {}).forEach((code) => {
        state.liveByAirport[code] = (state.liveByAirport[code] || []).filter((t) => String(t.id) !== String(id));
      });
    } catch {}
    close();
    refreshAfterBlock();
    try { render(); } catch {}
    try { showErasedNotice("You blocked " + n + ". They are hidden from your match board and your conversation was erased."); } catch {}
    try { showShareToast("Blocked " + n + ". They are hidden and your conversation was erased."); } catch {}
  }

  async function doReport(reason) {
    if (!target) return;
    if (!state.token) { setShieldStatus("Please join MeetPort first to report a traveler."); return; }
    const n = firstName();
    setShieldStatus("Sending report…");
    try {
      await api("/api/report", { method: "POST", body: JSON.stringify({ target_user_id: target.id, reason }) });
    } catch (err) {
      setShieldStatus((err && err.message) || "Could not send the report. Please try again.");
      return;
    }
    try { showShareToast("Report sent. Thank you for helping keep MeetPort safe."); } catch {}
    title.textContent = "Report sent";
    body.innerHTML =
      '<p class="shield-done">Thank you. Your report about ' + escapeHtml(n) + ' was sent to MeetPort.</p>' +
      '<div class="shield-actions">' +
        '<button type="button" class="shield-action shield-danger" data-shield="block"><strong>Also block ' + escapeHtml(n) + '</strong><span>Hide them from your match board and erase your conversation.</span></button>' +
      '</div>' +
      '<p class="shield-status" role="status"></p>' +
      '<div class="modal-actions"><button type="button" class="btn btn-secondary" data-shield="close">Done</button></div>';
  }

  modal.addEventListener("click", (e) => {
    if (e.target === modal) { close(); return; }
    const reasonBtn = e.target.closest("[data-shield-reason]");
    if (reasonBtn) { doReport(reasonBtn.getAttribute("data-shield-reason")); return; }
    const act = e.target.closest("[data-shield]");
    if (!act) return;
    const what = act.getAttribute("data-shield");
    if (what === "close") close();
    else if (what === "menu") renderMenu();
    else if (what === "report") renderReasons();
    else if (what === "block") doBlock();
    else if (what === "board") renderBoardSheet();
    else if (what === "notice") {
      close();
      try { openSafetyModal(null); } catch {}
    }
  });

  function boardTravelers() {
    try {
      if (!state.token || !state.user) return [];
      const airport = resolveAirport(state.airportQuery);
      if (!airport) return [];
      const seen = new Set();
      return getCombinedMatches(airport).filter((m) => {
        if (!m.live || !m.userId || seen.has(String(m.userId))) return false;
        seen.add(String(m.userId));
        return true;
      });
    } catch { return []; }
  }

  // ---- Airport Safety & Emergency (real-world help) ----
  // Airport authority / police / information numbers below were checked against official
  // airport, airport-authority, or government directory pages on 2026-12-27.
  const AIRPORT_HELP = {
    JFK: { label: "Port Authority Police / JFK", number: "+1 (718) 244-4335", tel: "+17182444335" },
    EWR: { label: "Port Authority Police / Newark Liberty", number: "+1 (973) 961-6666", tel: "+19739616666" },
    LGA: { label: "Port Authority Police / LaGuardia", number: "+1 (718) 533-3911", tel: "+17185333911" },
    IAD: { label: "MWAA Police / Dulles", number: "(703) 572-2400", tel: "+17035722400" },
    DCA: { label: "MWAA Police / Reagan National", number: "(703) 417-2400", tel: "+17034172400" },
    BWI: { label: "BWI Airport Police", number: "410-859-7040", tel: "+14108597040" },
    ATL: { label: "Atlanta Police Airport Precinct", number: "(404) 382-1900", tel: "+14043821900" },
    ORD: { label: "O'Hare Airport Emergency", number: "(773) 894-9111", tel: "+17738949111" },
    LAX: { label: "LAX Airport Police Dispatch", number: "(424) 646-7911", tel: "+14246467911" },
    SFO: { label: "SFO Police (non-emergency)", number: "650-821-7111", tel: "+16508217111" },
    DFW: { label: "DFW Airport Police", number: "972-973-3210", tel: "+19729733210" },
    MIA: { label: "Miami-Dade Airport Police / MIA", number: "(305) 876-7373", tel: "+13058767373" },
    LHR: { label: "Heathrow Contact Centre", number: "0344 335 1801", tel: "+443443351801" },
    CDG: { label: "Police (Police aux fronti\u00e8res) / Roissy CDG", number: "01 48 62 31 22", tel: "+33148623122" },
    FRA: { label: "Federal Police (Bundespolizei) / Frankfurt Airport", number: "069 6800-0", tel: "+496968000" },
    AMS: { label: "Schiphol Contact Center (24/7)", number: "+31 20 794 0800", tel: "+31207940800" },
    IST: { label: "Istanbul Airport Call Center (24/7)", number: "444 1 442", tel: "4441442" },
    DXB: { label: "Dubai Airports Emergency Line / DXB", number: "+971 4 504 5000", tel: "+97145045000" },
    DOH: { label: "Hamad International Airport Police", number: "+974 4010 9666", tel: "+97440109666" },
    SIN: { label: "Singapore Police \u00b7 Airport Police Division", number: "6546 0000", tel: "+6565460000" },
    YYZ: { label: "Peel Regional Police / Toronto Pearson", number: "(905) 453-3311", tel: "+19054533311" },
    SKD: { label: "Samarkand Airport Police Office", number: "+998 (66) 229 11 99", tel: "+998662291199" },
    TAS: { label: "Uzbekistan Airports 24/7 Call Center", number: "+998 55 501 45 55", tel: "+998555014555" },
  };

  // Local emergency numbers by country/region, keyed by airport code.
  const EMERGENCY_911 = ["US", "CA", "MX"];
  const AIRPORT_COUNTRY = {
    IAD: "US", JFK: "US", EWR: "US", LGA: "US", DCA: "US", BWI: "US", LAX: "US", ORD: "US", ATL: "US", SFO: "US", MIA: "US", DFW: "US",
    YYZ: "CA", MEX: "MX",
    LHR: "GB",
    CDG: "FR", FRA: "DE", MUC: "DE", AMS: "NL", MAD: "ES", BCN: "ES", FCO: "IT", ZRH: "CH", VIE: "AT", CPH: "DK", ARN: "SE",
    IST: "TR", TAS: "UZ", SKD: "UZ", ALA: "KZ",
    DXB: "AE", AUH: "AE", DOH: "QA", SIN: "SG", HKG: "HK",
    DEL: "IN", BOM: "IN", ICN: "KR",
    HND: "JP", NRT: "JP",
    SYD: "AU", MEL: "AU", AKL: "NZ",
  };
  const EMERGENCY_BY_COUNTRY = {
    US: "911", CA: "911", MX: "911",
    GB: "999", AE: "999", QA: "999", SG: "999", HK: "999",
    FR: "112", DE: "112", NL: "112", ES: "112", IT: "112", CH: "112", AT: "112", DK: "112", SE: "112",
    TR: "112", UZ: "112", KZ: "112", IN: "112", KR: "112",
    JP: "110",
    AU: "000",
    NZ: "111",
  };

  function safetyAirportCode() {
    const candidates = [];
    try { if (state.airport && typeof state.airport === "string") candidates.push(state.airport); } catch {}
    try { if (state.layover && state.layover.airport_code) candidates.push(state.layover.airport_code); } catch {}
    try { if (state.airportQuery) candidates.push(state.airportQuery); } catch {}
    try { if (els.airportInput && els.airportInput.value) candidates.push(els.airportInput.value); } catch {}
    try { if (state.liveLayover && state.liveLayover.airport_code) candidates.push(state.liveLayover.airport_code); } catch {}
    for (const raw of candidates) {
      try {
        const a = resolveAirport(String(raw));
        if (a && a.code) return String(a.code).toUpperCase();
      } catch {}
      const m = String(raw).trim().toUpperCase().match(/^([A-Z]{3})\b/);
      if (m) return m[1];
    }
    return "";
  }

  const AH_PHONE_SVG = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/></svg>';

  function airportHelpHtml() {
    const code = safetyAirportCode();
    const help = code ? AIRPORT_HELP[code] : null;
    const country = code ? AIRPORT_COUNTRY[code] : "";
    const emergency = country ? EMERGENCY_BY_COUNTRY[country] : "";
    let html = '<section class="airport-help" aria-labelledby="airportHelpTitle">' +
      '<h3 class="airport-help-title" id="airportHelpTitle">' + SAFETY_SHIELD_SVG + 'Airport Safety &amp; Emergency' + (code ? ' \u00b7 ' + escapeHtml(code) : '') + '</h3>';
    if (!code) {
      html += '<p class="airport-help-where">Set your airport to see local emergency and airport help numbers. In an emergency, call your local emergency number or alert the nearest airport security officer.</p>';
    } else {
      html += '<div class="airport-help-actions">';
      if (emergency) {
        html += '<a class="airport-help-btn ah-emergency" href="tel:' + emergency + '">' +
          '<span class="ah-icon">' + AH_PHONE_SVG + '</span>' +
          '<span class="ah-text"><span class="ah-label">Local Emergency</span><span class="ah-number">' + emergency + '</span></span></a>';
      }
      if (help) {
        html += '<a class="airport-help-btn ah-airport" href="tel:' + help.tel + '">' +
          '<span class="ah-icon">' + AH_PHONE_SVG + '</span>' +
          '<span class="ah-text"><span class="ah-label">' + escapeHtml(help.label) + '</span><span class="ah-number">' + escapeHtml(help.number) + '</span></span></a>';
      }
      html += '</div>';
      if (!emergency) {
        html += '<p class="airport-help-where">In an emergency, call your local emergency number or alert the nearest airport security officer.</p>';
      }
      if (!help) {
        html += '<a class="airport-help-lookup" href="https://www.google.com/search?q=' + encodeURIComponent(code + " airport security police phone number") + '" target="_blank" rel="noopener noreferrer">Look up ' + escapeHtml(code) + ' Airport Authority</a>' +
          '<p class="airport-help-note">You can also alert the nearest uniformed airport staff or security officer.</p>';
      }
    }
    html += '<p class="airport-help-disclaimer">MeetPort does not dispatch emergency services. In an urgent situation, call local emergency services or alert the nearest airport security officer directly.</p>' +
      '</section>';
    return html;
  }

  const SHIELD_LINKS =
    '<div class="shield-links">' +
      '<button type="button" class="link-btn" data-shield="notice">Safety &amp; Liability Notice</button>' +
      '<a href="mailto:support@meetportapp.com">Email support</a>' +
    '</div>';

  function renderBoardSheet() {
    fromBoard = true;
    target = null;
    title.textContent = "Safety";
    const signedIn = !!(state.token && state.user);
    const people = boardTravelers();
    let html = airportHelpHtml();
    if (signedIn && people.length) {
      html += '<p class="shield-section-title">Report or Block a traveler</p>' +
        '<p class="shield-lead">Choose a traveler to report or block.</p>' +
        '<div class="shield-people">' +
        people.map((m) =>
          '<button type="button" class="shield-person" data-shield-person="' + escapeHtml(m.userId) + '" data-shield-person-name="' + escapeHtml(m.name || "Traveler") + '">' +
            '<span class="avatar" aria-hidden="true">' + escapeHtml(initials(m.name || "T")) + '</span>' +
            '<span class="shield-person-name">' + escapeHtml(m.name || "Traveler") + '</span>' +
            '<span class="shield-person-go" aria-hidden="true">&#8250;</span>' +
          '</button>').join("") +
        '</div>' +
        '<p class="shield-guidance">You can also use the shield on any traveler card or chat.</p>';
    } else {
      html += '<p class="shield-guidance">MeetPort is for adults 18 and over. Meet only in public areas past security, keep an eye on your boarding time, and never share payment or personal details.</p>' +
        '<p class="shield-guidance">' + (signedIn
          ? "When travelers appear on your board, you can report or block anyone from here or from the shield on their card."
          : "Once you join MeetPort, one-tap local emergency and airport security numbers — along with Report and Block tools — are right there on the next screen. If you ever feel unsafe, contact airport security or local emergency services.") + '</p>';
    }
    html += SHIELD_LINKS +
      '<p class="shield-status" role="status"></p>' +
      '<div class="modal-actions"><button type="button" class="link-btn" data-shield="close">Close</button></div>';
    body.innerHTML = html;
  }

  function openBoardSheet() {
    lastFocus = document.activeElement;
    renderBoardSheet();
    modal.classList.remove("hidden");
    document.body.classList.add("modal-open");
    const dialog = modal.querySelector(".modal");
    if (dialog) setTimeout(() => dialog.focus(), 30);
  }

  const footerShield = document.getElementById("footerSafetyShield");
  if (footerShield) footerShield.addEventListener("click", openBoardSheet);

  modal.addEventListener("click", (e) => {
    const person = e.target.closest("[data-shield-person]");
    if (!person) return;
    open(person.getAttribute("data-shield-person"), person.getAttribute("data-shield-person-name"), true);
  });
  if (closeBtn) closeBtn.addEventListener("click", close);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.classList.contains("hidden")) close();
  });

  document.addEventListener("click", (e) => {
    const btn = e.target.closest && e.target.closest(".safety-shield-btn, .safety-quick-btn");
    if (!btn) return;
    e.preventDefault();
    e.stopPropagation();
    open(btn.getAttribute("data-safety-user"), btn.getAttribute("data-safety-name"));
    const action = btn.getAttribute("data-safety-action");
    if (action === "report") renderReasons();
    else if (action === "block") renderBlockConfirm();
  });
})();

// Keep --footer-h in sync with the pinned bottom bar so the Concierge orb and page padding sit above it.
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
