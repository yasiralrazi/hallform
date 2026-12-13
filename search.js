// ============================================================
// খোঁজার পাতা - JavaScript (সহজ ভাষায়, কমেন্টসহ)
// ============================================================

var KEY_STORE = "hallSearchKey";    // পাসওয়ার্ড শুধু এই ট্যাব খোলা থাকা পর্যন্ত মনে থাকবে
var THEME_KEY = "hallFormTheme";
var PHOTO_HEADER = "ছবির লিংক";
var PAGE_SIZE = 50;

var searchTimer = null;
var idleTimer = null;
var requestId = 0;        // পুরনো উত্তর যেন নতুনটাকে ঢেকে না দেয়
var currentLimit = PAGE_SIZE;
var currentJamayat = "";
var lastData = null;
var toastTimer = null;

var lockBox = document.getElementById("lockBox");
var searchBox = document.getElementById("searchBox");
var keyInput = document.getElementById("keyInput");
var keyError = document.getElementById("keyError");
var searchInput = document.getElementById("searchInput");
var searchInfo = document.getElementById("searchInfo");
var resultList = document.getElementById("resultList");
var chipRow = document.getElementById("chipRow");
var moreBtn = document.getElementById("moreBtn");
var csvBtn = document.getElementById("csvBtn");
var toast = document.getElementById("toast");

// ---------- ছোট সহায়ক ফাংশন ----------
function esc(text) {
  return String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function toBanglaDigits(text) {
  var bangla = "০১২৩৪৫৬৭৮৯";
  return String(text).replace(/[0-9]/g, function (d) { return bangla.charAt(Number(d)); });
}

function showToast(text) {
  toast.textContent = text;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () { toast.classList.remove("show"); }, 2600);
}

function getKey() {
  try { return sessionStorage.getItem(KEY_STORE) || ""; } catch (error) { return ""; }
}

function setKey(value) {
  try {
    if (value === "") { sessionStorage.removeItem(KEY_STORE); }
    else { sessionStorage.setItem(KEY_STORE, value); }
  } catch (error) { /* কিছু করার নেই */ }
}

// +88 সহ নম্বর বানানো (হোয়াটসঅ্যাপ লিংকের জন্য)
function waNumber(phone) {
  var d = String(phone).replace(/[^0-9]/g, "");
  if (d.indexOf("01") === 0) { return "880" + d.substring(1); }
  return d;
}

function isPhone(text) {
  return /^01[0-9]{9}$/.test(String(text));
}

// ---------- ডার্ক / লাইট মোড ----------
function setTheme(name) {
  document.documentElement.setAttribute("data-theme", name);
  document.getElementById("themeIcon").className = name === "dark" ? "fa-solid fa-sun" : "fa-solid fa-moon";
  try { localStorage.setItem(THEME_KEY, name); } catch (error) { /* কিছু করার নেই */ }
}

document.getElementById("themeBtn").addEventListener("click", function () {
  setTheme(document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark");
});

function loadTheme() {
  var saved = null;
  try { saved = localStorage.getItem(THEME_KEY); } catch (error) { saved = null; }
  if (saved !== "dark" && saved !== "light") {
    saved = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }
  setTheme(saved);
}

// ---------- নিষ্ক্রিয় থাকলে নিজে লক ----------
function resetIdle() {
  clearTimeout(idleTimer);
  var minutes = typeof SETTINGS !== "undefined" ? SETTINGS.idleLockMinutes : 15;
  if (!minutes || searchBox.style.display === "none") { return; }
  idleTimer = setTimeout(function () {
    resultList.innerHTML = "";
    showLock("অনেকক্ষণ ব্যবহার না হওয়ায় লক হয়েছে");
  }, minutes * 60 * 1000);
}
["click", "keydown", "touchstart", "mousemove"].forEach(function (name) {
  document.addEventListener(name, function () {
    if (searchBox.style.display !== "none") { resetIdle(); }
  }, { passive: true });
});

// ---------- খোঁজা (Search) ----------
function runSearch(keepLimit) {
  if (typeof SHEET_URL === "undefined" || SHEET_URL === "") {
    searchInfo.textContent = "config.js ফাইলে SHEET_URL বসান।";
    return;
  }
  if (!keepLimit) { currentLimit = PAGE_SIZE; }

  var myId = ++requestId;
  var url = SHEET_URL + "?key=" + encodeURIComponent(getKey()) +
    "&q=" + encodeURIComponent(searchInput.value.trim()) +
    "&limit=" + currentLimit +
    "&jamayat=" + encodeURIComponent(currentJamayat);

  searchInfo.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> খোঁজা হচ্ছে...';
  if (!lastData) { showSkeleton(); }

  fetch(url)
    .then(function (response) { return response.json(); })
    .then(function (data) {
      if (myId !== requestId) { return; }   // পুরনো উত্তর বাদ
      if (!data.ok) {
        showLock(data.error || "সমস্যা হয়েছে");
        return;
      }
      lastData = data;
      showResults(data);
    })
    .catch(function () {
      if (myId !== requestId) { return; }
      resultList.innerHTML = "";
      searchInfo.innerHTML = '<i class="fa-solid fa-wifi"></i> তথ্য আনা যায়নি। ইন্টারনেট ও SHEET_URL দেখুন।';
    });

  resetIdle();
}

function showSkeleton() {
  var html = "";
  for (var i = 0; i < 3; i++) {
    html += '<div class="result skeleton"><div class="sk-line w60"></div><div class="sk-line w40"></div></div>';
  }
  resultList.innerHTML = html;
}

// ---------- জামায়াত ফিল্টার চিপ ----------
function renderChips(data) {
  var stats = (data.stats && data.stats.jamayat) || {};
  var names = Object.keys(stats);
  var html = '<button type="button" class="chip' + (currentJamayat === "" ? " active" : "") + '" data-j="">সব <b>' + toBanglaDigits(data.total) + "</b></button>";
  for (var i = 0; i < names.length; i++) {
    html += '<button type="button" class="chip' + (currentJamayat === names[i] ? " active" : "") + '" data-j="' + esc(names[i]) + '">' +
      esc(names[i]) + " <b>" + toBanglaDigits(stats[names[i]]) + "</b></button>";
  }
  chipRow.innerHTML = html;
}

chipRow.addEventListener("click", function (event) {
  var chip = event.target.closest(".chip");
  if (!chip) { return; }
  currentJamayat = chip.getAttribute("data-j");
  runSearch(false);
});

// ---------- ফলাফল দেখানো ----------
function detailValue(key, value) {
  // ছবির লিংক: শুধু Google Drive এর https লিংক ক্লিকযোগ্য
  if (key === PHOTO_HEADER && /^https:\/\/(drive|docs)\.google\.com\//.test(value)) {
    return '<a href="' + esc(value) + '" target="_blank" rel="noopener noreferrer"><i class="fa-solid fa-image"></i> ছবি দেখুন</a>';
  }
  if (isPhone(value)) {
    return '<a href="tel:' + esc(value) + '">' + esc(value) + "</a>";
  }
  return esc(value);
}

function showResults(data) {
  var html = "";

  for (var i = 0; i < data.results.length; i++) {
    var item = data.results[i];
    var name = item["ছাত্রের নাম (বাংলায়)"] || item["ছাত্রের নাম (ইংরেজীতে)"] || "নাম নেই";
    var id = item["আইডি নং"] || "-";
    var jamayat = item["জামায়াত"] || "-";
    var phone = item["অভিভাবকের মোবাইল নং"] || item["পিতার মোবাইল নং (১)"] || "";
    var wa = item["অভিভাবকের হোয়াটসঅ্যাপ (WhatsApp) নম্বর"] || phone;
    var initial = String(name).charAt(0);

    html += '<article class="result">';
    html += '<div class="result-head" tabindex="0" role="button" aria-expanded="false">';
    html += '<span class="avatar">' + esc(initial) + "</span>";
    html += '<div class="result-main"><h3>' + esc(name) + "</h3>";
    html += '<p><i class="fa-solid fa-phone"></i> ' + esc(phone || "-") + " · জামায়াত: " + esc(jamayat) + "</p></div>";
    html += '<span class="badge">আইডি: ' + esc(id) + '</span><i class="fa-solid fa-chevron-down chev"></i></div>';

    html += '<div class="result-body">';
    if (isPhone(phone) || isPhone(wa)) {
      html += '<div class="result-actions">';
      if (isPhone(phone)) { html += '<a class="btn ghost small" href="tel:' + esc(phone) + '"><i class="fa-solid fa-phone"></i> কল</a>'; }
      if (isPhone(wa)) { html += '<a class="btn ghost small" target="_blank" rel="noopener noreferrer" href="https://wa.me/' + waNumber(wa) + '"><i class="fa-brands fa-whatsapp"></i> হোয়াটসঅ্যাপ</a>'; }
      html += '<button type="button" class="btn ghost small" data-copy="' + i + '"><i class="fa-regular fa-copy"></i> তথ্য কপি</button>';
      html += "</div>";
    } else {
      html += '<div class="result-actions"><button type="button" class="btn ghost small" data-copy="' + i + '"><i class="fa-regular fa-copy"></i> তথ্য কপি</button></div>';
    }
    var keys = Object.keys(item);
    for (var k = 0; k < keys.length; k++) {
      if (item[keys[k]] !== "") {
        html += '<div class="detail-row"><span>' + esc(keys[k]) + "</span><span>" + detailValue(keys[k], item[keys[k]]) + "</span></div>";
      }
    }
    html += "</div></article>";
  }

  if (data.results.length === 0) {
    html = '<div class="empty-state"><i class="fa-regular fa-face-meh"></i><p>কিছু পাওয়া যায়নি</p><small>অন্য বানানে বা শুধু নম্বর দিয়ে চেষ্টা করুন</small></div>';
  }
  resultList.innerHTML = html;
  renderChips(data);

  var matched = data.matched !== undefined ? data.matched : data.results.length;
  if (data.results.length === 0) {
    searchInfo.textContent = "কিছু পাওয়া যায়নি (মোট জমা: " + toBanglaDigits(data.total) + " জন)";
  } else {
    searchInfo.textContent = toBanglaDigits(matched) + " জন পাওয়া গেছে, " + toBanglaDigits(data.results.length) + " জন দেখানো হচ্ছে (মোট জমা: " + toBanglaDigits(data.total) + " জন)";
  }

  moreBtn.hidden = !(matched > data.results.length && currentLimit < 500);
  csvBtn.hidden = data.results.length === 0;
}

// কার্ডের মাথায় ক্লিক করলে বিস্তারিত খোলা/বন্ধ, কপি বাটন
function toggleCard(head) {
  var card = head.parentElement;
  card.classList.toggle("open");
  head.setAttribute("aria-expanded", card.classList.contains("open") ? "true" : "false");
}

resultList.addEventListener("click", function (event) {
  var copyBtn = event.target.closest("[data-copy]");
  if (copyBtn) {
    copyStudent(Number(copyBtn.getAttribute("data-copy")));
    return;
  }
  if (event.target.closest("a")) { return; }
  var head = event.target.closest(".result-head");
  if (head) { toggleCard(head); }
});
resultList.addEventListener("keydown", function (event) {
  if ((event.key === "Enter" || event.key === " ") && event.target.classList.contains("result-head")) {
    event.preventDefault();
    toggleCard(event.target);
  }
});

function copyStudent(index) {
  var item = lastData && lastData.results[index];
  if (!item) { return; }
  var lines = [];
  var keys = Object.keys(item);
  for (var i = 0; i < keys.length; i++) {
    if (item[keys[i]] !== "") { lines.push(keys[i] + ": " + item[keys[i]]); }
  }
  var text = lines.join("\n");
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(function () { showToast("তথ্য কপি হয়েছে"); });
  } else {
    showToast("এই ব্রাউজারে কপি সম্ভব নয়");
  }
}

moreBtn.addEventListener("click", function () {
  currentLimit = Math.min(currentLimit + PAGE_SIZE, 500);
  runSearch(true);
});

// ---------- CSV ডাউনলোড (Excel এ বাংলা ঠিক দেখাতে BOM সহ) ----------
function csvCell(text) {
  var t = String(text === undefined ? "" : text);
  // Excel এ সূত্র (formula) হিসেবে চলা ঠেকাতে
  if (/^[=+\-@]/.test(t) && !/^\+?[0-9]+$/.test(t)) { t = "'" + t; }
  return '"' + t.replace(/"/g, '""') + '"';
}

csvBtn.addEventListener("click", function () {
  if (!lastData || lastData.results.length === 0) { return; }
  var headers = [];
  var rows = lastData.results;
  for (var i = 0; i < rows.length; i++) {
    var ks = Object.keys(rows[i]);
    for (var k = 0; k < ks.length; k++) {
      if (headers.indexOf(ks[k]) === -1) { headers.push(ks[k]); }
    }
  }
  var lines = [headers.map(csvCell).join(",")];
  for (var r = 0; r < rows.length; r++) {
    var cells = [];
    for (var h = 0; h < headers.length; h++) { cells.push(csvCell(rows[r][headers[h]])); }
    lines.push(cells.join(","));
  }
  var blob = new Blob(["\uFEFF" + lines.join("\r\n")], { type: "text/csv;charset=utf-8" });
  var link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "students.csv";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(function () { URL.revokeObjectURL(link.href); }, 1000);
  showToast("CSV ডাউনলোড হচ্ছে");
});

// ---------- লক / আনলক ----------
function showSearch() {
  lockBox.style.display = "none";
  searchBox.style.display = "block";
  runSearch(false);
}

function showLock(message) {
  setKey("");
  lastData = null;
  currentJamayat = "";
  clearTimeout(idleTimer);
  searchBox.style.display = "none";
  lockBox.style.display = "block";
  keyError.textContent = message || "";
}

document.getElementById("unlockBtn").addEventListener("click", function () {
  if (keyInput.value.trim() === "") {
    keyError.textContent = "পাসওয়ার্ড লিখুন";
    return;
  }
  setKey(keyInput.value.trim());
  keyError.textContent = "";
  showSearch();
});

keyInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") { document.getElementById("unlockBtn").click(); }
});

document.getElementById("eyeBtn").addEventListener("click", function () {
  var show = keyInput.type === "password";
  keyInput.type = show ? "text" : "password";
  this.innerHTML = show ? '<i class="fa-solid fa-eye-slash"></i>' : '<i class="fa-solid fa-eye"></i>';
});

document.getElementById("lockBtn").addEventListener("click", function () {
  keyInput.value = "";
  searchInput.value = "";
  resultList.innerHTML = "";
  showLock("");
});

document.getElementById("searchBtn").addEventListener("click", function () { runSearch(false); });

// লিখতে লিখতেই খোঁজা (০.৪ সেকেন্ড থেমে)
searchInput.addEventListener("input", function () {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(function () { runSearch(false); }, 400);
});
searchInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    clearTimeout(searchTimer);
    runSearch(false);
  }
});

// ---------- শুরু ----------
loadTheme();
if (getKey() !== "") {
  showSearch();
}
