// ============================================================
// কনফিগারেশন (Settings) - এই ফাইলটি আপনি নিজে বদলাবেন
// ============================================================

// ১. Google Apps Script এর Web App URL (সেটআপের পর এখানে বসান)
//    উদাহরণ: "https://script.google.com/macros/s/AKfy.../exec"
var SHEET_URL = "https://script.google.com/macros/s/AKfycbwpvVfNYXSbpqLfCHDXCyabvbRWJI6T1LaLT-Y0TUTTEwmioDdElI_7ZwjpWJGwa3hi-w/exec";

// ২. অতিরিক্ত সেটিংস
var SETTINGS = {
  sendPhoto: true,              // true হলে ছবি Google Drive এ জমা হবে (false করলে শুধু প্রিন্টে থাকবে)
  clearDraftAfterSubmit: true,  // জমা হওয়ার পর ব্রাউজারের সংরক্ষিত খসড়া মুছবে (শেয়ার্ড কম্পিউটারে নিরাপদ)
  idleLockMinutes: 15           // খোঁজার পাতা এত মিনিট ব্যবহার না হলে নিজে লক হবে (0 = বন্ধ)
};

// ৩. কর্তৃপক্ষের যোগাযোগ - নিচের তথ্য বদলে আসল নাম ও নম্বর দিন।
//    আরও যোগ করতে একটি { ... } ব্লক কপি করুন। আইকনের নাম Font Awesome থেকে নিন।
//    যে নম্বরে X থাকবে (যেমন 01XXXXXXXXX) সেটি ফর্মে ও প্রিন্টে দেখানো হবে না।
var authorityContacts = [
  { title: "হল পরিচালক", name: "নাম লিখুন", phone: "01757577555", icon: "fa-user-tie", time: "সকাল ৯টা - রাত ৯টা" },
  { title: "সহকারী হল পরিচালক", name: "নাম লিখুন", phone: "01XXXXXXXXX", icon: "fa-user-shield" },
  { title: "মাদরাসা অফিস", name: "", phone: "01XXXXXXXXX", icon: "fa-building", time: "সকাল ৯টা - বিকাল ৫টা" }
];
