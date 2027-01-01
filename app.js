const STORAGE_KEY = "daylight-tracker-v1";
const PAGE_META = {
  spirituality: { title: "Spirituality", subtitle: "Make a little room for what grounds you.", icon: "☼", eyebrow: "YOUR INNER GARDEN" },
  study: { title: "Study", subtitle: "Keep showing up. Your learning adds up.", icon: "▤", eyebrow: "CURIOUS, EVERY DAY" },
  music: { title: "Music", subtitle: "A few minutes of practice can make a melody.", icon: "♫", eyebrow: "MAKE SOME MUSIC" },
  dance: { title: "Dance", subtitle: "Move, explore, and celebrate your progress.", icon: "◌", eyebrow: "FIND YOUR RHYTHM" },
  content: { title: "Content creation", subtitle: "Capture ideas, drafts, and finished work day by day.", icon: "✎", eyebrow: "CREATE SOMETHING TODAY" },
};
const FOOD_CATALOG = [
  { name: "Egg whites", aliases: ["egg whites", "egg white"], proteinPer100g: 11, servingGrams: 33, servingLabel: "egg white", units: { egg: 33, piece: 33 } },
  { name: "Egg", aliases: ["boiled eggs", "boiled egg", "fried egg", "fried eggs", "omelette", "omelet", "eggs", "egg"], proteinPer100g: 12.6, servingGrams: 50, servingLabel: "large egg", units: { egg: 50, piece: 50 } },
  { name: "Chicken", aliases: ["chicken breast", "chicken"], proteinPer100g: 27, servingGrams: 100, servingLabel: "100 g serving", units: { piece: 120, serving: 100, palm: 100, cup: 140 } },
  { name: "Paneer", aliases: ["cottage cheese", "paneer"], proteinPer100g: 18, servingGrams: 100, servingLabel: "100 g serving", units: { piece: 25, serving: 100, cup: 120 } },
  { name: "Paneer curry", aliases: ["paneer curry", "paneer masala"], proteinPer100g: 8.5, servingGrams: 250, servingLabel: "bowl", units: { bowl: 250, cup: 250, plate: 300, serving: 250 } },
  { name: "Chicken curry", aliases: ["chicken curry", "chicken masala"], proteinPer100g: 9, servingGrams: 250, servingLabel: "bowl", units: { bowl: 250, cup: 250, plate: 300, serving: 250 } },
  { name: "Chicken biryani", aliases: ["chicken biryani", "chicken pulao"], proteinPer100g: 9, servingGrams: 300, servingLabel: "plate", units: { plate: 300, bowl: 300, cup: 200, serving: 300 } },
  { name: "Egg curry", aliases: ["egg curry", "egg masala"], proteinPer100g: 5.5, servingGrams: 250, servingLabel: "bowl", units: { bowl: 250, cup: 250, serving: 250 } },
  { name: "Vegetable curry", aliases: ["vegetable curry", "mixed vegetables", "sabzi", "vegetable sabzi"], proteinPer100g: 2.5, servingGrams: 200, servingLabel: "bowl", units: { bowl: 200, cup: 200, plate: 200, serving: 200 } },
  { name: "Vegetable biryani", aliases: ["vegetable biryani", "veg biryani"], proteinPer100g: 3.5, servingGrams: 300, servingLabel: "plate", units: { plate: 300, bowl: 300, cup: 200, serving: 300 } },
  { name: "Cereal", aliases: ["cereal"], proteinPer100g: 7, servingGrams: 30, servingLabel: "bowl", units: { bowl: 30, cup: 30, serving: 30 } },
  { name: "Protein bar", aliases: ["protein bar", "protein bars"], proteinPer100g: 25, servingGrams: 60, servingLabel: "bar", units: { piece: 60, serving: 60 } },
  { name: "Soy chunks, cooked", aliases: ["soy chunks", "soya chunks", "textured soy"], proteinPer100g: 16, servingGrams: 100, servingLabel: "100 g serving", units: { bowl: 150, cup: 90, serving: 100 } },
  { name: "Tofu", aliases: ["tofu", "bean curd"], proteinPer100g: 8, servingGrams: 100, servingLabel: "100 g serving", units: { piece: 25, serving: 100, cup: 125 } },
  { name: "Dal / lentils, cooked", aliases: ["lentils", "lentil", "dal", "daal"], proteinPer100g: 6, servingGrams: 200, servingLabel: "bowl", units: { bowl: 200, cup: 198, spoon: 15, tbsp: 15, teaspoon: 5, serving: 200 } },
  { name: "Chickpeas, cooked", aliases: ["chickpeas", "chickpea", "chana", "garbanzo beans"], proteinPer100g: 8.9, servingGrams: 100, servingLabel: "100 g serving", units: { bowl: 165, cup: 164, serving: 100 } },
  { name: "Kidney beans, cooked", aliases: ["kidney beans", "rajma"], proteinPer100g: 8.7, servingGrams: 100, servingLabel: "100 g serving", units: { bowl: 170, cup: 177, serving: 100 } },
  { name: "Greek yogurt", aliases: ["greek yogurt", "greek yoghurt"], proteinPer100g: 10, servingGrams: 170, servingLabel: "small bowl", units: { bowl: 170, cup: 245, serving: 170 } },
  { name: "Curd / plain yogurt", aliases: ["plain yogurt", "plain yoghurt", "curd", "dahi", "yogurt", "yoghurt"], proteinPer100g: 3.5, servingGrams: 150, servingLabel: "small bowl", units: { bowl: 150, cup: 245, spoon: 15, tbsp: 15, teaspoon: 5, serving: 150 } },
  { name: "Milk", aliases: ["milk"], proteinPer100g: 3.3, servingGrams: 244, servingLabel: "cup", units: { cup: 244, glass: 250, ml: 1, spoon: 15, tbsp: 15, teaspoon: 5, serving: 244 } },
  { name: "Milk tea / chai", aliases: ["milk tea", "chai"], proteinPer100g: 1.5, servingGrams: 200, servingLabel: "cup", units: { cup: 200, glass: 250, serving: 200 } },
  { name: "Tea, brewed", aliases: ["tea"], proteinPer100g: 0.1, servingGrams: 240, servingLabel: "cup", units: { cup: 240, glass: 250, serving: 240 } },
  { name: "Coffee, brewed", aliases: ["coffee"], proteinPer100g: 0.1, servingGrams: 240, servingLabel: "cup", units: { cup: 240, glass: 250, serving: 240 } },
  { name: "Water", aliases: ["water"], proteinPer100g: 0, servingGrams: 250, servingLabel: "glass", units: { cup: 240, glass: 250, ml: 1, serving: 250 } },
  { name: "Sugar", aliases: ["sugar"], proteinPer100g: 0, servingGrams: 4, servingLabel: "teaspoon", units: { teaspoon: 4, tbsp: 12, serving: 4 } },
  { name: "Butter", aliases: ["butter"], proteinPer100g: 0.9, servingGrams: 14, servingLabel: "tablespoon", units: { teaspoon: 5, tablespoon: 14, tbsp: 14, serving: 14 } },
  { name: "Honey", aliases: ["honey"], proteinPer100g: 0.3, servingGrams: 21, servingLabel: "tablespoon", units: { teaspoon: 7, tablespoon: 21, tbsp: 21, serving: 21 } },
  { name: "Oats, dry", aliases: ["oats", "oatmeal"], proteinPer100g: 16.9, servingGrams: 40, servingLabel: "half cup dry", units: { cup: 80, bowl: 40, serving: 40 } },
  { name: "Rice, cooked", aliases: ["brown rice", "white rice", "rice"], proteinPer100g: 2.7, servingGrams: 158, servingLabel: "cup", units: { cup: 158, bowl: 200, spoon: 15, tbsp: 15, teaspoon: 5, serving: 158 } },
  { name: "Roti / chapati", aliases: ["chapati", "chapatis", "roti", "rotis"], proteinPer100g: 8, servingGrams: 40, servingLabel: "piece", units: { piece: 40, roti: 40, chapati: 40, serving: 40 } },
  { name: "Bread", aliases: ["bread", "toast"], proteinPer100g: 9, servingGrams: 30, servingLabel: "slice", units: { slice: 30, piece: 30, serving: 30 } },
  { name: "Idli", aliases: ["idli", "idlis"], proteinPer100g: 2.3, servingGrams: 40, servingLabel: "piece", units: { piece: 40, serving: 40 } },
  { name: "Dosa", aliases: ["dosa", "dosas"], proteinPer100g: 4, servingGrams: 100, servingLabel: "medium dosa", units: { piece: 100, serving: 100 } },
  { name: "Sambar", aliases: ["sambar", "sambhar"], proteinPer100g: 3.5, servingGrams: 200, servingLabel: "bowl", units: { bowl: 200, cup: 240, serving: 200 } },
  { name: "Poha", aliases: ["poha"], proteinPer100g: 3, servingGrams: 180, servingLabel: "bowl", units: { bowl: 180, cup: 150, serving: 180 } },
  { name: "Upma", aliases: ["upma"], proteinPer100g: 3.5, servingGrams: 200, servingLabel: "bowl", units: { bowl: 200, cup: 180, serving: 200 } },
  { name: "Besan chilla", aliases: ["besan chilla", "chilla"], proteinPer100g: 8, servingGrams: 80, servingLabel: "piece", units: { piece: 80, serving: 80 } },
  { name: "Almonds", aliases: ["almonds", "almond"], proteinPer100g: 21, servingGrams: 28, servingLabel: "handful", units: { handful: 28, serving: 28 } },
  { name: "Cashews", aliases: ["cashews", "cashew"], proteinPer100g: 18, servingGrams: 28, servingLabel: "handful", units: { handful: 28, serving: 28 } },
  { name: "Apple", aliases: ["apples", "apple"], proteinPer100g: 0.3, servingGrams: 180, servingLabel: "medium apple", units: { piece: 180, apple: 180, serving: 180 } },
  { name: "Orange", aliases: ["oranges", "orange"], proteinPer100g: 0.9, servingGrams: 130, servingLabel: "medium orange", units: { piece: 130, serving: 130 } },
  { name: "Cheese", aliases: ["cheese"], proteinPer100g: 25, servingGrams: 20, servingLabel: "slice", units: { slice: 20, piece: 20, serving: 20 } },
  { name: "Fish, cooked", aliases: ["fish"], proteinPer100g: 22, servingGrams: 100, servingLabel: "100 g serving", units: { piece: 120, serving: 100, palm: 100 } },
  { name: "Beef, cooked", aliases: ["beef"], proteinPer100g: 26, servingGrams: 100, servingLabel: "100 g serving", units: { piece: 100, serving: 100, palm: 100 } },
  { name: "Pork, cooked", aliases: ["pork"], proteinPer100g: 27, servingGrams: 100, servingLabel: "100 g serving", units: { piece: 100, serving: 100, palm: 100 } },
  { name: "Peanut butter", aliases: ["peanut butter"], proteinPer100g: 25, servingGrams: 16, servingLabel: "tablespoon", units: { tablespoon: 16, tbsp: 16, serving: 16 } },
  { name: "Peanuts", aliases: ["peanuts", "peanut"], proteinPer100g: 25.8, servingGrams: 28, servingLabel: "handful", units: { handful: 28, serving: 28 } },
  { name: "Whey protein powder", aliases: ["whey protein", "protein powder", "whey"], proteinPer100g: 80, servingGrams: 30, servingLabel: "scoop", units: { scoop: 30, serving: 30 } },
  { name: "Salmon, cooked", aliases: ["salmon"], proteinPer100g: 25, servingGrams: 100, servingLabel: "100 g serving", units: { piece: 120, serving: 100, palm: 100 } },
  { name: "Quinoa, cooked", aliases: ["quinoa"], proteinPer100g: 4.4, servingGrams: 185, servingLabel: "cup", units: { cup: 185, bowl: 200, serving: 185 } },
  { name: "Banana", aliases: ["banana", "bananas"], proteinPer100g: 1.1, servingGrams: 118, servingLabel: "medium banana", units: { piece: 118, banana: 118, serving: 118 } },
  { name: "Potato, cooked", aliases: ["potato", "potatoes"], proteinPer100g: 2, servingGrams: 170, servingLabel: "medium potato", units: { piece: 170, serving: 170 } },
  { name: "Prawns, cooked", aliases: ["prawns", "shrimp"], proteinPer100g: 24, servingGrams: 100, servingLabel: "100 g serving", units: { serving: 100, cup: 145 } },
  { name: "Tuna, cooked", aliases: ["tuna"], proteinPer100g: 29, servingGrams: 100, servingLabel: "100 g serving", units: { serving: 100, piece: 100 } },
];
const FOOD_CALORIES_PER_100G = {
  "Egg whites": 52, "Egg": 155, "Chicken": 165, "Paneer": 265, "Paneer curry": 150, "Chicken curry": 140,
  "Chicken biryani": 180, "Egg curry": 150, "Vegetable curry": 90, "Tofu": 76, "Dal / lentils, cooked": 100,
  "Chickpeas, cooked": 164, "Kidney beans, cooked": 127, "Greek yogurt": 59, "Curd / plain yogurt": 61,
  "Milk": 61, "Milk tea / chai": 50, "Tea, brewed": 1, "Coffee, brewed": 1, "Water": 0, "Sugar": 387,
  "Butter": 717, "Honey": 304, "Oats, dry": 389, "Rice, cooked": 130, "Roti / chapati": 297, "Bread": 265,
  "Idli": 58, "Dosa": 168, "Sambar": 60, "Poha": 130, "Upma": 150, "Besan chilla": 180,
  "Cereal": 370, "Protein bar": 350, "Soy chunks, cooked": 170, "Almonds": 579, "Cashews": 553,
  "Apple": 52, "Orange": 47, "Cheese": 402, "Fish, cooked": 130, "Beef, cooked": 250, "Pork, cooked": 242,
  "Peanut butter": 588, "Peanuts": 567, "Whey protein powder": 400, "Salmon, cooked": 206,
  "Quinoa, cooked": 120, "Banana": 89, "Potato, cooked": 87, "Prawns, cooked": 99, "Tuna, cooked": 132,
};
const todayISO = () => {
  const date = new Date();
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
};
const dateFromISO = (value) => new Date(`${value}T12:00:00`);
const isoFromDate = (date) => {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
};
const blankData = () => ({
  spirituality: [],
  study: [],
  music: [],
  dance: [],
  fitness: [],
  content: [],
  goals: Array(12).fill(""),
  challenge: null,
  nutritionProfile: null,
});
let data;
try {
  data = { ...blankData(), ...JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}") };
} catch {
  data = blankData();
}
let activePage = "overview";
let weekOffsets = {};
let openStudyDay = null;
let openChallengeDay = null;

const pageContent = document.getElementById("page-content");
document.getElementById("today-label").textContent = new Intl.DateTimeFormat(undefined, { weekday: "long", month: "long", day: "numeric", year: "numeric" }).format(new Date());
document.querySelectorAll(".nav-link, .brand").forEach((item) => item.addEventListener("click", () => navigate(item.dataset.page)));
document.getElementById("go-today").addEventListener("click", () => {
  if (activePage === "goals") weekOffsets.goals = 0;
  else weekOffsets[activePage] = 0;
  render();
});

function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function navigate(page) {
  activePage = page;
  openStudyDay = null;
  document.querySelectorAll(".nav-link").forEach((button) => button.classList.toggle("active", button.dataset.page === page));
  render();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function escapeHTML(value = "") {
  return String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
}

function pageHeading(eyebrow, title, subtitle, actions = "") {
  return `<div class="page-heading"><div><div class="eyebrow">${eyebrow}</div><h1>${title}</h1><p class="page-subtitle">${subtitle}</p></div>${actions ? `<div class="heading-actions">${actions}</div>` : ""}</div>`;
}

function dateBadgeLabel(date) {
  return date === todayISO() ? "TODAY" : new Intl.DateTimeFormat(undefined, { dateStyle: "medium" }).format(dateFromISO(date));
}

function allDates(entries) {
  return new Set(entries.map((entry) => entry.date));
}

function currentStreak(entries) {
  const completed = allDates(entries);
  let date = dateFromISO(todayISO());
  if (!completed.has(isoFromDate(date))) date.setDate(date.getDate() - 1);
  let streak = 0;
  while (completed.has(isoFromDate(date))) {
    streak += 1;
    date.setDate(date.getDate() - 1);
  }
  return streak;
}

function streakBoard(section, entries, opts = {}) {
  const offset = weekOffsets[section] || 0;
  const today = dateFromISO(todayISO());
  const weekStart = new Date(today);
  weekStart.setDate(today.getDate() - today.getDay() + offset * 7);
  const completed = allDates(entries);
  const days = Array.from({ length: 7 }, (_, index) => {
    const date = new Date(weekStart);
    date.setDate(weekStart.getDate() + index);
    const iso = isoFromDate(date);
    const isDone = completed.has(iso);
    const isToday = iso === todayISO();
    const label = new Intl.DateTimeFormat(undefined, { weekday: "short" }).format(date);
    const day = date.getDate();
    return `<button class="day-card ${isDone ? "done" : ""} ${isToday ? "today" : ""}" data-open-date="${iso}" data-section="${section}" aria-label="${label} ${day}${isDone ? ", completed" : ""}">
      <span class="day-name">${label}</span><span class="day-number">${day}</span><span class="day-state">${isDone ? "✓ done" : "·"}</span>
    </button>`;
  }).join("");
  const firstDay = new Date(weekStart);
  const sunday = new Date(weekStart);
  sunday.setDate(sunday.getDate() + 6);
  const range = `${new Intl.DateTimeFormat(undefined, { month: "short", day: "numeric" }).format(firstDay)} – ${new Intl.DateTimeFormat(undefined, { month: "short", day: "numeric" }).format(sunday)}`;
  return `<div class="week-header"><h2>${opts.label || "Your streak board"} <span class="muted">· ${range}</span></h2>
    <div class="week-controls"><button data-week="-1" data-section="${section}" aria-label="Previous 7 days" ${offset <= -52 ? "disabled" : ""}>‹</button><button data-week="1" data-section="${section}" aria-label="Next 7 days" ${offset >= 52 ? "disabled" : ""}>›</button></div></div>
    <div class="week-days">${days}</div>`;
}

function contributionBoard(entries, section, title = "Your contribution streak") {
  const end = dateFromISO(todayISO());
  const rangeStart = new Date(end);
  rangeStart.setDate(rangeStart.getDate() - 363);
  rangeStart.setDate(rangeStart.getDate() - rangeStart.getDay());
  const rangeEnd = new Date(end);
  rangeEnd.setDate(rangeEnd.getDate() + 6 - rangeEnd.getDay());
  const weekCount = Math.ceil((rangeEnd - rangeStart + 1) / (7 * 24 * 60 * 60 * 1000));
  const dailyCounts = new Map();
  entries.forEach((entry) => dailyCounts.set(entry.date, (dailyCounts.get(entry.date) || 0) + 1));
  const weeks = [];
  const monthLabels = [];
  let previousMonth = -1;
  for (let weekIndex = 0; weekIndex < weekCount; weekIndex += 1) {
    const weekStart = new Date(rangeStart);
    weekStart.setDate(rangeStart.getDate() + weekIndex * 7);
    const weekCells = [];
    for (let weekday = 0; weekday < 7; weekday += 1) {
      const date = new Date(weekStart);
      date.setDate(weekStart.getDate() + weekday);
      const iso = isoFromDate(date);
      const count = dailyCounts.get(iso) || 0;
      const inRange = date >= rangeStart && date <= end;
      const level = count === 0 ? 0 : count >= 4 ? 4 : count;
      const label = new Intl.DateTimeFormat(undefined, { dateStyle: "medium" }).format(date);
      const cell = inRange && section !== "overview"
        ? `<button class="heatmap-day level-${level}" data-open-date="${iso}" data-section="${section}" title="${label}: ${count} ${count === 1 ? "check-in" : "check-ins"}" aria-label="${label}: ${count} ${count === 1 ? "check-in" : "check-ins"}"></button>`
        : `<span class="heatmap-day level-${inRange ? level : "empty"}" title="${label}: ${count} ${count === 1 ? "check-in" : "check-ins"}" aria-label="${label}: ${count} ${count === 1 ? "check-in" : "check-ins"}"></span>`;
      weekCells.push(cell);
    }
    weeks.push(`<div class="heatmap-week">${weekCells.join("")}</div>`);
    const month = weekStart.getMonth();
    monthLabels.push(month !== previousMonth
      ? `<span class="heatmap-month" style="grid-column:${weekIndex + 1}">${new Intl.DateTimeFormat(undefined, { month: "short" }).format(weekStart)}</span>`
      : "");
    previousMonth = month;
  }
  const activeDays = [...dailyCounts.keys()].filter((date) => date >= isoFromDate(rangeStart) && date <= todayISO()).length;
  return `<section class="panel contribution-panel"><div class="panel-title"><div><h2>${title}</h2><span class="muted">${activeDays} active ${activeDays === 1 ? "day" : "days"} in the past year</span></div></div>
    <div class="heatmap-scroll"><div class="heatmap-graph" style="--heatmap-weeks:${weekCount}">
      <div class="heatmap-months">${monthLabels.join("")}</div>
      <div class="heatmap-body"><div class="heatmap-weekdays"><span>Sun</span><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span></div><div class="heatmap-weeks">${weeks.join("")}</div></div>
    </div></div>
    <div class="heatmap-legend"><span>Less</span><i class="level-0"></i><i class="level-1"></i><i class="level-2"></i><i class="level-3"></i><i class="level-4"></i><span>More</span></div>
  </section>`;
}

function challengeContributionBoard(challenge) {
  const completed = challenge?.completed || [];
  const cells = Array.from({ length: 21 }, (_, index) => {
    const day = index + 1;
    const entry = completed.find((item) => item.day === day);
    return `<button class="challenge-cell ${entry ? "level-3" : "level-0"} ${openChallengeDay === day ? "selected" : ""}" data-challenge-day="${day}" ${challenge ? "" : "disabled"} title="Day ${day}${entry ? `: ${escapeHTML(entry.note || "completed")}` : ": not checked in"}" aria-label="Challenge day ${day}${entry ? ", completed" : ""}"><span>${day}</span></button>`;
  }).join("");
  return `<div class="challenge-heatmap">${cells}</div>`;
}

function bindWeekControls() {
  document.querySelectorAll("[data-week]").forEach((button) => button.addEventListener("click", () => {
    const section = button.dataset.section;
    weekOffsets[section] = (weekOffsets[section] || 0) + Number(button.dataset.week);
    render();
  }));
  document.querySelectorAll("[data-open-date]").forEach((button) => button.addEventListener("click", () => {
    const section = button.dataset.section;
    const date = button.dataset.openDate;
    if (section === "study" || section === "leetcode") {
      openStudyDay = openStudyDay === date ? null : date;
      render();
      return;
    }
    const dateInput = document.querySelector(`[data-date-input="${section}"]`);
    if (dateInput) {
      dateInput.value = date;
      const dateBadge = document.querySelector(`[data-date-badge="${section}"]`);
      if (dateBadge) dateBadge.textContent = dateBadgeLabel(date);
      const form = section === "fitness" ? document.getElementById("fitness-form") : document.querySelector(`[data-entry-form="${section}"]`);
      form?.scrollIntoView({ behavior: "smooth", block: "center" });
      form?.querySelector("textarea")?.focus({ preventScroll: true });
    }
  }));
  document.querySelectorAll("[data-date-input]").forEach((input) => input.addEventListener("change", () => {
    const dateBadge = document.querySelector(`[data-date-badge="${input.dataset.dateInput}"]`);
    if (dateBadge) dateBadge.textContent = dateBadgeLabel(input.value);
  }));
}

function entryList(entries, section) {
  if (!entries.length) return `<div class="empty-state">No entries yet. Your first small step goes right here.</div>`;
  return `<div class="log-list">${[...entries].sort((a, b) => b.date.localeCompare(a.date)).map((entry) => `
    <article class="log-item"><div class="log-item-top"><div><strong>${new Intl.DateTimeFormat(undefined, { dateStyle: "medium" }).format(dateFromISO(entry.date))}</strong>${entry.title ? ` <span class="tag">${escapeHTML(entry.title)}</span>` : ""}</div><button class="log-remove" data-remove="${section}" data-id="${entry.id}" title="Delete entry" aria-label="Delete entry">×</button></div>
      ${entry.platform ? `<span class="tag">${escapeHTML(entry.platform)}</span>` : ""}${entry.format ? `<span class="tag">${escapeHTML(entry.format)}</span>` : ""}<p>${escapeHTML(entry.text)}</p>${entry.videoId ? `<video class="video-preview" data-video-id="${escapeHTML(entry.videoId)}" controls aria-label="Practice video"></video>` : ""}${entry.resources?.length ? `<div class="resource-list">${entry.resources.map((item) => `<a class="resource-link" href="${escapeHTML(item.url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(item.label || item.url)} <small>↗</small></a>`).join("")}</div>` : ""}
    </article>`).join("")}</div>`;
}

function openVideoDatabase() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open("daylight-tracker-media", 1);
    request.onupgradeneeded = () => request.result.createObjectStore("videos");
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error || new Error("Unable to open local video storage."));
  });
}

async function storeVideo(id, file) {
  const db = await openVideoDatabase();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction("videos", "readwrite");
    transaction.objectStore("videos").put(file, id);
    transaction.oncomplete = () => { db.close(); resolve(); };
    transaction.onerror = () => { db.close(); reject(transaction.error || new Error("Unable to save the video locally.")); };
    transaction.onabort = () => { db.close(); reject(transaction.error || new Error("Video storage was interrupted.")); };
  });
}

async function loadStoredVideos() {
  const videos = document.querySelectorAll("video[data-video-id]");
  if (!videos.length) return;
  try {
    const db = await openVideoDatabase();
    await Promise.all(Array.from(videos, (video) => new Promise((resolve, reject) => {
      const request = db.transaction("videos", "readonly").objectStore("videos").get(video.dataset.videoId);
      request.onsuccess = () => {
        if (request.result) {
          video.src = URL.createObjectURL(request.result);
          video.addEventListener("emptied", () => URL.revokeObjectURL(video.src), { once: true });
        }
        resolve();
      };
      request.onerror = () => reject(request.error || new Error("Unable to load the saved video."));
    })));
    db.close();
  } catch (error) {
    console.error(error);
    toast("Could not load a saved video from this device.");
  }
}

function bindDeletes() {
  document.querySelectorAll("[data-remove]").forEach((button) => button.addEventListener("click", () => {
    const { remove, id } = button.dataset;
    data[remove] = data[remove].filter((entry) => entry.id !== id);
    save();
    render();
    toast("Entry removed.");
  }));
}

function toast(message) {
  document.querySelector(".toast")?.remove();
  const element = document.createElement("div");
  element.className = "toast";
  element.textContent = message;
  document.body.append(element);
  setTimeout(() => element.remove(), 2300);
}

function renderOverview() {
  const areas = [
    ["spirituality", "☼", "Spirituality", "A moment to feel grounded"],
    ["study", "▤", "Study", "What are you learning?"],
    ["music", "♫", "Music", "Practice, one day at a time"],
    ["dance", "◌", "Dance", "Capture your movement"],
    ["content", "✎", "Content creation", "Ideas, drafts and finished work"],
    ["fitness", "↗", "Fitness", "Fuel, move, feel good"],
    ["goals", "✳", "2027 goals", "A 21-day focus challenge"],
  ];
  const totalEntries = ["spirituality", "study", "music", "dance", "content", "fitness"].reduce((total, key) => total + data[key].length, 0);
  const best = Math.max(0, ...["spirituality", "study", "music", "dance", "content", "fitness"].map((key) => currentStreak(data[key])));
  const challengeDays = data.challenge ? data.challenge.completed.length : 0;
  const allEntries = ["spirituality", "study", "music", "dance", "content", "fitness"].flatMap((key) => data[key]);
  pageContent.innerHTML = `
    <section class="hero"><div class="hero-copy"><div class="eyebrow">A GENTLER WAY TO GROW</div><h1>Make today count.</h1><p>A little progress in the things that matter to you. Keep your own rhythm, and let the days add up.</p></div><div class="hero-quote">“You don't have to see the whole staircase, just take the first step.”</div></section>
    <div class="stats-grid">
      <div class="stat-card"><span class="stat-icon">✦</span><div><span class="stat-value">${totalEntries}</span><span class="stat-label">moments recorded</span></div></div>
      <div class="stat-card"><span class="stat-icon">☼</span><div><span class="stat-value">${best} day${best === 1 ? "" : "s"}</span><span class="stat-label">longest current streak</span></div></div>
      <div class="stat-card"><span class="stat-icon">♫</span><div><span class="stat-value">${data.music.length}</span><span class="stat-label">music practice days</span></div></div>
      <div class="stat-card"><span class="stat-icon">✳</span><div><span class="stat-value">${challengeDays}/21</span><span class="stat-label">2027 challenge days</span></div></div>
    </div>
    <div class="overview-grid">
      <section class="panel"><div class="panel-title"><h2>Your spaces</h2><span class="muted">Pick up where you left off</span></div><div class="area-list">${areas.map(([id, icon, name, desc]) => `<button class="area-card" data-go="${id}"><span class="area-symbol">${icon}</span><span><strong>${name}</strong><small>${desc}</small></span></button>`).join("")}</div></section>
      <section class="panel"><div class="panel-title"><h2>One day at a time</h2></div><div class="streak-hero"><span class="streak-fire">✦</span><div><strong>${totalEntries ? "You're showing up" : "Your story starts today"}</strong><span>${totalEntries ? "Every entry is a little promise kept." : "Choose a space and record your first moment."}</span></div></div><p class="hint">Your notes stay saved in this browser on this device.</p></section>
    </div>
    <div style="margin-top:16px">${contributionBoard(allEntries, "overview", "Your year in moments")}</div>`;
  document.querySelectorAll("[data-go]").forEach((button) => button.addEventListener("click", () => navigate(button.dataset.go)));
}

function renderDailySection(section) {
  const meta = PAGE_META[section];
  const entries = data[section];
  const formFields = section === "study" ? `
    <div class="field full"><label for="entry-title">Day / topic</label><input id="entry-title" name="title" placeholder="e.g. Day 1 · JavaScript basics" /></div>
    <div class="field full"><label for="entry-text">What did you learn?</label><textarea id="entry-text" name="text" required placeholder="Write down your notes, takeaways, or what you want to revisit..."></textarea></div>
    <div class="field full"><label for="entry-resources">Learning resource links <span class="muted">(one URL per line)</span></label><textarea id="entry-resources" name="resources" placeholder="https://..."></textarea></div>`
    : section === "dance" ? `
    <div class="field"><label for="entry-title">Dance / style</label><input id="entry-title" name="title" placeholder="e.g. Day 1 · Hip-hop basics" /></div>
    <div class="field"><label for="dance-video">Practice video <span class="muted">(saved on this device)</span></label><input id="dance-video" name="video" type="file" accept="video/*" /></div>
    <div class="field full"><label for="entry-text">What did you practice?</label><textarea id="entry-text" name="text" required placeholder="Moves, combinations, what felt good, what to try next..."></textarea></div>`
    : section === "content" ? `
    <div class="field full"><label for="entry-title">Content title or idea</label><input id="entry-title" name="title" required placeholder="e.g. A day in my creative process" /></div>
    <div class="field"><label for="content-platform">Platform</label><select id="content-platform" name="platform"><option>Instagram</option><option>YouTube</option><option>TikTok</option><option>Blog / website</option><option>Other</option></select></div>
    <div class="field"><label for="content-format">Format</label><select id="content-format" name="format"><option>Idea</option><option>Script / draft</option><option>Short video</option><option>Long video</option><option>Photo / carousel</option><option>Blog post</option><option>Published</option></select></div>
    <div class="field full"><label for="entry-text">Draft, script, caption or notes</label><textarea id="entry-text" name="text" required placeholder="Write your idea, outline, caption, or what you created today..."></textarea></div>
    <div class="field full"><label for="content-link">Published content or reference link <span class="muted">(optional)</span></label><input id="content-link" name="resources" type="url" placeholder="https://..." /></div>`
    : `<div class="field full"><label for="entry-text">What did you do today?</label><textarea id="entry-text" name="text" required placeholder="${section === "spirituality" ? "Prayer, meditation, reading, gratitude, or a quiet moment..." : "Instrument, exercise, song, or something you practiced..."}"></textarea></div>`;
  const selectStudy = section === "study" ? `<div class="subsection"><div class="panel-title"><h3>LeetCode practice</h3></div><form id="leetcode-form"><div class="form-grid"><div class="field"><label for="lc-question">Question</label><input id="lc-question" name="title" required placeholder="e.g. Two Sum" /></div><div class="field"><label for="lc-link">Question link</label><input id="lc-link" name="url" type="url" required placeholder="https://leetcode.com/problems/..." /></div></div><div class="form-actions"><button class="btn small" type="submit">Add question +</button></div></form><div class="resource-list">${(data.leetcode || []).length ? data.leetcode.map((item) => `<div class="resource-row"><a class="resource-link" href="${escapeHTML(item.url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(item.title)} <small>↗</small></a><button class="log-remove" data-remove="leetcode" data-id="${item.id}" aria-label="Delete LeetCode question">×</button></div>`).join("") : `<div class="empty-state">Save LeetCode links here as you go.</div>`}</div></div>` : "";
  const studyDay = section === "study" && openStudyDay;
  const studyEntriesForDay = studyDay ? entries.filter((entry) => entry.date === studyDay) : [];
  const leetcodeForDay = studyDay ? (data.leetcode || []).filter((item) => item.date === studyDay) : [];
  pageContent.innerHTML = `
    ${pageHeading(meta.eyebrow, meta.title, meta.subtitle)}
    <section class="panel">${streakBoard(section, entries)}</section>
    <div style="margin-top:14px">${contributionBoard(entries, section, `${meta.title} contribution streak`)}</div>
    ${section === "study" ? `<section class="panel" style="margin-top:14px">${streakBoard("leetcode", data.leetcode || [], { label: `LeetCode streak · ${currentStreak(data.leetcode || [])} day${currentStreak(data.leetcode || []) === 1 ? "" : "s"}` })}</section><div style="margin-top:14px">${contributionBoard(data.leetcode || [], "leetcode", "LeetCode contribution streak")}</div>` : ""}
    ${studyDay ? `<section class="panel" style="margin-top:14px"><div class="panel-title"><h2>${new Intl.DateTimeFormat(undefined, { dateStyle: "full" }).format(dateFromISO(studyDay))}</h2><button class="btn secondary small" id="close-study-day">Close</button></div>
      ${studyEntriesForDay.length ? studyEntriesForDay.map((entry) => `<article class="log-item"><div class="log-item-top"><strong>${escapeHTML(entry.title || "Learning notes")}</strong><button class="log-remove" data-remove="study" data-id="${entry.id}" aria-label="Delete entry">×</button></div><p>${escapeHTML(entry.text)}</p>${entry.resources?.length ? `<div class="resource-list">${entry.resources.map((item) => `<a class="resource-link" href="${escapeHTML(item.url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(item.label)} <small>↗</small></a>`).join("")}</div>` : ""}</article>`).join("") : `<div class="empty-state">Nothing logged for this day yet. Add your learning notes below.</div>`}
      <div class="subsection"><div class="panel-title"><h3>LeetCode for this day</h3></div><form id="leetcode-form"><div class="form-grid"><div class="field"><label for="lc-question">Question</label><input id="lc-question" name="title" required placeholder="e.g. Two Sum" /></div><div class="field"><label for="lc-link">Question link</label><input id="lc-link" name="url" type="url" required placeholder="https://leetcode.com/problems/..." /></div></div><div class="form-actions"><button class="btn small" type="submit">Add question +</button></div></form><div class="resource-list">${leetcodeForDay.length ? leetcodeForDay.map((item) => `<div class="resource-row"><a class="resource-link" href="${escapeHTML(item.url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(item.title)} <small>↗</small></a><button class="log-remove" data-remove="leetcode" data-id="${item.id}" aria-label="Delete LeetCode question">×</button></div>`).join("") : `<div class="empty-state">No LeetCode links saved for this day yet.</div>`}</div></div>
    </section>` : ""}
    <div class="two-column" style="margin-top:16px">
      <section class="panel" id="entry-panel"><div class="panel-title"><h2>${section === "spirituality" ? "A moment for today" : section === "study" ? "Save what you learned" : section === "music" ? "Log your practice" : section === "content" ? "Save today's content" : "Log your dance"}</h2><span class="tag" data-date-badge="${section}">TODAY</span></div>
        <form id="entry-form" data-entry-form="${section}"><div class="form-grid">
          <div class="field"><label for="entry-date">Date</label><input id="entry-date" name="date" type="date" data-date-input="${section}" value="${todayISO()}" required /></div>
          ${section === "music" ? `<div class="field"><label for="entry-title">Instrument / lesson</label><input id="entry-title" name="title" placeholder="e.g. Guitar · chord changes" /></div>` : ""}
          ${formFields}
        </div><div class="form-actions"><button class="btn" type="submit">Save this day's progress <span>→</span></button></div></form>
        ${section === "study" && !studyDay ? selectStudy : ""}
      </section>
      <section class="panel"><div class="panel-title"><h2>Your journey</h2><div class="streak-hero" style="padding:6px 10px;gap:7px"><span class="streak-fire" style="font-size:16px">✦</span><strong style="font-size:15px">${currentStreak(entries)}</strong><span>day streak</span></div></div>${entryList(entries, section)}</section>
    </div>`;
  bindWeekControls();
  bindDeletes();
  document.getElementById("close-study-day")?.addEventListener("click", () => { openStudyDay = null; render(); });
  bindDailyForm(section);
  if (section === "dance") loadStoredVideos();
  if (section === "study" && studyDay) {
    const dateInput = document.getElementById("entry-date");
    if (dateInput) {
      dateInput.value = studyDay;
      const dateBadge = document.querySelector(`[data-date-badge="${section}"]`);
      if (dateBadge) dateBadge.textContent = dateBadgeLabel(studyDay);
    }
  }
}

function bindDailyForm(section) {
  const form = document.getElementById("entry-form");
  if (form) form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const formData = new FormData(form);
    const text = String(formData.get("text") || "").trim();
    if (!text) return;
    const resourceUrls = String(formData.get("resources") || "").split(/\n+/).map((url) => url.trim()).filter(Boolean);
    if (resourceUrls.some((url) => !/^https?:\/\//i.test(url))) {
      toast("Please use a full http:// or https:// URL for each resource.");
      return;
    }
    const resources = resourceUrls.map((url) => ({ label: url, url }));
    const entry = { id: crypto.randomUUID(), date: String(formData.get("date") || todayISO()), title: String(formData.get("title") || "").trim(), text, resources };
    if (section === "content") {
      entry.platform = String(formData.get("platform") || "").trim();
      entry.format = String(formData.get("format") || "").trim();
    }
    const file = formData.get("video");
    if (file instanceof File && file.size) {
      entry.videoName = file.name;
      entry.videoId = crypto.randomUUID();
      try {
        await storeVideo(entry.videoId, file);
      } catch (error) {
        console.error(error);
        toast("Could not save the video. Your entry was not added.");
        return;
      }
    }
    data[section].push(entry);
    save();
    form.reset();
    document.getElementById("entry-date").value = todayISO();
    render();
    toast(section === "content" ? "Content entry saved." : "Progress saved. Keep it up!");
  });
  const lcForm = document.getElementById("leetcode-form");
  if (lcForm) lcForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const values = new FormData(lcForm);
    if (!data.leetcode) data.leetcode = [];
    data.leetcode.push({ id: crypto.randomUUID(), title: String(values.get("title")).trim(), url: String(values.get("url")).trim(), date: openStudyDay || todayISO() });
    save();
    render();
    toast("LeetCode question saved.");
  });
}

const NUMBER_WORDS = { a: 1, an: 1, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, half: 0.5 };
const UNIT_ALIASES = {
  kg: "kg", kilogram: "kg", kilograms: "kg",
  g: "g", gram: "g", grams: "g",
  lb: "lb", lbs: "lb", pound: "lb", pounds: "lb", oz: "oz", ounce: "oz", ounces: "oz",
  ml: "ml", milliliter: "ml", milliliters: "ml", millilitre: "ml", millilitres: "ml",
  cup: "cup", cups: "cup", bowl: "bowl", bowls: "bowl",
  glass: "glass", glasses: "glass", scoop: "scoop", scoops: "scoop",
  slice: "slice", slices: "slice", piece: "piece", pieces: "piece", pc: "piece", pcs: "piece",
  egg: "egg", eggs: "egg", roti: "roti", rotis: "roti", chapati: "chapati", chapatis: "chapati",
  tablespoon: "tablespoon", tablespoons: "tablespoon", tbsp: "tbsp",
  spoon: "spoon", spoons: "spoon", teaspoon: "teaspoon", teaspoons: "teaspoon", tsp: "teaspoon",
  handful: "handful", handfuls: "handful", serving: "serving", servings: "serving",
  banana: "banana", bananas: "banana", plate: "plate", plates: "plate",
};

function parseFoodDescription(description) {
  const aliasCandidates = FOOD_CATALOG.flatMap((food) => food.aliases.map((alias) => ({ food, alias })))
    .sort((left, right) => right.alias.length - left.alias.length);
  const segments = description
    .replace(/\b(and|plus|with|on)\b/gi, ",")
    .split(/[,;\n&]+/)
    .map((segment) => segment.trim().replace(/^(?:(?:for|at)\s+)?(?:i\s+(?:ate|had|drank)|ate|had|drank|today|breakfast|lunch|dinner|snack)\s*:?\s*/i, "").trim())
    .filter(Boolean);
  const foods = [];
  const unrecognized = [];
  for (const segment of segments) {
    const match = aliasCandidates.find(({ alias }) => {
      const escaped = alias.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/\s+/g, "\\s+");
      return new RegExp(`(^|\\b)${escaped}(?=\\b|$)`, "i").test(segment);
    });
    if (!match) {
      unrecognized.push(segment);
      continue;
    }

    const quantityMatch = segment.match(/^\s*(\d+\s*\/\s*\d+|\d+(?:[.,]\d+)?|a|an|one|two|three|four|five|six|seven|eight|nine|ten|half)?\s*(kilograms?|kgs?|pounds?|lbs?|ounces?|oz|milliliters?|millilitres?|ml|cups?|bowls?|glass(?:es)?|scoops?|slices?|pieces?|pcs?|eggs?|rotis|chapatis?|tablespoons?|tbsp|teaspoons?|tsp|spoons?|handfuls?|servings?|bananas?|plates?|grams?|g)?\s*(?:of\s+)?/i);
    const amountToken = quantityMatch?.[1]?.toLowerCase();
    const quantity = amountToken
      ? NUMBER_WORDS[amountToken] || (amountToken.includes("/") ? amountToken.split("/").map(Number).reduce((numerator, denominator) => numerator / denominator) : Number(amountToken.replace(",", ".")))
      : 1;
    const unitToken = quantityMatch?.[2]?.toLowerCase();
    const unit = unitToken ? UNIT_ALIASES[unitToken] : null;
    const food = match.food;
    let grams;
    let portion;
    if (unit === "g" || unit === "kg" || unit === "lb" || unit === "oz") {
      const gramsPerUnit = unit === "kg" ? 1000 : unit === "lb" ? 453.592 : unit === "oz" ? 28.35 : 1;
      grams = quantity * gramsPerUnit;
      portion = `${grams} g`;
    } else {
      const unitGrams = unit ? food.units[unit] : food.servingGrams;
      if (!unitGrams) {
        unrecognized.push(`${segment} (portion unit not supported for ${food.name})`);
        continue;
      }
      grams = quantity * unitGrams;
      portion = `${quantity} ${unit || food.servingLabel}${quantity > 1 ? "s" : ""}${unit ? "" : " · assumed portion"}`;
    }
    const protein = grams * food.proteinPer100g / 100;
    const calories = grams * FOOD_CALORIES_PER_100G[food.name] / 100;
    foods.push({
      name: food.name,
      grams,
      portion,
      proteinPer100g: food.proteinPer100g,
      protein: Math.round(protein * 10) / 10,
      calories: Math.round(calories),
    });
  }
  return {
    foods,
    unrecognized,
    total: Math.round(foods.reduce((sum, food) => sum + food.protein, 0) * 10) / 10,
    totalCalories: foods.reduce((sum, food) => sum + food.calories, 0),
  };
}

function dailyProtein(foods = []) {
  return foods.reduce((total, food) => total + Number(food.protein ?? (Number(food.grams) * Number(food.proteinPer100g || 0) / 100)), 0);
}

function caloriesForFood(food) {
  if (Number.isFinite(Number(food.calories))) return Number(food.calories);
  const caloriesPer100g = food.caloriesPer100g ?? FOOD_CALORIES_PER_100G[food.name];
  return Number.isFinite(Number(caloriesPer100g)) ? Number(food.grams) * Number(caloriesPer100g) / 100 : null;
}

function calculateNutritionProfile(values) {
  const age = Number(values.get("age"));
  const sex = String(values.get("sex"));
  const weight = Number(values.get("weight"));
  const goalWeight = Number(values.get("goalWeight"));
  const height = Number(values.get("height"));
  const activity = Number(values.get("activity"));
  const heightM = height / 100;
  const currentBmi = weight / (heightM * heightM);
  const goalBmi = goalWeight / (heightM * heightM);
  const direction = goalWeight < weight - 0.5 ? "weight loss" : goalWeight > weight + 0.5 ? "weight gain" : "maintenance";
  const bmr = sex === "male"
    ? 10 * weight + 6.25 * height - 5 * age + 5
    : sex === "female" ? 10 * weight + 6.25 * height - 5 * age - 161 : null;
  const maintenanceCalories = bmr === null ? null : Math.round(bmr * activity);
  let targetCalories = null;
  let estimateNote = "";
  if (age < 18) estimateNote = "Calorie targets are not estimated for people under 18. Please ask a pediatric health professional.";
  else if (sex === "unspecified") estimateNote = "Choose a sex equation option to estimate calorie needs; BMI is still shown.";
  else if (direction === "weight loss" && (currentBmi < 18.5 || goalBmi < 18.5)) {
    estimateNote = "A weight-loss calorie target may not be appropriate with an adult BMI below 18.5. Please discuss your goal with a health professional.";
  } else {
    const adjustment = direction === "weight loss" ? -300 : direction === "weight gain" ? 200 : 0;
    targetCalories = Math.round(maintenanceCalories + adjustment);
    estimateNote = direction === "weight loss"
      ? "Estimated daily target uses a gradual 300 kcal reduction from estimated maintenance."
      : direction === "weight gain"
        ? "Estimated daily target uses a modest 200 kcal increase over estimated maintenance."
        : "Goal weight is close to current weight, so this uses estimated maintenance calories.";
  }
  return { age, sex, weight, goalWeight, height, activity, currentBmi, goalBmi, direction, bmr, maintenanceCalories, targetCalories, estimateNote };
}

function calorieComparison(totalCalories, targetCalories, isToday) {
  if (!Number.isFinite(targetCalories)) return "";
  const difference = Math.round(totalCalories - targetCalories);
  const timeframe = isToday ? "food total so far" : "food total for the day";
  if (Math.abs(difference) <= 100) return `<p class="calorie-comparison near">Your ${timeframe} is close to the estimated daily target (within about 100 kcal).</p>`;
  const relation = difference > 0 ? "above" : "below";
  return `<p class="calorie-comparison ${difference > 0 ? "over" : "under"}">Your ${timeframe} is ${Math.abs(difference)} kcal ${relation} the estimated daily target.</p>`;
}

function nutritionResultsMarkup(profile) {
  if (!profile) return `<p class="hint">Enter your details to estimate BMI, daily energy needs, and a goal-based calorie target.</p>`;
  const currentCategory = profile.age < 18 ? "Adult categories don't apply" : profile.currentBmi < 18.5 ? "Below typical adult range" : profile.currentBmi < 25 ? "Typical adult range" : profile.currentBmi < 30 ? "Above typical adult range" : "High adult BMI range";
  const targetValue = Number.isFinite(profile.targetCalories) ? `${profile.targetCalories.toLocaleString()} kcal` : "Not estimated";
  const proteinRange = profile.age < 18 ? "Ask a clinician" : `${Math.round(profile.weight * (profile.activity >= 1.6 ? 1.2 : .8))}–${Math.round(profile.weight * (profile.activity >= 1.6 ? 2 : 1.2))} g`;
  return `<div class="calc-result"><div class="result-box"><strong>${profile.currentBmi.toFixed(1)}</strong><span>Current BMI · ${currentCategory}</span></div>  <div class="result-box"><strong>${profile.goalBmi.toFixed(1)}</strong><span>Goal-weight BMI</span></div>
    ${profile.age >= 18 && Number.isFinite(profile.maintenanceCalories) ? `<div class="result-box"><strong>${profile.maintenanceCalories.toLocaleString()} kcal</strong><span>Estimated maintenance</span></div>` : ""}
    <div class="result-box calorie-target-box"><strong>${targetValue}</strong><span>Estimated daily calorie target · ${escapeHTML(profile.direction)}</span></div></div>
    <div class="result-box protein-guide-box"><strong>${proteinRange}</strong><span>Estimated daily protein guide</span></div>
    <p class="hint">${escapeHTML(profile.estimateNote)}</p>`;
}

function profileValue(key) {
  const value = data.nutritionProfile?.[key];
  return value === undefined || value === null ? "" : escapeHTML(value);
}

function proteinPreviewMarkup(result, hasInput) {
  if (!hasInput) return `<div class="food-preview-empty">Start typing your meal. Protein estimates will show here.</div>`;
  const recognized = result.foods.length
    ? `<ul class="food-preview-list">${result.foods.map((food) => `<li><span><strong>${escapeHTML(food.name)}</strong><small>${escapeHTML(food.portion)} · ${Math.round(food.grams)} g</small></span><b>${food.protein.toFixed(1)} g protein · ${food.calories} kcal</b></li>`).join("")}</ul>`
    : "";
  const unmatched = result.unrecognized.length
    ? `<div class="food-warning"><strong>Couldn't match:</strong> ${result.unrecognized.map(escapeHTML).join(", ")}. I can estimate common foods like eggs, milk, chicken, paneer, dal, rice, roti, idli, dosa, and fruit. Try a simpler name or split the meal into separate foods. Fix unmatched items before saving.</div>`
    : "";
  return `${recognized}${unmatched}<div class="food-total-preview"><span>Estimated total<br /><small>${result.total.toFixed(1)} g protein</small></span><strong>${result.totalCalories} kcal</strong></div>`;
}

function renderFitness() {
  const entries = data.fitness;
  const profile = data.nutritionProfile;
  const gymEntries = entries.filter((entry) => entry.gym === "yes");
  const days = new Map();
  entries.forEach((entry) => {
    if (!days.has(entry.date)) days.set(entry.date, { date: entry.date, foods: [], notes: [], gym: null });
    const day = days.get(entry.date);
    if (entry.foods?.length) day.foods.push(...entry.foods);
    if (entry.text) day.notes.push(entry.text);
    if (entry.gym) day.gym = entry.gym;
  });
  const dailyCards = [...days.values()].sort((a, b) => b.date.localeCompare(a.date)).map((day) => {
    const total = dailyProtein(day.foods);
    const hasCalories = day.foods.length > 0 && day.foods.every((food) => caloriesForFood(food) !== null);
    const totalCalories = hasCalories ? Math.round(day.foods.reduce((sum, food) => sum + caloriesForFood(food), 0)) : null;
    const foodList = day.foods.length
      ? `<ul class="protein-food-list">${day.foods.map((food) => `<li><span>${escapeHTML(food.name)} · ${escapeHTML(food.portion || `${Number(food.grams)} g`)}</span><strong>${Number(food.protein ?? (Number(food.grams) * Number(food.proteinPer100g || 0) / 100)).toFixed(1)} g protein · ${caloriesForFood(food) === null ? "—" : Math.round(caloriesForFood(food))} kcal</strong></li>`).join("")}</ul>`
      : `<div class="empty-state">No portion-based protein estimate saved for this day yet.</div>`;
    const calorieTarget = data.nutritionProfile?.targetCalories;
    return `<article class="protein-day"><div class="protein-day-header"><div><strong>${new Intl.DateTimeFormat(undefined, { dateStyle: "medium" }).format(dateFromISO(day.date))}</strong><span class="tag">${day.gym === "yes" ? "MOVEMENT" : day.gym === "no" ? "REST DAY" : "FOOD LOG"}</span></div></div>
      <div class="nutrition-totals"><div><strong>${total.toFixed(1)} g</strong><span>estimated protein</span></div><div><strong>${totalCalories === null ? "—" : `${totalCalories.toLocaleString()} kcal`}</strong><span>estimated calories</span></div></div>
      ${hasCalories ? calorieComparison(totalCalories, calorieTarget, day.date === todayISO()) : ""}
      ${foodList}${day.notes.length ? `<p class="protein-notes">${escapeHTML(day.notes.join("\n"))}</p>` : ""}
      <button class="log-remove delete-fitness-day" data-date="${day.date}" aria-label="Delete ${day.date} food and movement log">Delete day</button>
    </article>`;
  }).join("");
  pageContent.innerHTML = `
    ${pageHeading("CARE FOR YOUR BODY", "Fitness", "Fuel your day, celebrate your movement, and take care of yourself.")}
    <section class="panel">${streakBoard("fitness", entries)}</section>
    <div style="margin-top:14px">${contributionBoard(entries, "fitness", "Fitness contribution streak")}</div>
    <div class="two-column" style="margin-top:16px">
      <div class="column-stack">
        <section class="panel"><div class="panel-title"><div><h2>Daily food & movement</h2><span class="muted">Log meals in plain language; see protein and calorie estimates live.</span></div><span class="tag" data-date-badge="fitness">TODAY</span></div>
          <form id="fitness-form"><div class="form-grid">
            <div class="field"><label for="fitness-date">Date</label><input id="fitness-date" name="date" type="date" data-date-input="fitness" value="${todayISO()}" required /></div>
            <div class="field"><label for="gym-done">Gym / movement</label><select id="gym-done" name="gym"><option value="none">Don't update movement</option><option value="yes">I moved today</option><option value="no">Rest day</option></select></div>
            <div class="field full"><label for="food-description">What did you eat or drink?</label><textarea id="food-description" name="foodDescription" placeholder="For example: 2 eggs, 1 cup milk, a bowl of dal, 2 rotis" aria-describedby="food-example"></textarea><div id="food-example" class="food-example">Use everyday names and amounts. I’ll estimate protein and calories and show the portion assumed when you don’t give one.</div><div id="food-preview" class="food-preview" aria-live="polite">${proteinPreviewMarkup({ foods: [], unrecognized: [], total: 0, totalCalories: 0 }, false)}</div></div>
          </div><p class="hint">Protein and calorie values are approximate averages for common foods and recipes, not exact label data. If a food can’t be matched, I’ll flag it instead of silently counting it as zero.</p><div class="form-actions"><button class="btn" type="submit">Save this meal →</button></div></form>
        </section>
        <section class="panel"><div class="panel-title"><div><h2>Daily nutrition gallery</h2><span class="muted">Meal totals compared with your saved daily calorie target</span></div><div class="streak-hero" style="padding:6px 10px;gap:7px"><span class="streak-fire" style="font-size:16px">✦</span><strong style="font-size:15px">${currentStreak(gymEntries)}</strong><span>gym streak</span></div></div>
          ${dailyCards ? `<div class="protein-gallery">${dailyCards}</div>` : `<div class="empty-state">Your food log and daily protein totals will appear here.</div>`}
        </section>
      </div>
      <section class="panel"><div class="panel-title"><h2>BMI & calorie goal</h2><span class="area-symbol">＋</span></div><p class="muted" style="font-size:11px;line-height:1.55">Estimate your calorie needs from your current and goal weight, height, age, sex option, and activity level.</p>
        <form id="health-form"><div class="form-grid">
          <div class="field"><label for="health-age">Age</label><input id="health-age" name="age" type="number" min="2" max="120" required placeholder="Years" value="${profileValue("age")}" /></div>
          <div class="field"><label for="health-sex">Sex equation option</label><select id="health-sex" name="sex"><option value="unspecified" ${data.nutritionProfile?.sex === "male" || data.nutritionProfile?.sex === "female" ? "" : "selected"}>Prefer not to say</option><option value="female" ${data.nutritionProfile?.sex === "female" ? "selected" : ""}>Female</option><option value="male" ${data.nutritionProfile?.sex === "male" ? "selected" : ""}>Male</option></select></div>
          <div class="field"><label for="health-weight">Current weight (kg)</label><input id="health-weight" name="weight" type="number" min="10" max="500" step=".1" required placeholder="kg" value="${profileValue("weight")}" /></div>
          <div class="field"><label for="health-goal-weight">Goal weight (kg)</label><input id="health-goal-weight" name="goalWeight" type="number" min="10" max="500" step=".1" required placeholder="kg" value="${profileValue("goalWeight")}" /></div>
          <div class="field"><label for="health-height">Height (cm)</label><input id="health-height" name="height" type="number" min="50" max="250" step=".1" required placeholder="cm" value="${profileValue("height")}" /></div>
          <div class="field"><label for="health-activity">Activity level</label><select id="health-activity" name="activity"><option value="1.2" ${data.nutritionProfile?.activity === 1.2 ? "selected" : ""}>Light / mostly resting</option><option value="1.4" ${!data.nutritionProfile || data.nutritionProfile.activity === 1.4 ? "selected" : ""}>Lightly active</option><option value="1.6" ${data.nutritionProfile?.activity === 1.6 ? "selected" : ""}>Moderately active</option><option value="1.8" ${data.nutritionProfile?.activity === 1.8 ? "selected" : ""}>Very active</option></select></div>
        </div><div class="form-actions"><button class="btn" type="submit">Calculate my guide</button></div></form>
        <div id="health-results">${nutritionResultsMarkup(data.nutritionProfile)}</div><p class="hint">The estimate uses the Mifflin–St Jeor equation for maintenance, with a modest 300 kcal reduction for weight loss or 200 kcal increase for weight gain. It’s a rough starting point, not medical advice. BMI is a screening measure, and food calories vary by recipe/brand. Please consult a health professional for individualized guidance, especially if under 18, pregnant, managing a medical condition, or considering major weight changes.</p>
      </section>
    </div>`;
  bindWeekControls();
  document.querySelectorAll(".delete-fitness-day").forEach((button) => button.addEventListener("click", () => {
    data.fitness = data.fitness.filter((entry) => entry.date !== button.dataset.date);
    save();
    renderFitness();
    toast("That day's food and movement log was deleted.");
  }));
  const foodDescription = document.getElementById("food-description");
  const foodPreview = document.getElementById("food-preview");
  const saveFoodButton = document.querySelector("#fitness-form button[type='submit']");
  const updateFoodPreview = () => {
    const description = foodDescription.value.trim();
    const result = parseFoodDescription(description);
    foodPreview.innerHTML = proteinPreviewMarkup(result, Boolean(description));
    saveFoodButton.disabled = description
      ? !result.foods.length || result.unrecognized.length > 0
      : document.getElementById("gym-done").value === "none";
  };
  foodDescription.addEventListener("input", updateFoodPreview);
  document.getElementById("gym-done").addEventListener("change", updateFoodPreview);
  updateFoodPreview();
  document.getElementById("fitness-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const values = new FormData(form);
    const description = String(values.get("foodDescription") || "").trim();
    const result = parseFoodDescription(description);
    if (description && (!result.foods.length || result.unrecognized.length)) {
      toast("Please update the unmatched food names before saving, so the protein total is clear.");
      return;
    }
    const foods = result.foods;
    const date = String(values.get("date"));
    const text = description;
    const gym = String(values.get("gym"));
    if (!foods.length && !text && gym === "none") {
      toast("Add a food, meal note, or movement update before saving.");
      return;
    }
    let day = data.fitness.find((entry) => entry.date === date);
    if (!day) {
      day = { id: crypto.randomUUID(), date, foods: [], text: "", gym: null };
      data.fitness.push(day);
    }
    day.foods = [...(day.foods || []), ...foods];
    day.text = [day.text, text].filter(Boolean).join("\n");
    if (gym !== "none") day.gym = gym;
    save();
    renderFitness();
    toast("Food and movement saved. Protein totals are updated.");
  });
  document.getElementById("health-form").addEventListener("submit", (event) => {
    event.preventDefault();
    data.nutritionProfile = calculateNutritionProfile(new FormData(event.currentTarget));
    save();
    renderFitness();
    toast("Your calorie and BMI estimates are saved on this device.");
  });
}

function renderGoals() {
  const goals = data.goals;
  const challenge = data.challenge;
  const completed = challenge?.completed || [];
  const challengeDay = Array.from({ length: 21 }, (_, index) => index + 1).find((day) => !completed.some((entry) => entry.day === day)) || 21;
  const openChallengeEntry = challenge?.completed.find((entry) => entry.day === openChallengeDay);
  pageContent.innerHTML = `
    ${pageHeading("A YEAR OF INTENTION", "Your 2027 goals", "Write down twelve things you want to move toward. Then let chance choose your 21-day focus.")}
    <div class="goal-grid">
      <section class="panel"><div class="panel-title"><h2>Your twelve goals</h2><span class="muted">You can edit these anytime</span></div>
        <form id="goals-form"><div class="form-grid">${goals.map((goal, index) => `<div class="field"><label for="goal-${index}">Goal ${String(index + 1).padStart(2, "0")}</label><input id="goal-${index}" name="goal-${index}" maxlength="140" placeholder="Something you hope to do..." value="${escapeHTML(goal)}" /></div>`).join("")}</div><div class="form-actions"><button class="btn" type="submit">Save my goals</button></div></form>
      </section>
      <div class="column-stack">
        <section class="panel"><div class="panel-title"><h2>21-day focus</h2><span class="tag">ONE GOAL, YOUR PACE</span></div>
          <div class="challenge-banner"><span class="eyebrow">${challenge ? "YOUR CHOSEN GOAL" : "READY WHEN YOU ARE"}</span><h2>${challenge ? escapeHTML(challenge.goal) : "Pick one goal to focus on"}</h2><p>${challenge ? "Build a little momentum each day. Tap a day below to add what you did." : "Once your goals are saved, let the wheel pick one for a small, meaningful challenge."}</p>
            ${challenge ? `<div class="challenge-progress"><span style="width:${Math.min(100, completed.length / 21 * 100)}%"></span></div><div class="progress-caption"><span>${completed.length} of 21 days checked in</span><span>${completed.length >= 21 ? "Challenge complete ✨" : `Next up: Day ${challengeDay}`}</span></div>` : ""}
          </div>
          <div class="form-actions" style="justify-content:flex-start"><button class="btn" id="pick-goal" ${goals.filter(Boolean).length === 0 ? "disabled title=\"Add at least one goal first\"" : ""}>${challenge ? "Pick a new random goal" : "✳ Pick a random goal"}</button>${challenge ? `<button class="btn secondary" id="clear-challenge">End challenge</button>` : ""}</div>
        </section>
        <section class="panel"><div class="panel-title"><div><h2>Your 21-day contribution board</h2><span class="muted">${challenge ? "Click any square to add or edit that day's check-in." : "Choose a goal to start filling in your 21-day board."}</span></div></div>${challengeContributionBoard(challenge)}</section>
        ${challenge ? `<section class="panel"><div class="panel-title"><h2>Your 21-day streak board</h2><span class="muted">Showing 7 days at a time</span></div>${challengeBoard(challenge)}<div class="empty-state" style="padding-bottom:0">Select a day to write a note. Completed days are shown in green.</div></section>
          ${openChallengeDay ? `<section class="panel"><div class="panel-title"><h2>Day ${openChallengeDay} check-in</h2><span class="tag">${openChallengeEntry ? "COMPLETED" : "YOUR NEXT STEP"}</span></div><p class="muted" style="font-size:11px">What did you do today to work toward “${escapeHTML(challenge.goal)}”?</p><form id="challenge-log-form"><div class="field"><label for="challenge-note">Your check-in</label><textarea id="challenge-note" name="note" required placeholder="Write a little about today's effort...">${escapeHTML(openChallengeEntry?.note || "")}</textarea></div><div class="form-actions"><button class="btn" type="submit">Save Day ${openChallengeDay}</button>${openChallengeEntry ? `<button class="btn secondary" type="button" id="remove-challenge-log">Remove check-in</button>` : ""}</div></form></section>` : ""}` : ""}
      </div>
    </div>`;
  document.getElementById("goals-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    data.goals = goals.map((_, index) => String(values.get(`goal-${index}`) || "").trim());
    if (data.challenge && !data.goals.includes(data.challenge.goal)) {
      data.challenge = null;
      openChallengeDay = null;
    }
    save();
    renderGoals();
    toast("Your 2027 goals are saved.");
  });
  document.getElementById("pick-goal").addEventListener("click", () => {
    const available = data.goals.filter(Boolean);
    if (!available.length) return;
    const goal = available[Math.floor(Math.random() * available.length)];
    data.challenge = { goal, completed: [] };
    weekOffsets.goals = 0;
    openChallengeDay = null;
    save();
    renderGoals();
    toast("Your 21-day focus is ready!");
  });
  document.getElementById("clear-challenge")?.addEventListener("click", () => {
    data.challenge = null;
    weekOffsets.goals = 0;
    openChallengeDay = null;
    save();
    renderGoals();
  });
  if (challenge) {
    document.querySelectorAll("[data-challenge-page]").forEach((button) => button.addEventListener("click", () => {
      weekOffsets.goals = Math.max(0, Math.min(2, (weekOffsets.goals || 0) + Number(button.dataset.challengePage)));
      renderGoals();
    }));
    document.querySelectorAll("[data-challenge-day]").forEach((button) => button.addEventListener("click", () => {
      openChallengeDay = Number(button.dataset.challengeDay);
      renderGoals();
    }));
    document.getElementById("challenge-log-form")?.addEventListener("submit", (event) => {
      event.preventDefault();
      const note = String(new FormData(event.currentTarget).get("note") || "").trim();
      if (!note || openChallengeDay === null) return;
      const existing = data.challenge.completed.find((day) => day.day === openChallengeDay);
      if (existing) { existing.note = note; existing.date = todayISO(); }
      else data.challenge.completed.push({ day: openChallengeDay, date: todayISO(), note });
      save();
      renderGoals();
      toast(`Day ${openChallengeDay} saved.`);
    });
    document.getElementById("remove-challenge-log")?.addEventListener("click", () => {
      data.challenge.completed = data.challenge.completed.filter((day) => day.day !== openChallengeDay);
      save();
      renderGoals();
      toast(`Day ${openChallengeDay} check-in removed.`);
    });
  }
}

function challengeBoard(challenge) {
  const offset = weekOffsets.goals || 0;
  const start = offset * 7 + 1;
  const end = Math.min(21, start + 6);
  const days = Array.from({ length: end - start + 1 }, (_, index) => {
    const number = start + index;
    const entry = challenge.completed.find((day) => day.day === number);
    return `<button class="day-card ${entry ? "done" : ""} ${openChallengeDay === number ? "selected" : ""}" data-challenge-day="${number}" aria-label="Challenge day ${number}${entry ? ", completed" : ""}"><span class="day-name">DAY</span><span class="day-number">${number}</span><span class="day-state">${entry ? "✓ done" : "·"}</span></button>`;
  }).join("");
  return `<div class="week-header"><h2>Challenge days ${start}–${end}</h2><div class="week-controls"><button data-challenge-page="-1" aria-label="Previous 7 days" ${offset <= 0 ? "disabled" : ""}>‹</button><button data-challenge-page="1" aria-label="Next 7 days" ${offset >= 2 ? "disabled" : ""}>›</button></div></div><div class="week-days">${days}</div>`;
}

function render() {
  if (activePage === "overview") return renderOverview();
  if (["spirituality", "study", "music", "dance", "content"].includes(activePage)) return renderDailySection(activePage);
  if (activePage === "fitness") return renderFitness();
  if (activePage === "goals") return renderGoals();
}

render();
