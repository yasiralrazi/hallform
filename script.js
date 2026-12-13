// ============================================================
// হল ফরম - JavaScript (সহজ ভাষায় লেখা, প্রতিটি ধাপে কমেন্ট আছে)
// ============================================================

// ---------- ১. ঘরের তালিকা (Field list) ----------
// id = ঘরের নাম, label = দেখানো লেখা (এটিই Google Sheet এর কলামের নাম হয়!)
// required: true মানে ঘরটি পূরণ করা আবশ্যক।
// kind: mobile / nid / birth / digits / email / dob - যাচাইয়ের ধরন।
// সতর্কতা: তথ্য জমা শুরুর পর label বদলালে শিটে নতুন কলাম তৈরি হবে।

var fieldGroups = [
  // ধাপ ১: ছাত্রের তথ্য
  [
    { id: "nameBn", label: "ছাত্রের নাম (বাংলায়)", icon: "fa-user", type: "text", required: true, wide: true },
    { id: "nameEn", label: "ছাত্রের নাম (ইংরেজীতে)", icon: "fa-language", type: "text", required: true, wide: true },
    { id: "studentId", label: "আইডি নং", icon: "fa-id-badge", type: "text", kind: "digits", numeric: true, hint: "নতুন ভর্তি হলে ফাঁকা রাখুন" },
    { id: "jamayat", label: "জামায়াত", icon: "fa-book-open", type: "select", required: true, options: ["সামেন", "তাসে", "আশের", "আলিম"] },
    { id: "department", label: "বিভাগ", icon: "fa-sitemap", type: "select", options: ["সাধারন", "বিজ্ঞান"] },
    { id: "branch", label: "শাখা", icon: "fa-code-branch", type: "select", options: ["আলিফ", "বা", "জ্বীম", "দাল", "হা", "ওয়াও"] },
    { id: "roll", label: "রোল", icon: "fa-hashtag", type: "text", kind: "digits", numeric: true },
    { id: "dob", label: "জন্ম তারিখ", icon: "fa-cake-candles", type: "date", kind: "dob", required: true },
    { id: "blood", label: "রক্তের গ্রুপ", icon: "fa-droplet", type: "select",
      options: ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"] },
    { id: "birthReg", label: "জন্ম নিবন্ধন নং (১৭ সংখ্যা)", icon: "fa-file-lines", type: "text", kind: "birth", numeric: true, hint: "জন্ম নিবন্ধন সনদের ১৭ সংখ্যার নম্বর" }
  ],
  // ধাপ ২: অভিভাবকের তথ্য
  [
    { id: "fatherBn", label: "পিতার নাম (বাংলায়)", icon: "fa-user-tie", type: "text" },
    { id: "fatherEn", label: "পিতার নাম (ইংরেজীতে)", icon: "fa-user-tie", type: "text" },
    { id: "fatherNid", label: "পিতার এনআইডি (NID)", icon: "fa-address-card", type: "text", kind: "nid", numeric: true, hint: "১০, ১৩ বা ১৭ সংখ্যা" },
    { id: "fatherEmail", label: "পিতার ই-মেইল (Email)", icon: "fa-envelope", type: "email", kind: "email" },
    { id: "motherBn", label: "মাতার নাম (বাংলায়)", icon: "fa-user", type: "text" },
    { id: "motherEn", label: "মাতার নাম (ইংরেজীতে)", icon: "fa-user", type: "text" },
    { id: "motherNid", label: "মাতার এনআইডি (NID)", icon: "fa-address-card", type: "text", kind: "nid", numeric: true, hint: "১০, ১৩ বা ১৭ সংখ্যা" },
    { id: "motherEmail", label: "মাতার ই-মেইল (Email)", icon: "fa-envelope", type: "email", kind: "email" },
    { id: "guardianEn", label: "পিতা মাতা ছাড়া অন্য অভিভাবকের নাম (ইংরেজীতে)", icon: "fa-user-shield", type: "text", wide: true },
    { id: "relation", label: "সম্পর্ক", icon: "fa-heart", type: "text" },
    { id: "guardianNid", label: "অভিভাবকের এনআইডি (NID)", icon: "fa-address-card", type: "text", kind: "nid", numeric: true },
    { id: "address", label: "স্থায়ী ঠিকানা (গ্রাম, ডাকঘর, উপজেলা, জেলা)", icon: "fa-location-dot", type: "text", wide: true }
  ],
  // ধাপ ৩: মোবাইল নম্বর
  [
    { id: "guardianMobile", label: "অভিভাবকের মোবাইল নং", icon: "fa-mobile-screen", type: "tel", kind: "mobile", required: true },
    { id: "whatsapp", label: "অভিভাবকের হোয়াটসঅ্যাপ (WhatsApp) নম্বর", icon: "fa-whatsapp fa-brands", type: "tel", kind: "mobile" },
    { id: "fatherMobile1", label: "পিতার মোবাইল নং (১)", icon: "fa-phone", type: "tel", kind: "mobile" },
    { id: "fatherMobile2", label: "পিতার মোবাইল নং (২)", icon: "fa-phone", type: "tel", kind: "mobile" },
    { id: "motherMobile1", label: "মাতার মোবাইল নং (১)", icon: "fa-phone", type: "tel", kind: "mobile" },
    { id: "motherMobile2", label: "মাতার মোবাইল নং (২)", icon: "fa-phone", type: "tel", kind: "mobile" },
    { id: "siblingMobile1", label: "বড় ভাই/বোনের মোবাইল নং (১)", icon: "fa-phone", type: "tel", kind: "mobile" },
    { id: "siblingMobile2", label: "বড় ভাই/বোনের মোবাইল নং (২)", icon: "fa-phone", type: "tel", kind: "mobile" }
  ]
];

var stepCaptions = ["ছাত্রের তথ্য", "অভিভাবকের তথ্য", "যোগাযোগ ও কাগজপত্র", "নিয়ম, অঙ্গীকার ও জমা"];
var sectionTitles = ["ছাত্রের তথ্য", "অভিভাবকের তথ্য", "মোবাইল নম্বর"];

// ---------- ২. দরকারি ভ্যারিয়েবল (Variables) ----------
var currentStep = 0;
var totalSteps = 4;
var DRAFT_KEY = "hallFormDraft";
var THEME_KEY = "hallFormTheme";
var INTRO_KEY = "hallFormIntroClosed";
var toastTimer = null;
var resetWaiting = false;
var photoData = "";       // সংকুচিত ছবি (data URL)
var refNo = "";           // রেফারেন্স নং
var submitted = false;    // জমা হয়ে গেছে কিনা (পরিবর্তন না হলে আবার জমা ঠেকাতে)
var sending = false;
var fieldById = {};

var form = document.getElementById("hallForm");
var steps = document.querySelectorAll(".step");
var stepDots = document.querySelectorAll(".step-dot");
var progressBar = document.getElementById("progressBar");
var progressWrap = document.getElementById("progressWrap");
var stepCaption = document.getElementById("stepCaption");
var prevBtn = document.getElementById("prevBtn");
var nextBtn = document.getElementById("nextBtn");
var submitBtn = document.getElementById("submitBtn");
var draftText = document.getElementById("draftText");
var toast = document.getElementById("toast");
var photoInput = document.getElementById("photo");
var photoBox = document.getElementById("photoBox");
var photoRemove = document.getElementById("photoRemove");
var photoHTML = photoBox.innerHTML;
var successModal = document.getElementById("successModal");

// ---------- ৩. সহায়ক ফাংশন (Helpers) ----------
function esc(text) {
  return String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function toEnglishDigits(text) {
  var bangla = "০১২৩৪৫৬৭৮৯";
  var result = "";
  for (var i = 0; i < text.length; i++) {
    var index = bangla.indexOf(text.charAt(i));
    result = result + (index === -1 ? text.charAt(i) : index);
  }
  return result;
}

function toBanglaDigits(text) {
  var bangla = "০১২৩৪৫৬৭৮৯";
  return String(text).replace(/[0-9]/g, function (d) {
    return bangla.charAt(Number(d));
  });
}

function todayISO() {
  var d = new Date();
  var m = String(d.getMonth() + 1);
  var day = String(d.getDate());
  return d.getFullYear() + "-" + (m.length < 2 ? "0" + m : m) + "-" + (day.length < 2 ? "0" + day : day);
}

// মোবাইল নম্বর পরিষ্কার: +88 / 88 বাদ, স্পেস ও ড্যাশ বাদ
function normalizeMobile(text) {
  var d = toEnglishDigits(text).replace(/[\s\-().]/g, "");
  if (d.indexOf("+88") === 0) { d = d.substring(3); }
  else if (d.indexOf("88") === 0 && d.length === 13) { d = d.substring(2); }
  return d;
}

// একটি ঘরের পরিষ্কার মান (শিট, প্রিন্ট ও সারসংক্ষেপে এটিই ব্যবহার হয়)
function cleanValue(field, raw) {
  var v = String(raw === undefined ? "" : raw).trim();
  if (v === "") { return ""; }
  if (field.kind === "mobile") { return normalizeMobile(v); }
  if (field.kind === "nid" || field.kind === "birth" || field.kind === "digits") {
    return toEnglishDigits(v).replace(/[\s\-]/g, "");
  }
  if (field.kind === "email") { return v.toLowerCase(); }
  return v;
}

function getValue(id) {
  var field = fieldById[id];
  var el = document.getElementById(id);
  if (!el) { return ""; }
  return field ? cleanValue(field, el.value) : el.value.trim();
}

function showToast(text) {
  toast.textContent = text;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () {
    toast.classList.remove("show");
  }, 3200);
}

function getAllFields() {
  var all = [];
  for (var g = 0; g < fieldGroups.length; g++) {
    for (var i = 0; i < fieldGroups[g].length; i++) {
      all.push(fieldGroups[g][i]);
    }
  }
  return all;
}

function makeRef() {
  var chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  var code = "";
  for (var i = 0; i < 5; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  var d = new Date();
  var yy = String(d.getFullYear()).slice(2);
  var mm = ("0" + (d.getMonth() + 1)).slice(-2);
  return "HF-" + yy + mm + "-" + code;
}

// ---------- ৪. ঘর তৈরি করা (Build the fields) ----------
function makeFieldHTML(field) {
  var html = "";
  var wideClass = field.wide ? " wide" : "";
  var star = field.required ? ' <span class="req" title="আবশ্যক">*</span>' : "";

  html += '<div class="field' + wideClass + '">';
  html += '<label for="' + field.id + '">' + field.label + star + "</label>";
  html += '<div class="input-wrap">';

  if (field.icon.indexOf("fa-brands") !== -1) {
    html += '<i class="' + field.icon + '"></i>';
  } else {
    html += '<i class="fa-solid ' + field.icon + '"></i>';
  }

  var common = ' id="' + field.id + '" aria-describedby="err-' + field.id + '"' + (field.required ? ' aria-required="true"' : "");

  if (field.type === "select") {
    html += "<select" + common + ">";
    html += '<option value="">-- বেছে নিন --</option>';
    for (var i = 0; i < field.options.length; i++) {
      html += "<option>" + field.options[i] + "</option>";
    }
    html += "</select>";
  } else {
    var extra = ' autocomplete="off"';
    if (field.kind === "mobile") {
      extra += ' placeholder="01XXXXXXXXX" inputmode="tel" maxlength="16"';
    } else if (field.numeric) {
      extra += ' inputmode="numeric" maxlength="20"';
    } else if (field.type === "email") {
      extra += ' inputmode="email" autocapitalize="off" placeholder="example@mail.com"';
    } else if (field.type === "date") {
      extra += ' max="' + todayISO() + '" min="1980-01-01"';
    } else {
      extra += ' maxlength="150"';
    }
    html += '<input type="' + field.type + '"' + common + extra + ">";
  }

  html += "</div>";
  if (field.hint) {
    html += '<small class="field-hint">' + field.hint + "</small>";
  }
  html += '<small class="error" id="err-' + field.id + '"></small>';
  html += "</div>";
  return html;
}

function buildAllFields() {
  for (var g = 0; g < fieldGroups.length; g++) {
    var container = document.getElementById("grid" + g);
    var html = "";
    for (var i = 0; i < fieldGroups[g].length; i++) {
      html += makeFieldHTML(fieldGroups[g][i]);
      fieldById[fieldGroups[g][i].id] = fieldGroups[g][i];
    }
    container.innerHTML = html;
  }
}

// ---------- ৫. যাচাই (Validation) ----------
function setError(id, text) {
  var input = document.getElementById(id);
  var errorBox = document.getElementById("err-" + id);
  if (errorBox) { errorBox.textContent = text; }
  if (input) {
    input.classList.remove("valid");
    if (text === "") {
      input.classList.remove("invalid");
      input.removeAttribute("aria-invalid");
    } else {
      input.classList.add("invalid");
      input.setAttribute("aria-invalid", "true");
    }
  }
}

function markValid(field, value) {
  if (value !== "") {
    document.getElementById(field.id).classList.add("valid");
  }
}

function validateField(field) {
  var input = document.getElementById(field.id);
  var value = cleanValue(field, input.value);

  if (value === "") {
    if (field.required) {
      setError(field.id, "এই ঘরটি পূরণ করা আবশ্যক");
      return false;
    }
    setError(field.id, "");
    return true;
  }

  if (field.kind === "mobile" && !/^01[0-9]{9}$/.test(value)) {
    setError(field.id, "০১ দিয়ে শুরু ১১ সংখ্যার নম্বর দিন");
    return false;
  }
  if (field.kind === "nid" && !/^([0-9]{10}|[0-9]{13}|[0-9]{17})$/.test(value)) {
    setError(field.id, "এনআইডি ১০, ১৩ বা ১৭ সংখ্যার হতে হবে");
    return false;
  }
  if (field.kind === "birth" && !/^[0-9]{17}$/.test(value)) {
    setError(field.id, "জন্ম নিবন্ধন নং ১৭ সংখ্যার হতে হবে");
    return false;
  }
  if (field.kind === "digits" && !/^[0-9]+$/.test(value)) {
    setError(field.id, "শুধু সংখ্যা লিখুন");
    return false;
  }
  if (field.kind === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
    setError(field.id, "সঠিক ই-মেইল দিন");
    return false;
  }
  if (field.kind === "dob") {
    var birth = new Date(value);
    var age = calcAge(birth);
    if (isNaN(birth.getTime()) || age < 3 || age > 40) {
      setError(field.id, "জন্ম তারিখ সঠিক নয়, আবার দেখুন");
      return false;
    }
  }

  setError(field.id, "");
  markValid(field, value);
  return true;
}

function validateStep(stepNumber) {
  var allGood = true;

  if (stepNumber < 3) {
    var group = fieldGroups[stepNumber];
    for (var i = 0; i < group.length; i++) {
      if (!validateField(group[i])) { allGood = false; }
    }
    // অভিভাবকের ধাপ: পিতা/মাতা/অভিভাবক - অন্তত একজনের নাম
    if (stepNumber === 1) {
      if (getValue("fatherBn") === "" && getValue("motherBn") === "" && getValue("guardianEn") === "" && getValue("fatherEn") === "" && getValue("motherEn") === "") {
        setError("fatherBn", "পিতা, মাতা বা অভিভাবক - অন্তত একজনের নাম দিন");
        allGood = false;
      }
    }
  } else {
    var agree = document.getElementById("agree");
    if (!agree.checked) {
      document.getElementById("err-agree").textContent = "অঙ্গীকারে টিক দিন";
      allGood = false;
    } else {
      document.getElementById("err-agree").textContent = "";
    }
    if (document.getElementById("agreeName").value.trim() === "") {
      setError("agreeName", "নাম লিখুন");
      allGood = false;
    } else {
      setError("agreeName", "");
    }
  }
  return allGood;
}

// প্রথম ভুল ঘরে নিয়ে যাওয়া
function focusFirstError() {
  var bad = document.querySelector(".step.active .invalid");
  if (bad) {
    bad.focus({ preventScroll: true });
    bad.scrollIntoView({ behavior: "smooth", block: "center" });
  } else if (currentStep === 3) {
    var agree = document.getElementById("agree");
    if (!agree.checked) { agree.scrollIntoView({ behavior: "smooth", block: "center" }); }
  }
}

// ---------- ৬. ধাপ দেখানো (Show a step) ----------
function showStep(number, noScroll) {
  currentStep = number;

  for (var i = 0; i < steps.length; i++) {
    steps[i].classList.toggle("active", i === number);
    stepDots[i].classList.remove("active", "done");
    stepDots[i].removeAttribute("aria-current");
    if (i === number) {
      stepDots[i].classList.add("active");
      stepDots[i].setAttribute("aria-current", "step");
    } else if (i < number) {
      stepDots[i].classList.add("done");
    }
  }

  var percent = ((number + 1) / totalSteps) * 100;
  progressBar.style.width = percent + "%";
  progressWrap.setAttribute("aria-valuenow", String(percent));
  stepCaption.textContent = "ধাপ " + toBanglaDigits(number + 1) + " / " + toBanglaDigits(totalSteps) + " · " + stepCaptions[number];

  prevBtn.disabled = number === 0;
  nextBtn.style.display = number === totalSteps - 1 ? "none" : "inline-flex";
  submitBtn.style.display = number === totalSteps - 1 ? "inline-flex" : "none";

  if (number === totalSteps - 1) { buildSummary(); }

  if (!noScroll) {
    var top = document.getElementById("progressWrap").getBoundingClientRect().top + window.pageYOffset - 76;
    window.scrollTo({ top: Math.max(top, 0), behavior: "smooth" });
  }
}

function goNext() {
  if (validateStep(currentStep)) {
    showStep(currentStep + 1);
  } else {
    showToast("লাল চিহ্নিত ঘরগুলো ঠিক করুন");
    focusFirstError();
  }
}

function goPrev() {
  if (currentStep > 0) { showStep(currentStep - 1); }
}

function onStepDotClick(target) {
  if (target <= currentStep) {
    showStep(target);
    return;
  }
  for (var i = currentStep; i < target; i++) {
    if (!validateStep(i)) {
      showStep(i);
      showToast("আগে এই ধাপটি ঠিক করুন");
      focusFirstError();
      return;
    }
  }
  showStep(target);
}

// ---------- ৭. সারসংক্ষেপ (Summary) ----------
function formatDate(text) {
  if (!text) { return ""; }
  var p = text.split("-");
  if (p.length !== 3) { return text; }
  return toBanglaDigits(p[2] + "-" + p[1] + "-" + p[0]);
}

function buildSummary() {
  var box = document.getElementById("summary");
  var html = "";

  for (var g = 0; g < fieldGroups.length; g++) {
    var rows = "";
    for (var i = 0; i < fieldGroups[g].length; i++) {
      var f = fieldGroups[g][i];
      var value = getValue(f.id);
      if (value !== "") {
        var shown = f.kind === "dob" ? formatDate(value) : value;
        rows += '<div class="row"><span>' + f.label + "</span><span>" + esc(shown) + "</span></div>";
      }
    }
    if (g === 2) {
      var docs = [["doc1", "ছবি"], ["doc2", "জন্মনিবন্ধন"], ["doc3", "মা-বাবার এনআইডি"]];
      var ready = [];
      for (var d = 0; d < docs.length; d++) {
        if (document.getElementById(docs[d][0]).checked) { ready.push(docs[d][1]); }
      }
      rows += '<div class="row"><span>প্রস্তুত কাগজপত্র</span><span>' + (ready.length ? esc(ready.join(", ")) : "টিক দেওয়া হয়নি") + "</span></div>";
    }
    html += '<div class="sum-group"><div class="sum-title"><span>' + sectionTitles[g] + '</span>';
    html += '<button type="button" class="link-btn" data-goto="' + g + '"><i class="fa-solid fa-pen"></i> সম্পাদনা</button></div>';
    html += '<div class="summary">' + (rows || '<div class="empty">কোনো তথ্য দেওয়া হয়নি</div>') + "</div></div>";
  }
  box.innerHTML = html;
}

document.getElementById("summary").addEventListener("click", function (event) {
  var btn = event.target.closest("[data-goto]");
  if (btn) { showStep(Number(btn.getAttribute("data-goto"))); }
});

// ---------- ৮. বয়স হিসাব (Age) ----------
function calcAge(birth) {
  var today = new Date();
  var years = today.getFullYear() - birth.getFullYear();
  var monthDiff = today.getMonth() - birth.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) { years = years - 1; }
  return years;
}

function updateAge() {
  var dobValue = document.getElementById("dob").value;
  var ageText = document.getElementById("ageText");
  if (dobValue === "") { ageText.textContent = ""; return; }
  var years = calcAge(new Date(dobValue));
  ageText.innerHTML = years >= 0 && years < 100 ? '<i class="fa-solid fa-hourglass-half"></i> বয়স: ' + toBanglaDigits(years) + " বছর" : "";
}

// ---------- ৯. ছবি (Photo) ----------
// ছবি ছোট (সর্বোচ্চ ৬০০px) করে JPEG বানানো হয়, তাই ফোনের বড় ছবিও চলবে।
function compressPhoto(file, callback) {
  var reader = new FileReader();
  reader.onload = function (event) {
    var img = new Image();
    img.onload = function () {
      var max = 600;
      var scale = Math.min(1, max / Math.max(img.width, img.height));
      var canvas = document.createElement("canvas");
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);
      var ctx = canvas.getContext("2d");
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      callback(canvas.toDataURL("image/jpeg", 0.82));
    };
    img.onerror = function () { callback(null); };
    img.src = event.target.result;
  };
  reader.onerror = function () { callback(null); };
  reader.readAsDataURL(file);
}

function showPhoto(dataUrl) {
  photoData = dataUrl || "";
  if (photoData) {
    photoBox.innerHTML = '<img src="' + photoData + '" alt="ছাত্রের ছবি">';
    photoRemove.hidden = false;
  } else {
    photoBox.innerHTML = photoHTML;
    photoRemove.hidden = true;
  }
}

photoInput.addEventListener("change", function () {
  var file = photoInput.files[0];
  if (!file) { return; }
  if (file.type.indexOf("image/") !== 0) {
    showToast("শুধু ছবির ফাইল দিন");
    photoInput.value = "";
    return;
  }
  if (file.size > 15 * 1024 * 1024) {
    showToast("ছবি অনেক বড় (১৫ MB এর বেশি)");
    photoInput.value = "";
    return;
  }
  compressPhoto(file, function (result) {
    if (!result) {
      showToast("ছবিটি পড়া যায়নি, JPG বা PNG ছবি দিন");
      return;
    }
    showPhoto(result);
    markChanged();
    saveDraft();
  });
  photoInput.value = "";
});

photoRemove.addEventListener("click", function () {
  showPhoto("");
  markChanged();
  saveDraft();
});

photoBox.addEventListener("keydown", function (event) {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    photoInput.click();
  }
});

// ---------- ১০. স্বয়ংক্রিয় সংরক্ষণ (Auto-save draft) ----------
function saveDraft() {
  var data = {};
  var all = getAllFields();
  for (var i = 0; i < all.length; i++) {
    data[all[i].id] = document.getElementById(all[i].id).value;
  }
  data.doc1 = document.getElementById("doc1").checked;
  data.doc2 = document.getElementById("doc2").checked;
  data.doc3 = document.getElementById("doc3").checked;
  data.agree = document.getElementById("agree").checked;
  data.agreeName = document.getElementById("agreeName").value;
  data.refNo = refNo;
  data.photo = photoData;

  try {
    localStorage.setItem(DRAFT_KEY, JSON.stringify(data));
    draftText.innerHTML = '<i class="fa-solid fa-circle-check"></i> সংরক্ষিত হয়েছে';
  } catch (error) {
    // ছবিসহ জায়গা না হলে ছবি বাদ দিয়ে আবার চেষ্টা
    try {
      data.photo = "";
      localStorage.setItem(DRAFT_KEY, JSON.stringify(data));
      draftText.innerHTML = '<i class="fa-solid fa-circle-check"></i> সংরক্ষিত (ছবি ছাড়া)';
    } catch (error2) {
      draftText.textContent = "সংরক্ষণ করা যায়নি";
    }
  }
}

function clearDraft() {
  try { localStorage.removeItem(DRAFT_KEY); } catch (error) { /* কিছু করার নেই */ }
}

function loadDraft() {
  var saved = null;
  try { saved = localStorage.getItem(DRAFT_KEY); } catch (error) { return; }
  if (!saved) { return; }

  var data = null;
  try { data = JSON.parse(saved); } catch (error) { clearDraft(); return; }
  if (!data || typeof data !== "object") { return; }

  var all = getAllFields();
  var hasContent = false;
  for (var i = 0; i < all.length; i++) {
    if (typeof data[all[i].id] === "string") {
      document.getElementById(all[i].id).value = data[all[i].id];
      if (data[all[i].id] !== "") { hasContent = true; }
    }
  }
  document.getElementById("doc1").checked = !!data.doc1;
  document.getElementById("doc2").checked = !!data.doc2;
  document.getElementById("doc3").checked = !!data.doc3;
  document.getElementById("agree").checked = !!data.agree;
  document.getElementById("agreeName").value = data.agreeName || "";
  if (typeof data.refNo === "string" && /^HF-[0-9]{4}-[A-Z0-9]{5}$/.test(data.refNo)) { refNo = data.refNo; }
  if (typeof data.photo === "string" && data.photo.indexOf("data:image/") === 0) {
    showPhoto(data.photo);
    hasContent = true;
  }

  updateAge();
  if (hasContent) { showToast("আগের সংরক্ষিত তথ্য ফিরিয়ে আনা হয়েছে"); }
}

// ---------- ১১. ডাউনলোড (JSON) ----------
function collectData() {
  var data = {};
  var all = getAllFields();
  for (var i = 0; i < all.length; i++) {
    data[all[i].label] = getValue(all[i].id);
  }
  return data;
}

function downloadJSON() {
  var text = JSON.stringify(collectData(), null, 2);
  var blob = new Blob([text], { type: "application/json" });
  var link = document.createElement("a");
  var name = getValue("studentId") || refNo || "form";
  link.href = URL.createObjectURL(blob);
  link.download = "hall-form-" + name + ".json";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(function () { URL.revokeObjectURL(link.href); }, 1000);
  showToast("ফাইল ডাউনলোড হচ্ছে");
}

// ---------- ১২. মুছে ফেলা (Reset) ----------
function doReset() {
  form.reset();
  showPhoto("");
  document.getElementById("ageText").textContent = "";
  var errors = document.querySelectorAll(".error");
  for (var i = 0; i < errors.length; i++) { errors[i].textContent = ""; }
  var marked = document.querySelectorAll(".invalid, .valid");
  for (var j = 0; j < marked.length; j++) { marked[j].classList.remove("invalid", "valid"); }
  clearDraft();
  refNo = makeRef();
  submitted = false;
  draftText.innerHTML = '<i class="fa-solid fa-cloud-arrow-up"></i> স্বয়ংক্রিয় সংরক্ষণ চালু';
  showStep(0);
}

function resetEverything() {
  var resetBtn = document.getElementById("resetBtn");
  if (!resetWaiting) {
    resetWaiting = true;
    resetBtn.innerHTML = '<i class="fa-solid fa-triangle-exclamation"></i> নিশ্চিত? আবার চাপুন';
    setTimeout(function () {
      resetWaiting = false;
      resetBtn.innerHTML = '<i class="fa-solid fa-trash-can"></i> মুছে ফেলুন';
    }, 4000);
    return;
  }
  resetWaiting = false;
  resetBtn.innerHTML = '<i class="fa-solid fa-trash-can"></i> মুছে ফেলুন';
  doReset();
  showToast("সব তথ্য মুছে ফেলা হয়েছে");
}

// ---------- ১৩. ডার্ক / লাইট মোড (Theme) ----------
function setTheme(name) {
  document.documentElement.setAttribute("data-theme", name);
  document.getElementById("themeIcon").className = name === "dark" ? "fa-solid fa-sun" : "fa-solid fa-moon";
  try { localStorage.setItem(THEME_KEY, name); } catch (error) { /* কিছু করার নেই */ }
}

function loadTheme() {
  var saved = null;
  try { saved = localStorage.getItem(THEME_KEY); } catch (error) { saved = null; }
  if (saved !== "dark" && saved !== "light") {
    // আগে বেছে না থাকলে ফোন/কম্পিউটারের সেটিং অনুযায়ী
    saved = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }
  setTheme(saved);
}

document.getElementById("themeBtn").addEventListener("click", function () {
  setTheme(document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark");
});

// ---------- ১৪. ইভেন্ট (Events) ----------
nextBtn.addEventListener("click", goNext);
prevBtn.addEventListener("click", goPrev);

for (var d = 0; d < stepDots.length; d++) {
  stepDots[d].addEventListener("click", function () {
    onStepDotClick(Number(this.getAttribute("data-step")));
  });
}

// Enter চাপলে ফর্ম জমা না হয়ে পরের ধাপে যাবে
form.addEventListener("keydown", function (event) {
  if (event.key !== "Enter") { return; }
  var tag = event.target.tagName;
  if (tag === "INPUT" && event.target.type !== "checkbox" && event.target.type !== "file") {
    event.preventDefault();
    if (currentStep < totalSteps - 1) { goNext(); }
  }
});

function markChanged() {
  submitted = false;
}

form.addEventListener("submit", function (event) {
  event.preventDefault();

  if (sending) { return; }
  if (submitted) {
    showToast("এই তথ্য ইতিমধ্যে জমা হয়েছে (" + refNo + "). পরিবর্তন করলে আবার জমা দিতে পারবেন");
    showSuccess(true);
    return;
  }

  for (var i = 0; i < totalSteps; i++) {
    if (!validateStep(i)) {
      showStep(i);
      showToast("ধাপ " + toBanglaDigits(i + 1) + " এ ভুল আছে, ঠিক করুন");
      setTimeout(focusFirstError, 350);
      return;
    }
  }
  saveDraft();
  sendToSheet();
});

function printForm() {
  buildPrintSheet();
  window.print();
}
document.getElementById("printBtn").addEventListener("click", printForm);
document.getElementById("printTopBtn").addEventListener("click", printForm);
document.getElementById("downloadBtn").addEventListener("click", downloadJSON);
document.getElementById("resetBtn").addEventListener("click", resetEverything);

form.addEventListener("input", function (event) {
  var id = event.target.id;
  if (id === "website") { return; }
  var field = fieldById[id];

  // বাংলা সংখ্যা লেখা হলে সাথে সাথে ইংরেজিতে বদলে দেওয়া
  if (field && field.numeric !== undefined || (field && field.kind === "mobile")) {
    var fixed = toEnglishDigits(event.target.value);
    if (fixed !== event.target.value) { event.target.value = fixed; }
  }
  if (id) { setError(id, ""); }
  if (id === "dob") { updateAge(); }
  markChanged();
  saveDraft();
});
form.addEventListener("change", function () {
  markChanged();
  saveDraft();
});

// ঘর থেকে বের হলে পরিষ্কার করে যাচাই (শুধু যদি কিছু লেখা থাকে)
form.addEventListener("focusout", function (event) {
  var field = fieldById[event.target.id];
  if (!field) { return; }
  if (field.kind && field.kind !== "email" && field.kind !== "dob") {
    event.target.value = cleanValue(field, event.target.value);
  }
  if (event.target.value.trim() !== "") { validateField(field); }
});

window.addEventListener("offline", function () { showToast("ইন্টারনেট নেই। আপনার লেখা সংরক্ষিত থাকবে"); });
window.addEventListener("online", function () { showToast("ইন্টারনেট ফিরেছে"); });

// শুরুর নির্দেশনা বন্ধ
var introCard = document.getElementById("introCard");
document.getElementById("introClose").addEventListener("click", function () {
  introCard.style.display = "none";
  try { localStorage.setItem(INTRO_KEY, "1"); } catch (error) { /* কিছু করার নেই */ }
});

// ---------- ১৫. Google Sheet এ পাঠানো ----------
function sendToSheet() {
  if (typeof SHEET_URL === "undefined" || SHEET_URL === "") {
    showToast("config.js ফাইলে SHEET_URL বসান");
    return;
  }

  var data = collectData();
  data["অঙ্গীকারকারীর নাম"] = document.getElementById("agreeName").value.trim();
  data["রেফারেন্স নং"] = refNo;
  data._hp = document.getElementById("website").value;
  if (photoData && (typeof SETTINGS === "undefined" || SETTINGS.sendPhoto !== false)) {
    data._photo = { mime: "image/jpeg", data: photoData.split(",")[1] };
  }

  var oldHTML = submitBtn.innerHTML;
  sending = true;
  submitBtn.disabled = true;
  submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> জমা হচ্ছে...';

  var controller = typeof AbortController !== "undefined" ? new AbortController() : null;
  var timer = setTimeout(function () { if (controller) { controller.abort(); } }, 40000);

  // text/plain ব্যবহার করায় ব্রাউজার আগে থেকে অনুমতি (preflight) চায় না, উত্তরও পড়া যায়
  var body = JSON.stringify(data);

  function finish() {
    clearTimeout(timer);
    sending = false;
    submitBtn.disabled = false;
    submitBtn.innerHTML = oldHTML;
  }
  function done(result, unverified) {
    submitted = true;
    if (typeof SETTINGS === "undefined" || SETTINGS.clearDraftAfterSubmit !== false) { clearDraft(); }
    showSuccess(false, result, unverified);
  }

  fetch(SHEET_URL, {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: body,
    signal: controller ? controller.signal : undefined
  })
    .then(function (response) { return response.text(); })
    .then(function (text) {
      var result = null;
      try { result = JSON.parse(text); } catch (error) { result = null; }
      if (result && result.ok) {
        done(result, false);
      } else if (result) {
        console.error("Sheet error:", result);
        showToast("জমা হয়নি: " + (result.error || "অজানা সমস্যা"));
      } else {
        // JSON আসেনি = সাধারণত Apps Script এর Access "Anyone" নয়, অথবা URL ভুল
        console.error("Unexpected reply from SHEET_URL:", text.substring(0, 300));
        showToast("সার্ভার ভুল উত্তর দিয়েছে। Deploy এ 'Who has access: Anyone' ও SHEET_URL দেখুন");
      }
      finish();
    })
    .catch(function (error) {
      console.warn("CORS/network error, trying fallback:", error);
      // ব্রাউজার উত্তর পড়তে দেয়নি (যেমন লোকাল ফাইল থেকে টেস্ট)। তথ্য পাঠানো যায়, শুধু নিশ্চিত হওয়া যায় না।
      fetch(SHEET_URL, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: body })
        .then(function () { done({ ok: true }, true); finish(); })
        .catch(function () {
          showToast("জমা দেওয়া যায়নি। ইন্টারনেট দেখে আবার চেষ্টা করুন (আপনার তথ্য সংরক্ষিত আছে)");
          finish();
        });
    });
}

// ---------- ১৬. জমা সফল বার্তা ----------
function showSuccess(again, result, unverified) {
  document.getElementById("refNo").textContent = refNo;
  var text = "আপনার তথ্য কর্তৃপক্ষের কাছে পৌঁছেছে।";
  if (result && result.updated) { text = "আপনার আগের তথ্য নতুন করে হালনাগাদ হয়েছে।"; }
  if (photoData && result && result.ok && result.photo === false && (typeof SETTINGS === "undefined" || SETTINGS.sendPhoto !== false)) {
    text += " (ছবিটি সংরক্ষণ করা যায়নি - প্রিন্টে ছবি লাগিয়ে দিন)";
  }
  if (unverified) { text = "তথ্য পাঠানো হয়েছে, তবে ব্রাউজার নিশ্চিত করতে পারেনি। Google Sheet এ সারিটি এসেছে কিনা দেখে নিন।"; }
  document.getElementById("successText").textContent = again ? "এই তথ্য আগেই জমা হয়েছে।" : text;
  successModal.hidden = false;
  document.body.classList.add("modal-open");
  document.getElementById("successPrint").focus();
}

function closeSuccess() {
  successModal.hidden = true;
  document.body.classList.remove("modal-open");
}

document.getElementById("successClose").addEventListener("click", closeSuccess);
document.getElementById("successPrint").addEventListener("click", function () {
  closeSuccess();
  printForm();
});
document.getElementById("successNew").addEventListener("click", function () {
  closeSuccess();
  doReset();
  showToast("নতুন ফরম প্রস্তুত");
});
document.getElementById("copyRef").addEventListener("click", function () {
  var text = refNo;
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(function () { showToast("রেফারেন্স নং কপি হয়েছে"); });
  } else {
    showToast("রেফারেন্স নং: " + text);
  }
});
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape" && !successModal.hidden) { closeSuccess(); }
});
successModal.addEventListener("click", function (event) {
  if (event.target === successModal) { closeSuccess(); }
});

// ---------- ১৭. কর্তৃপক্ষের যোগাযোগ ----------
function validContacts() {
  var list = [];
  if (typeof authorityContacts === "undefined") { return list; }
  for (var i = 0; i < authorityContacts.length; i++) {
    var c = authorityContacts[i];
    if (c.phone && !/x/i.test(c.phone)) { list.push(c); }
  }
  return list;
}

function contactName(c) {
  return c.name && c.name !== "নাম লিখুন" ? c.name : "";
}

function renderContacts() {
  var list = validContacts();
  var section = document.getElementById("contactSection");
  if (list.length === 0) { section.style.display = "none"; return; }

  var html = "";
  for (var i = 0; i < list.length; i++) {
    var c = list[i];
    html += '<div class="contact-card">';
    html += '<span class="contact-icon"><i class="fa-solid ' + esc(c.icon || "fa-phone") + '"></i></span>';
    html += "<div><h4>" + esc(c.title) + "</h4>";
    if (contactName(c)) { html += "<p>" + esc(contactName(c)) + "</p>"; }
    html += '<a href="tel:' + esc(c.phone) + '"><i class="fa-solid fa-phone"></i> ' + esc(c.phone) + "</a>";
    if (c.time) { html += '<p class="muted-text"><i class="fa-regular fa-clock"></i> ' + esc(c.time) + "</p>"; }
    html += "</div></div>";
  }
  document.getElementById("contactGrid").innerHTML = html;
}

// ---------- ১৮. প্রিন্টের ২ পাতার লেআউট ----------
function val(id) {
  var v = getValue(id);
  if (id === "dob") { v = formatDate(v); }
  return esc(v);
}
function L(text) { return '<td class="ps-label">' + text + "</td>"; }
function V(text, span) {
  var colspan = span ? ' colspan="' + span + '"' : "";
  return "<td" + colspan + ">" + text + "</td>";
}
function signatureHTML() {
  return '<div class="ps-sign"><div>শিক্ষার্থীর স্বাক্ষর</div><div>অভিভাবকের স্বাক্ষর</div><div>হল পরিচালকের স্বাক্ষর</div></div>';
}
function mark(id) {
  return document.getElementById(id).checked ? "☑" : "☐";
}

function buildPrintSheet() {
  var photo = photoData ? '<img src="' + photoData + '" alt="">' : "ছবি";
  var today = toBanglaDigits(todayISO().split("-").reverse().join("-"));
  var html = "";

  // ----- পাতা ১ -----
  html += '<div class="ps-page">';
  html += '<div class="ps-head"><div class="ps-title">';
  html += "<h1>দারুননাজাত সিদ্দীকিয়া কামিল মাদরাসা</h1><p>সারুলিয়া, ডেমরা, ঢাকা-১৩৬১</p>";
  html += "<p><b>হল ফরম</b></p><p>রিয়াজুল জান্নাত-৪ ছাত্রাবাস</p></div>";
  html += '<div class="ps-photo">' + photo + "</div></div>";
  html += '<p class="ps-meta"><span>রেফারেন্স নং: <b>' + esc(refNo) + "</b></span><span>তারিখ: " + today + "</span></p>";

  html += '<table class="ps-table">';
  html += "<tr>" + L("ছাত্রের নাম (বাংলায়)") + V(val("nameBn"), 3) + L("আইডি নং") + V(val("studentId")) + "</tr>";
  html += "<tr>" + L("ছাত্রের নাম (ইংরেজীতে)") + V(val("nameEn"), 3) + L("জামায়াত") + V(val("jamayat")) + "</tr>";
  html += "<tr>" + L("বিভাগ") + V(val("department")) + L("শাখা") + V(val("branch")) + L("রোল") + V(val("roll")) + "</tr>";
  html += "</table>";

  html += '<table class="ps-table">';
  html += "<tr>" + L("জন্ম তারিখ") + V(val("dob")) + L("রক্তের গ্রুপ") + V(val("blood")) + "</tr>";
  html += "<tr>" + L("জন্ম নিবন্ধন নং") + V(val("birthReg"), 3) + "</tr>";
  html += "</table>";

  html += '<table class="ps-table">';
  html += "<tr>" + L("পিতার নাম (বাংলায়)") + V(val("fatherBn")) + L("এনআইডি") + V(val("fatherNid")) + "</tr>";
  html += "<tr>" + L("পিতার নাম (ইংরেজীতে)") + V(val("fatherEn")) + L("ই-মেইল") + V(val("fatherEmail")) + "</tr>";
  html += "<tr>" + L("মাতার নাম (বাংলায়)") + V(val("motherBn")) + L("এনআইডি") + V(val("motherNid")) + "</tr>";
  html += "<tr>" + L("মাতার নাম (ইংরেজীতে)") + V(val("motherEn")) + L("ই-মেইল") + V(val("motherEmail")) + "</tr>";
  html += "<tr>" + L("পিতা মাতা ছাড়া অন্য অভিভাবকের নাম (ইংরেজীতে)") + V(val("guardianEn")) + L("সম্পর্ক") + V(val("relation")) + "</tr>";
  html += "<tr>" + L("মোবাইল নং") + V(val("guardianMobile")) + L("এনআইডি") + V(val("guardianNid")) + "</tr>";
  html += "<tr>" + L("স্থায়ী ঠিকানা") + V(val("address"), 3) + "</tr>";
  html += "</table>";

  html += '<table class="ps-table">';
  html += "<tr>" + L("পিতার মোবাইল নং") + V(val("fatherMobile1")) + V(val("fatherMobile2")) + "</tr>";
  html += "<tr>" + L("মাতার মোবাইল নং") + V(val("motherMobile1")) + V(val("motherMobile2")) + "</tr>";
  html += "<tr>" + L("বড় ভাই/বোনের মোবাইল নং") + V(val("siblingMobile1")) + V(val("siblingMobile2")) + "</tr>";
  html += "<tr>" + L("অভিভাবকের হোয়াটসঅ্যাপ (WhatsApp) নম্বর") + V(val("whatsapp"), 2) + "</tr>";
  html += "</table>";

  html += '<p class="ps-h">প্রয়োজনীয় কাগজপত্রঃ</p>';
  html += "<p>" + mark("doc1") + " ছাত্রের সদ্য ধারণকৃত এক কপি ছবি।</p>";
  html += "<p>" + mark("doc2") + " ছাত্রের অনলাইন ইংরেজি জন্মনিবন্ধনের ফটোকপি।</p>";
  html += "<p>" + mark("doc3") + " মা-বাবার জাতীয় পরিচয় পত্রের ফটোকপি।</p>";
  html += signatureHTML();
  html += "</div>";

  // ----- পাতা ২ -----
  html += '<div class="ps-page">';
  html += '<h2 class="ps-center">ছাত্রাবাসের নিয়মাবলী</h2><ol class="ps-rules">';
  var rules = document.querySelectorAll(".rules li");
  for (var i = 0; i < rules.length; i++) {
    html += "<li>" + esc(rules[i].textContent) + "</li>";
  }
  html += "</ol>";

  var info = document.querySelectorAll(".info-box");
  for (var j = 0; j < info.length; j++) {
    html += '<p class="ps-h">' + esc(info[j].querySelector("h4").textContent.trim()) + "ঃ</p>";
    html += "<p>" + esc(info[j].querySelector("p").textContent) + "</p>";
  }
  var warns = document.querySelectorAll(".warn");
  for (var k = 0; k < warns.length; k++) {
    html += '<p class="' + (k === 1 ? "ps-h" : "") + '">' + esc(warns[k].textContent.trim()) + "</p>";
  }

  var who = esc(document.getElementById("agreeName").value.trim()) || "................................................";
  html += '<p class="ps-declare">' + mark("agree") + " আমি <b>" + who + "</b> ";
  html += "এই মর্মে অঙ্গীকার করছি যে, হল কর্তৃক নির্ধারিত সকল নিয়ম-কানুন মেনে হলে অবস্থান করবো।</p>";

  var contacts = validContacts();
  if (contacts.length > 0) {
    html += '<p class="ps-h">কর্তৃপক্ষের যোগাযোগঃ</p>';
    for (var m = 0; m < contacts.length; m++) {
      var c = contacts[m];
      html += "<p>" + esc(c.title) + (contactName(c) ? " (" + esc(contactName(c)) + ")" : "") + " - " + esc(c.phone) + "</p>";
    }
  }
  html += signatureHTML();
  html += "</div>";

  document.getElementById("printSheet").innerHTML = html;
}

// ---------- ১৯. শুরু (Start) ----------
try {
  if (localStorage.getItem(INTRO_KEY) === "1") { introCard.style.display = "none"; }
} catch (error) { /* কিছু করার নেই */ }

refNo = makeRef();
renderContacts();
buildAllFields();
loadTheme();
loadDraft();
showStep(0, true);
