const S = stats;
const $ = (selector) => document.querySelector(selector);
let tr = navigator.language.startsWith("tr"),
  page = 0,
  zone = tr ? 5 : 0;
let hour = parseInt(S.busiest_hour_ph);
const t = (en, turkish) => (tr ? turkish : en);
const num = (n) => n.toLocaleString(t("en-US", "tr-TR"));
const date = (iso) =>
  new Date(iso.slice(0, 10) + "T12:00:00").toLocaleDateString(
    t("en-US", "tr-TR"),
    { day: "numeric", month: "short", year: "numeric" },
  );
const nameOf = (key) => (key === "her" ? "Medine" : "John Mark");
const total = (pair) => pair.her + pair.me;
const join = (list, fn) => list.map(fn).join("");
const row = (a, b) =>
  `<div class="row"><span>${a}</span><span>${b}</span></div>`;
const panel = (title, body, wide = "") =>
  `<article class="${wide}"><h2>${title}</h2>${body}</article>`;
function portrait(person) {
  const her = person === "her";
  return `<svg viewBox="0 0 72 64" aria-hidden="true" class="portrait">
 <g stroke="#55383e" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round">
 <path fill="${her ? "#fffdf3" : "#ffc68b"}" d="M8 29Q5-4 24 14Q35 10 48 14Q68-4 64 29C77 68-5 68 8 29Z"/>
 <path fill="#ffaba3" stroke="none" d="M13 23l1-10 7 5M52 18l7-5 1 10"/>
 ${her ? `<path fill="#e77589" d="M15 13Q-1 5 6 23L17 16Q31 19 23 5Z"/><circle cx="15" cy="14" r="3" fill="#ffa6ae"/>` : `<path d="M28 15l2 6m6-7v9m8-8-2 6" stroke="#db854c" stroke-width="3.4"/>`}
 <g fill="#ffa5a0" stroke="none"><ellipse cx="18" cy="40" rx="6" ry="3"/><ellipse cx="54" cy="40" rx="6" ry="3"/></g>
 <path fill="none" d="M19 35q3-6 7 0m20 0q4-6 7 0M31 38q2 5 5 0 3 5 5 0M12 37l-9-2m9 7-8 2m56-7 9-2m-9 7 8 2"/>
 </g></svg>`;
}
function partners() {
  return (
    '<div class="partners">' +
    join(
      ["her", "me"],
      (k) => `<div class="${k}">${portrait(k)}<b>${nameOf(k)}</b></div>`,
    ) +
    "</div>"
  );
}
function vocabulary() {
  const columns = [S.words_only_her, S.words_only_me];
  const max = Math.max(...columns.flat().map(([, n]) => n));
  function word(item) {
    if (!item) return "<div></div>";
    const [w, n] = item;
    return `<div class="word"><div>${w}<b>${num(n)}</b></div><div class="meter"><span style="width:${(100 * n) / max}%"></span></div></div>`;
  }
  return (
    partners() +
    '<ol class="dictionary">' +
    join(
      Array.from({ length: Math.max(...columns.map((c) => c.length)) }),
      (_, i) =>
        `<li>${word(columns[0][i])}<small aria-hidden="true">${i + 1}</small>${word(columns[1][i])}</li>`,
    ) +
    "</ol>"
  );
}
function podium(names) {
  const crown = `<svg class="crown" viewBox="0 0 80 46" aria-hidden="true"><g stroke="#ae682f" stroke-width="2" stroke-linejoin="round"><path fill="#ffd271" d="M19 37L12 11Q32 29 40 5Q48 29 68 11L61 37Q40 31 19 37Z"/><path fill="#ffb552" d="M19 36Q40 30 61 36L60 42Q40 37 20 42Z"/><path fill="#ef7975" d="M40 19l4 6-4 5-4-5Z"/><g fill="#ffdc86"><circle cx="12" cy="10" r="3"/><circle cx="40" cy="5" r="3"/><circle cx="68" cy="10" r="3"/></g></g></svg>`;
  return (
    '<ol class="podium">' +
    join(
      names.slice(0, 3),
      ([label, n], i) =>
        `<li>${i === 0 ? crown : ""}<small>${i + 1}</small><b>${label}</b><span>${num(n)}</span></li>`,
    ) +
    '</ol><ol class="ranks" start="4">' +
    join(
      names.slice(3),
      ([label, n], i) =>
        `<li><small>${i + 4}</small>${label}<b>${num(n)}</b></li>`,
    ) +
    "</ol>"
  );
}
function phrases(list, labels) {
  return (
    partners() +
    '<div class="phrases">' +
    join(list, ([k, pair]) => {
      const value = total(pair);
      return `<div class="phrase"><b>${num(pair.her)}</b><div><strong>${labels[k]}</strong> <small>${num(value)}</small></div><b>${num(pair.me)}</b><div class="track"><div style="width:${(pair.her / value) * 100}%"></div></div></div>`;
    }) +
    "</div>"
  );
}
function emojiChart(list) {
  return (
    partners() +
    '<div class="orbits">' +
    join(
      list,
      ([e, pair]) =>
        `<div><div class="orbit" style="--share:${(100 * pair.her) / total(pair)}%"><span>${e}</span></div><b>${num(total(pair))}</b><small><span>${num(pair.her)}</span> · <span>${num(pair.me)}</span></small></div>`,
    ) +
    "</div>"
  );
}

const icons = [
  '<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
  '<path d="M12 21S2 15 2 8a5.5 5.5 0 0 1 10-3 5.5 5.5 0 0 1 10 3c0 7-10 13-10 13Z"/>',
  '<path d="M8 4h11v16H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2v16m4-11h4m-4 4h3"/>',
];
const art = [
  '<path fill="#fff9ef" d="M35 29Q73 15 69 47Q68 57 60 59L62 68 50 61Q19 64 35 29Z"/><path fill="#ff9caf" d="M16 51Q2 44 6 26Q10 6 40 11Q65 16 55 40Q50 53 29 53L14 62Z"/><path fill="#fff6ed" d="M30 43C3 26 24 15 30 25C40 14 57 29 30 43Z"/>',
  '<rect x="10" y="14" width="54" height="50" rx="9" fill="#fffdf3"/><path fill="#c9a7ef" d="M10 30v-7q0-9 9-9h36q9 0 9 9v7Z"/><path d="M23 8v12M51 8v12" stroke-width="5"/><path fill="#f990ae" d="M37 56C15 42 31 34 37 41C44 33 61 43 37 56Z"/>',
  '<path fill="#ffbf65" d="M35 65Q4 69 13 30Q20 41 24 33Q20 17 38 5Q35 21 49 29L53 19Q81 59 44 65Z"/><path fill="#fff3b3" d="M33 65Q19 60 29 45L33 49Q38 44 38 36Q60 59 43 65Z"/><path d="M33 55h.1m9 0h.1" stroke-width="4"/>',
];
function overview() {
  const days = Math.max(
    1,
    1 +
      Math.floor((Date.now() + 8 * 3600000) / 86400000) -
      Math.floor((S.first_ts + 8 * 3600000) / 86400000),
  );
  const metrics = [
    [S.totals.messages, t("Messages", "Mesaj")],
    [days, t("Days together", "Gündür birlikte")],
    [S.longest_streak_days, t("Day streak", "Günlük rekor")],
  ];
  const top = join(
    metrics,
    ([n, label], i) =>
      `<div class="metric"><svg viewBox="0 0 76 76" stroke="#67403b" stroke-width="2.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${art[i]}<path fill="#fffdf1" stroke-width="1.7" d="M66 3q1 7 6 8-5 1-6 8-1-7-6-8 5-1 6-8Z"/></svg><div><strong>${num(n)}</strong><span>${label}</span></div></div>`,
  );
  const chart = `<article><div class="heading"><h2>${t("When we talk", "Sohbet saatlerimiz")}</h2><div class="switch" role="group" aria-label="${t("Time zone", "Saat dilimi")}"><button data-zone="5" title="Türkiye">TR</button><button data-zone="0" title="Philippines">PH</button></div></div><div id="hours"></div></article>`;
  const { hellotalk, instagram } = S.sources;
  const platforms = panel(
    t("Where we talk", "Nerede konuşuyoruz"),
    `<div class="ring" style="background:conic-gradient(var(--pink) ${(100 * hellotalk) / (hellotalk + instagram)}%,var(--purple) 0)"><div><b>${num(hellotalk + instagram)}</b><small>${t("messages", "mesaj")}</small></div></div>` +
      join(
        [
          ["HelloTalk", hellotalk],
          ["Instagram", instagram],
        ],
        ([label, count], i) =>
          row(
            `<b class="legend"><i class="dot ${i ? "second" : ""}"></i>${label}</b>`,
            num(count),
          ),
      ),
  );
  const longest = S.longest_message.reduce((a, b) =>
    a.chars > b.chars ? a : b,
  );
  const messages = t(" messages", " mesaj");
  const illustrations = [
    "M5 18C-1 14 1 4 12 4S25 18 13 19H9L4 22ZM8 10h8M8 13h5",
    "M18 18A9 9 0 1 1 8 3Q5 17 18 18ZM17 3v7m-3-3h6",
    "M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2",
    "M4 12h7l-7 8h7m1-16h8l-8 9h8",
    "M2 5h20v15H2ZM2 6l10 8 10-8M2 20l7-8m13 8-7-8",
    "M3 5h18v16H3ZM3 10h18M7 3v4m10-4v4m-9 8 3 3 5-5",
  ];
  const records = [
    [
      t("Busiest day", "En yoğun gün"),
      num(S.busiest_day.count) + messages,
      date(S.busiest_day.date),
    ],
    [
      t("Longest night", "En uzun gece"),
      num(S.longest_night.messages) + messages,
      date(S.longest_night.start),
    ],
    [
      t("Golden hour", "Altın saat"),
      S.busiest_hour_tr.slice(0, 2) + ":00 TR",
      S.busiest_hour_ph.slice(0, 2) + ":00 PH",
    ],
    [
      t("Longest pause", "En uzun sessizlik"),
      num(S.longest_silence.hours) + t(" hours", " saat"),
      date(S.longest_silence.from),
    ],
    [
      t("Longest message", "En uzun mesaj"),
      num(longest.chars) + t(" characters", " karakter"),
      nameOf(longest.sender) + " · " + date(longest.date),
    ],
    [
      t("Days we talked", "Konuştuğumuz günler"),
      num(S.totals.days_active) + t(" days", " gün"),
      date(S.totals.first) + " – " + date(S.totals.last),
    ],
  ];
  return (
    '<div class="metrics">' +
    top +
    '</div><div class="panels">' +
    chart +
    platforms +
    panel(
      t("Our little records", "Rekorlarımız"),
      '<div class="grid">' +
        join(
          records,
          ([label, v, d], i) =>
            `<div class="record"><span aria-hidden="true"><svg viewBox="0 0 24 24" width="22" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"><path d="${illustrations[i]}"/></svg></span> ${label}<strong>${v}</strong><small>${d}</small></div>`,
        ) +
        "</div>",
      "wide",
    ) +
    panel(
      t("Between us", "İkimizin arasında"),
      split(t("Messages", "Mesajlar"), S.totals) +
        split(t("Words written", "Yazılan kelimeler"), S.word_totals),
    ) +
    panel(
      t("Love notes", "Sevgi dolu mesajlar"),
      `<p>${t("How often we sent a little love", "Mesajlarımızdaki sevgi oranı")}</p>` +
        join(
          ["her", "me"],
          (k) =>
            row(
              nameOf(k),
              num(S.love[k].n) + messages + " · <b>" + S.love[k].pct + "%</b>",
            ) +
            `<div class="track love ${k}"><div style="width:${S.love[k].pct}%"></div></div>`,
        ),
    ) +
    "</div>"
  );
}
function drawChart() {
  const values = Array.from(
    { length: 24 },
    (_, i) => S.hour_histogram_ph[String(i).padStart(2, "0")],
  );
  const clock = (i) => String((i - zone + 24) % 24).padStart(2, "0") + ":00";
  const caption = (i) =>
    clock(i) +
    " – " +
    clock(i).slice(0, 3) +
    "59 · " +
    num(values[i]) +
    t(" messages", " mesaj");
  document
    .querySelectorAll("[data-zone]")
    .forEach((btn) =>
      btn.setAttribute("aria-pressed", Number(btn.dataset.zone) === zone),
    );
  // Center each data point over its hour's hit target in either time zone.
  const peak = Math.max(...values);
  const heights = values.map((n) => (n / peak) * 80 + 4);
  const path = join(values, (_, x) => {
    const y = 100 - heights[(x + zone) % 24];
    const lastY = 100 - heights[(x + zone + 23) % 24];
    const mid = x * 10;
    return x ? ` C${mid} ${lastY} ${mid} ${y} ${mid + 5} ${y}` : `M5 ${y}`;
  });

  const sky = `<svg aria-hidden="true" viewBox="0 0 240 100" preserveAspectRatio="none">
   <defs>
    <linearGradient id="line"><stop stop-color="#7761b4"/><stop offset=".38" stop-color="#d36f92"/><stop offset=".65" stop-color="#e89662"/><stop offset="1" stop-color="#8362b5"/></linearGradient>
    <linearGradient id="shade" x2="0" y2="1"><stop stop-color="#ab8adb" stop-opacity=".58"/><stop offset="1" stop-color="#f7a891" stop-opacity=".12"/></linearGradient>
   </defs>
   <path d="${path}V100H5Z" fill="url(#shade)"/>
   <path d="${path}" stroke="url(#line)" stroke-width="2.5" vector-effect="non-scaling-stroke" fill="none"/>
  </svg>`;
  $("#hours").innerHTML =
    '<div class="chart">' +
    sky +
    join(values, (_, x) => {
      const i = (x + zone) % 24;
      return `<button data-hour="${i}" aria-label="${caption(i)}" aria-pressed="${hour === i}" style="--y:${heights[i]}%"><span></span></button>`;
    }) +
    '</div><div class="axis">' +
    join([0, 4, 8, 12, 16, 20], (x) => "<span>" + clock(x + zone) + "</span>") +
    "</div><output>" +
    caption(hour) +
    "</output>";
}
function split(label, pair) {
  return `<div class="entry">${row(label, "<b>" + num(total(pair)) + "</b>")}<div class="track"><div style="width:${(100 * pair.her) / (total(pair) || 1)}%"></div></div><small>${row("Medine · " + num(pair.her), "John Mark · " + num(pair.me))}</small></div>`;
}
function words() {
  const labels = {
    muah: "😽 Muaaah",
    askim: "🌸 Aşkım",
    seviyorum: "🩷 " + t("I love you", "Seni seviyorum"),
    kucak: "🫂 Kucak",
    opucuk: "😘 Öpücük",
    domates: "🍅 " + t("Tomato", "Domates"),
    gunaydin: "☀️ " + t("Good morning", "Günaydın"),
    iyi_geceler: "🌙 " + t("Good night", "İyi geceler"),
    hehehe: "😂 Hehehe",
  };
  const emojis = new Map();
  for (const person of ["her", "me"]) {
    for (const [symbol, n] of S["emoji_" + person]) {
      if (!emojis.has(symbol)) emojis.set(symbol, { her: 0, me: 0 });
      emojis.get(symbol)[person] = n;
    }
  }
  const popular = (a, b) => total(b[1]) - total(a[1]);
  const names = Object.entries(S.pet_names)
    .sort(popular)
    .map(([k, v]) => [PET_LABEL[k], total(v)]);
  const babies = Array.from(new Set(S.baby_progression.map((b) => b.n))).sort(
    (a, b) => a - b,
  );
  return (
    '<div class="panels sweets">' +
    panel(t("Our pet names", "Takma adlarımız"), podium(names), "pet-panel") +
    panel(
      t("Things we say", "Sık söylediklerimiz"),
      phrases(Object.entries(S.counters).sort(popular), labels),
    ) +
    panel(
      t("Our emojis", "Emojilerimiz"),
      emojiChart([...emojis].sort(popular).slice(0, 12)),
    ) +
    panel(
      t("Words only one of us uses", "Sadece birimizin kullandığı kelimeler"),
      vocabulary(),
      "dictionary-panel",
    ) +
    panel(
      t("Baby inflation", "Bebek enflasyonu"),
      '<ol class="babies">' +
        join(babies, (n) => `<li><b>${num(n)}</b></li>`) +
        "</ol>",
      "baby-panel",
    ) +
    "</div>"
  );
}
function timeline() {
  const titles = {
    message: t("First message", "İlk mesaj"),
    photo: t("First photo", "İlk fotoğraf"),
    love_you_her: t("First “I love you”", "İlk “Seni seviyorum”"),
    love_letter: t("First love letter", "İlk aşk mektubu"),
    domates: t("First tomato", "İlk domates"),
    opucuk: t("First kiss request", "İlk öpücük isteği"),
    kucak: t("First hug", "İlk kucak"),
    voice: t("First voice note", "İlk ses kaydı"),
    lullaby: t("First lullaby", "İlk ninni"),
    mahal_kita: t("First “Mahal kita”", "İlk “Mahal kita”"),
    evlen: t("First marriage joke", "İlk evlilik şakası"),
    fight: t("First fight", "İlk kavga"),
    chocolate: t("First “dark chocolate”", "İlk “esmer çikolata”"),
    meme: t("First meme", "İlk meme"),
  };
  const types = [
    t("All", "Tümü"),
    t("Our firsts", "İlklerimiz"),
    t("Nicknames", "Takma adlar"),
    t("Milestones", "Dönüm noktaları"),
  ];
  const symbols = {
    message: "💬",
    photo: "📷",
    love_you_her: "💗",
    love_letter: "💌",
    domates: "🍅",
    opucuk: "💋",
    kucak: "🫂",
    voice: "🎙️",
    lullaby: "🎵",
    mahal_kita: "💕",
    evlen: "💍",
    fight: "🌧️",
    chocolate: "🍫",
    meme: "😂",
  };
  const events = [
    ...Object.entries(S.firsts).map(([key, when]) => ({
      type: 1,
      when,
      label: titles[key],
      icon: symbols[key],
    })),
    ...S.pet_firsts.map((p) => ({
      type: 2,
      when: p.date,
      label: "“" + PET_LABEL[p.word] + "”",
      icon: p.who === "her" ? "M" : "JM",
      person: p.who,
      detail: t("First said by ", "İlk söyleyen · ") + nameOf(p.who),
    })),
    ...S.milestones.map((m) => ({
      type: 3,
      when: m.date,
      label: num(m.n) + t(" messages", ". mesaj"),
      icon: "🏆",
      detail: nameOf(m.sender),
    })),
  ].sort((a, b) => a.when.localeCompare(b.when));
  const groups = new Map();
  for (const event of events) {
    if (filter && event.type !== filter) continue;
    const day = event.when.slice(0, 10);
    if (!groups.has(day)) groups.set(day, []);
    groups.get(day).push(event);
  }
  let month = "";
  const rows = join([...groups], ([day, items]) => {
    const stamp = new Date(day + "T12:00:00");
    const fmt = (options) =>
      stamp.toLocaleDateString(t("en-US", "tr-TR"), options);
    const heading = fmt({ month: "long", year: "numeric" });
    const divider =
      month !== heading ? `<h3 class="month">${heading}</h3>` : "";
    month = heading;
    return (
      divider +
      `<section class="day">
      <time datetime="${day}" aria-label="${date(day)}"><b>${day.slice(8)}</b>${fmt({ weekday: "short" })}</time>
      <div class="moments">${join(items, (e) => {
        const info = [e.detail, e.when.slice(11, 16)]
          .filter(Boolean)
          .join(" · ");
        return `<div class="moment kind${e.type} ${e.person || ""}"><span aria-hidden="true">${e.icon}</span><div><b>${e.label}</b><small>${info}</small></div></div>`;
      })}</div></section>`
    );
  });
  return `<article class="journal"><div class="heading"><h2>${t("Our story", "Hikâyemiz")}</h2>
   <div class="filters">${join(types, (label, i) => `<button data-filter="${i}" aria-pressed="${filter === i}">${label}</button>`)}</div></div>${rows}</article>`;
}
let filter = 0;
function render() {
  document.documentElement.lang = t("en", "tr");
  $(".cats").setAttribute(
    "aria-label",
    t("Open a little note", "Küçük bir not aç"),
  );
  document.title =
    t("Us in numbers", "Sayılarla biz") + " · Medine & John Mark";
  document
    .querySelectorAll("[data-lang]")
    .forEach((b) =>
      b.setAttribute(
        "aria-pressed",
        b.dataset.lang === document.documentElement.lang,
      ),
    );
  $("#intro").innerHTML =
    "<h1>" +
    t("Us in <em>numbers</em>", "Sayılarla <em>biz</em>") +
    "</h1><p>" +
    t("From our first hello on ", "İlk merhabamızdan beri · ") +
    date(S.totals.first) +
    " ♡</p>";
  $("nav").innerHTML = join(
    [
      t("Overview", "Genel bakış"),
      t("Sweet words", "Tatlı sözler"),
      t("Timeline", "Anılar"),
    ],
    (label, i) =>
      `<button data-page="${i}" aria-pressed="${page === i}"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${icons[i]}</svg>${label}</button>`,
  );
  $("#content").innerHTML = [overview, words, timeline][page]();
  if (!page) drawChart();
  $("footer").textContent =
    "Medine ♡ John Mark · " +
    t("Chats through ", "Son mesaj · ") +
    date(S.totals.last);
}
document.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;
  const d = button.dataset;
  if (d.lang) {
    tr = d.lang === "tr";
    render();
  }
  if (d.page) {
    page = Number(d.page);
    render();
    $("nav [aria-pressed=true]").focus({ preventScroll: true });
  }
  if (d.filter) {
    filter = Number(d.filter);
    $("#content").innerHTML = timeline();
    $(".filters [aria-pressed=true]").focus({ preventScroll: true });
  }
  if (d.zone) {
    zone = Number(d.zone);
    drawChart();
  }
  if (d.hour) {
    hour = Number(d.hour);
    drawChart();
    $('[data-hour="' + hour + '"]').focus({ preventScroll: true });
  }
});
render();

// Tapping the cats opens a tiny set of love notes made from our counts.
let noteIndex = 0;
function showNote() {
  const n = (k) => num(total(S.counters[k]));
  const notes = [
    t(
      `We said “I love you” ${n("seviyorum")} times. Here’s one more. ♡`,
      `${n("seviyorum")} kez “Seni seviyorum” dedik. Bir kez daha söyleyeyim. Seni seviyorum. ♡`,
    ),
    t(
      `${n("muah")} kisses sent through a screen. I’m saving the next one for you.`,
      `Ekrandan ${n("muah")} öpücük gönderdik. Bir sonrakini sana saklıyorum.`,
    ),
    t(
      `Of all ${num(S.totals.messages)} messages, my favorite is the one that started it all.`,
      `${num(S.totals.messages)} mesajın içinde en sevdiğim, her şeyi başlatan o ilk mesaj.`,
    ),
  ];
  $("#note").textContent = notes[noteIndex++ % notes.length];
  $("#next").textContent = t("Another note ♡", "Bir not daha ♡");
  $("#close").setAttribute("aria-label", t("Close", "Kapat"));
  if (!$("dialog").open) $("dialog").showModal();
}
$(".cats").onclick = showNote;
$("#next").onclick = showNote;
$("#close").onclick = () => $("dialog").close();
