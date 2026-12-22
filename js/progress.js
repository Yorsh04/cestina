// Seite „Fortschritt“: eigene Karteifächer als Balkendiagramm + Vergleich mit anderen (Firestore-Sammlung "stats").

/* ---------- Tooltip (Maus und Antippen) ---------- */
function attachTip(target, textFn) {
  const tip = document.getElementById("vizTip");
  const show = (x, y) => {
    tip.replaceChildren();
    textFn().forEach((line, i) => tip.append(el(i === 0 ? "b" : "div", null, line)));
    tip.classList.remove("hidden");
    const r = tip.getBoundingClientRect();
    tip.style.left = Math.min(window.innerWidth - r.width - 8, Math.max(8, x + 12)) + "px";
    tip.style.top = Math.max(8, y - r.height - 12) + "px";
  };
  target.addEventListener("pointermove", (e) => show(e.clientX, e.clientY));
  target.addEventListener("pointerdown", (e) => show(e.clientX, e.clientY));
  target.addEventListener("pointerleave", () => tip.classList.add("hidden"));
}
document.addEventListener("scroll", () => { const tip = document.getElementById("vizTip"); if (tip) tip.classList.add("hidden"); }, { passive: true });

// Horizontales Balkendiagramm. rows: [{ label, sub, value, display, color, tip: [..] }]
function barChart(rows, opts = {}) {
  const max = Math.max(1, ...rows.map((r) => r.value));
  const wrap = el("div", "hbar");
  rows.forEach((r) => {
    const row = el("div", "hbar-row");
    const lab = el("div", "hbar-label");
    lab.append(el("span", null, r.label));
    if (r.sub) lab.append(el("small", null, r.sub));
    const track = el("div", "hbar-track");
    const bar = el("div", "hbar-bar");
    bar.style.width = `calc((100% - 64px) * ${(r.value / max).toFixed(4)})`;
    bar.style.background = r.color || "var(--series-1)";
    if (r.inner != null && r.value > 0) {
      bar.classList.add("split");
      bar.style.background = "none";
      const a = el("div", "seg seg-in");
      const b = el("div", "seg seg-rest");
      a.style.background = b.style.background = r.color || "var(--series-1)";
      a.style.flexGrow = r.inner;
      b.style.flexGrow = Math.max(0, r.value - r.inner);

      // Zahl im Abschnitt nur, wenn sie hineinpasst
      if (r.inner > 0 && r.inner / max > 0.12) a.textContent = String(r.inner);
      if (r.inner > 0) bar.append(a);
      if (r.value - r.inner > 0) bar.append(b);
    }
    if (r.value === 0) bar.classList.add("zero");
    const val = el("span", "hbar-val", r.display != null ? r.display : String(r.value));
    track.append(bar, val);
    row.append(lab, track);
    if (r.tip) attachTip(row, () => r.tip);
    wrap.append(row);
  });
  if (opts.caption) wrap.append(el("p", "note", opts.caption));
  return wrap;
}

function tableView(head, rows) {
  const d = el("details", "viz-table");
  d.append(el("summary", null, t("boxTable")));
  const tb = el("table");
  const tr = el("tr");
  head.forEach((h) => tr.append(el("th", null, h)));
  tb.append(tr);
  rows.forEach((r) => {
    const x = el("tr");
    r.forEach((c) => x.append(el("td", null, String(c))));
    tb.append(x);
  });
  d.append(tb);
  return d;
}

/* ---------- Eigene Karteifächer ---------- */
function renderBoxes() {
  const box = $("#boxChart");
  box.replaceChildren();
  const { counts, fresh } = boxCounts();
  const names = t("boxNames"), ranges = t("boxRange");
  const rows = counts.map((n, i) => ({
    label: names[i], sub: ranges[i], value: n, display: String(n),
    tip: [names[i] + " · " + ranges[i], t("words", n)],
  }));
  box.append(barChart(rows));
}

/* ---------- Eigene Kennzahlen (auch für den Vergleich) ---------- */
function myStats() {
  const words = allWords();
  const seen = words.filter((w) => cardState(w.id)).length;
  const known = words.filter((w) => wordStatus(w.id) === "known").length;
  const sw = struggleWord();
  const days = STATE.activeDays.slice().sort();
  return {
    course: courseId(), seen, known, total: words.length,
    date: todayStr(), sec: secondsToday(), streak: streak(), last: days[days.length - 1] || "",
    struggle: sw ? { tg: sw.word.tg, de: sw.word.de || "", en: sw.word.en || "", cs: sw.word.cs || "", n: sw.n } : null,
  };
}

function myName() {
  const n = (STATE.settings.displayName || "").trim();
  if (n) return n;
  const g = SYNC.user && SYNC.user.displayName;
  return g ? g.split(" ")[0] : "?";
}

/* ---------- Vergleich ---------- */
const CMP = { unsub: null, people: null, error: null };

function stopCompare() {
  if (CMP.unsub) { CMP.unsub(); CMP.unsub = null; }
}

function startCompare() {
  if (CMP.unsub || !SYNC.user || !SYNC.api || syncPaused()) return;
  const { fsMod, db } = SYNC.api;
  CMP.unsub = fsMod.onSnapshot(fsMod.collection(db, "stats"), (snap) => {
    CMP.error = null;
    CMP.people = snap.docs.map((d) => ({ uid: d.id, ...d.data() }));
    renderCompare();
  }, (err) => {
    console.error("Vergleich", err);
    CMP.error = err && err.code === "permission-denied" ? "rules" : "offline";
    renderCompare();
  });
}

// Eigene Zahlen in die gemeinsame Sammlung schreiben (wird beim Sync mit hochgeladen).
async function publishStats() {
  if (!SYNC.user || !SYNC.api || syncPaused()) return;
  const { fsMod, db } = SYNC.api;
  try {
    await fsMod.setDoc(fsMod.doc(db, "stats", SYNC.user.uid), { name: myName(), ...myStats(), updated: fsMod.serverTimestamp() });
  } catch (e) {
    if (e && e.code === "permission-denied") CMP.error = "rules";
    console.warn("Vergleich nicht gespeichert", e);
  }
}

// Gilt die gespeicherte Serie noch? (zuletzt heute oder gestern gelernt)
function liveStreak(p) {
  const y = new Date(); y.setDate(y.getDate() - 1);
  return p.last === todayStr() || p.last === todayStr(y) ? (p.streak || 0) : 0;
}

const PERSON_COLORS = ["var(--series-1)", "var(--series-2)", "var(--series-3)"];

function renderCompare() {
  const box = $("#compareBox");
  box.replaceChildren();
  if (!SYNC.user) { box.append(el("p", "note", t("cmpSignIn"))); return; }
  if (syncPaused()) { box.append(el("p", "note", t("cmpPaused"))); }
  else if (CMP.error === "rules") { box.append(el("p", "note warn", t("cmpRules"))); }
  else if (CMP.error) { box.append(el("p", "note", t("cmpOffline"))); }

  // Eigene Werte immer live, die anderen aus Firestore
  const me = { uid: SYNC.user.uid, name: myName(), ...myStats(), me: true };
  const others = (CMP.people || []).filter((p) => p.uid !== me.uid).sort((a, b) => a.uid.localeCompare(b.uid));
  const people = [me, ...others].map((p, i) => ({
    ...p,
    color: PERSON_COLORS[i] || "var(--series-other)",
    secToday: p.date === todayStr() ? (p.sec || 0) : 0,
    struggleToday: p.date === todayStr() ? p.struggle : null,
    streakNow: p.me ? p.streak : liveStreak(p),
    label: p.me ? `${p.name} (${t("cmpYou")})` : (p.name || "?"),
  }));

  if (!others.length) {
    box.append(el("p", "note", t("cmpEmpty")));
  }

  // Wer liegt vorne?
  const ranked = people.slice().sort((a, b) => (b.seen || 0) - (a.seen || 0));
  if (people.length > 1) {
    const lead = el("div", "cmp-lead");
    const d = (ranked[0].seen || 0) - (ranked[1].seen || 0);
    lead.append(el("span", "crown", d > 0 ? "👑" : "🤝"), el("b", null, d > 0 ? t("cmpLead", ranked[0].name, d) : t("cmpTie")));
    box.append(lead);
  }

  // Balken: gelernte Wörter
  const sec1 = el("div", "cmp-section");
  sec1.append(el("h3", null, t("cmpWords")));
  const legend = el("div", "hbar-legend");
  const l1 = el("span"); l1.append(el("i", "sw sw-in"), document.createTextNode(t("statKnown")));
  const l2 = el("span"); l2.append(el("i", "sw sw-rest"), document.createTextNode(t("isLearning")));
  legend.append(l1, l2);
  sec1.append(legend);
  sec1.append(barChart(ranked.map((p) => ({
    label: p.label, sub: t("cmpLearns")[p.course] || "", value: p.seen || 0, inner: p.known || 0, color: p.color,
    tip: [p.label, t("words", p.seen || 0) + " · " + t("cmpKnown", p.known || 0)],
  }))));
  box.append(sec1);

  // Balken: Lernzeit heute
  const sec2 = el("div", "cmp-section");
  sec2.append(el("h3", null, t("cmpTime")));
  sec2.append(barChart(people.map((p) => ({
    label: p.label, value: Math.round(p.secToday / 60), display: t("minShort", Math.round(p.secToday / 60)), color: p.color,
    tip: [p.label, t("minShort", Math.round(p.secToday / 60))],
  }))));
  box.append(sec2);

  // Karten pro Person: Streak und schwierigstes Wort
  const grid = el("div", "cmp-cards");
  people.forEach((p) => {
    const c = el("div", "cmp-card");
    const head = el("div", "cmp-head");
    const av = el("span", "avatar", (p.name || "?").slice(0, 1).toUpperCase());
    av.style.background = p.color;
    const nm = el("div");
    nm.append(el("b", null, p.label), el("small", null, (COURSES[p.course] || {}).flag + " " + (t("cmpLearns")[p.course] || "")));
    head.append(av, nm);
    const tiles = el("div", "cmp-tiles");
    const st = el("div", "cmp-tile");
    st.append(el("span", "cmp-big", "🔥 " + p.streakNow), el("small", null, t("cmpStreak")));
    const tm = el("div", "cmp-tile");
    tm.append(el("span", "cmp-big", "⏱ " + t("minShort", Math.round(p.secToday / 60))), el("small", null, t("cmpTime")));
    tiles.append(st, tm);
    const sw = el("div", "cmp-struggle");
    sw.append(el("small", null, "😵 " + t("cmpStruggle")));
    if (p.struggleToday) {
      const s = p.struggleToday;
      const tr = s[STATE.settings.lang] || s.en || s.de || s.cs || "";
      const w = el("div", "cmp-word");
      w.append(el("b", null, s.tg));
      if (tr) w.append(el("span", null, " – " + tr));
      sw.append(w);
    } else {
      sw.append(el("div", "muted", p.secToday ? t("cmpNoStruggle") : t("cmpNotToday")));
    }
    c.append(head, tiles, sw);
    grid.append(c);
  });
  box.append(grid);

  box.append(tableView(["", t("cmpWords"), t("cmpTime"), t("cmpStreak"), t("cmpStruggle")],
    people.map((p) => [p.label, p.seen || 0, t("minShort", Math.round(p.secToday / 60)), p.streakNow, p.struggleToday ? p.struggleToday.tg : "–"])));
}

function renderProgress() {
  flushTime();
  renderBoxes();
  renderCompare();
  startCompare();
}
