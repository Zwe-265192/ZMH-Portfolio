// ================= 1. Language Data =================
const translations = {
    en: {
        nav_work: "Work",
        nav_about: "About",
        nav_contact: "Contact",
        hero_badge: "✨ CREATIVE STUDIO",
        hero_title: "VISUAL <br><span class='gradient-text'>STORYTELLER</span>",
        hero_desc: "Graphic Design Studio based in Myanmar. Turning your ideas into bold, modern, and unforgettable visuals.",
        hero_btn: "Explore Portfolio 🚀",
        work_title: "Selected <span>Works</span>",
        slide_1: "Premium Cold Brew Advertisement",
        slide_2_title: "SHWE TAUNG KHAUK SWE",
        slide_2: "Traditional Food Poster Design",
        slide_3: "Dynamic Sneaker Advertisement",
        slide_4: "Premium Brand Identity",
        slide_5: "Agricultural Fertilizer Ad",
        slide_6: "Promo Poster Design",
        about_badge: "💎 ABOUT US",
        about_title: "About <span class='gradient-text'>ZMH Studio</span>",
        about_desc: "We are a creative graphic design studio specializing in social media advertisements, brand identities, and commercial posters. We help businesses stand out with clean, modern, and impactful design.",
        contact_title: "Let's <span class='gradient-text'>Work Together</span>",
        contact_desc: "Have a project in mind? Fill out the form below!",
        form_name: "Your Name",
        placeholder_name: "Enter your name",
        form_phone: "Phone Number",
        placeholder_phone: "Enter your phone number",
        form_email: "Email Address",
        placeholder_email: "Enter your email",
        form_message: "Your Message",
        placeholder_message: "Tell me about your design needs...",
        form_btn: "🚀 Send Message",
        footer_text: "© 2026 ZMH Graphic Design Studio. All rights reserved."
    },
    mm: {
        nav_work: "လက်ရာများ",
        nav_about: "ကျွန်ုပ်တို့အကြောင်း",
        nav_contact: "ဆက်သွယ်ရန်",
        hero_badge: "✨ ဖန်တီးမှုစတူဒီယို",
        hero_title: "မြင်ယောင်စေသော <br><span class='gradient-text'>ဇာတ်လမ်းပြောသူ</span>",
        hero_desc: "မြန်မာနိုင်ငံအခြေစိုက် ဂရပ်ဖစ်ဒီဇိုင်းစတူဒီယို။ သင့်စိတ်ကူးများကို ခေတ်မီပြီး ထင်ရှားစွဲမက်ဖွယ် ပုံရိပ်များအဖြစ် ပြောင်းလဲပေးပါသည်။",
        hero_btn: "လက်ရာများ ကြည့်ရှုရန် 🚀",
        work_title: "ရွေးချယ်ထားသော <span>လက်ရာများ</span>",
        slide_1: "ပရီမီယံ ကော်ဖီအအေးကြော်ငြာ",
        slide_2_title: "ရွှေတောင်ခေါက်ဆွဲ",
        slide_2: "ရိုးရာအစားအစာ ပိုစတာဒီဇိုင်း",
        slide_3: "အားကစားဖိနပ် ကြော်ငြာဒီဇိုင်း",
        slide_4: "ပရီမီယံ အမှတ်တံဆိပ် ဒီဇိုင်း",
        slide_5: "စိုက်ပျိုးရေးသုံး မြေသြဇာကြော်ငြာ",
        slide_6: "ပရိုမိုးရှင်း ပိုစတာဒီဇိုင်း",
        about_badge: "💎 ကျွန်ုပ်တို့အကြောင်း",
        about_title: "ZMH စတူဒီယို <span class='gradient-text'>အကြောင်း</span>",
        about_desc: "ကျွန်ုပ်တို့သည် ဆိုရှယ်မီဒီယာကြော်ငြာများ၊ အမှတ်တံဆိပ်ဒီဇိုင်းများနှင့် စီးပွားရေးပိုစတာများကို အထူးပြုလုပ်ဆောင်ပေးသော ဖန်တီးမှုဆိုင်ရာ ဂရပ်ဖစ်ဒီဇိုင်းစတူဒီယိုဖြစ်ပါသည်။",
        contact_title: "အတူတကွ <span class='gradient-text'>လက်တွဲလုပ်ဆောင်ရန်</span>",
        contact_desc: "သင့်တွင် စီမံကိန်းတစ်ခု ရှိနေပါသလား? အောက်ပါဖောင်ကို ဖြည့်သွင်းပေးပါ။",
        form_name: "သင့်နာမည်",
        placeholder_name: "နာမည်ရိုက်ထည့်ပါ",
        form_phone: "ဖုန်းနံပါတ်",
        placeholder_phone: "ဖုန်းနံပါတ် ရိုက်ထည့်ပါ",
        form_email: "အီးမေးလ်",
        placeholder_email: "အီးမေးလ် ရိုက်ထည့်ပါ",
        form_message: "သင့်မက်ဆေ့ချ်",
        placeholder_message: "သင်လိုချင်သော ဒီဇိုင်းအကြောင်း ရေးသားပေးပါ...",
        form_btn: "🚀 မက်ဆေ့ချ် ပို့ရန်",
        footer_text: "© 2026 ZMH Graphic Design Studio. မူပိုင်ခွင့်အားလုံး ရယူထားသည်။"
    }
};

let currentLang = localStorage.getItem("zmh_lang") || "en";
const langToggle = document.getElementById("langToggle");

function applyLanguage(lang) {
    const dict = translations[lang];
    document.querySelectorAll("[data-key]").forEach(el => {
        const key = el.getAttribute("data-key");
        if (dict[key]) el.innerHTML = dict[key];
    });
    document.querySelectorAll("[data-key-placeholder]").forEach(el => {
        const key = el.getAttribute("data-key-placeholder");
        if (dict[key]) el.setAttribute("placeholder", dict[key]);
    });
    langToggle.textContent = lang === "en" ? "🇲🇲 မြန်မာ" : "🇬🇧 English";
    localStorage.setItem("zmh_lang", lang);
}

langToggle.addEventListener("click", () => {
    currentLang = currentLang === "en" ? "mm" : "en";
    applyLanguage(currentLang);
});

// Initial load
applyLanguage(currentLang);

// ================= 2. Slider Logic =================
const slides = document.querySelectorAll(".slide");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const dotsContainer = document.getElementById("dots");

let currentSlide = 0;
let slideInterval;

slides.forEach((_, index) => {
    const dot = document.createElement("div");
    dot.classList.add("dot");
    if (index === 0) dot.classList.add("active");
    dot.addEventListener("click", () => goToSlide(index));
    dotsContainer.appendChild(dot);
});

const dots = document.querySelectorAll(".dot");

function showSlide(index) {
    if (index >= slides.length) currentSlide = 0;
    else if (index < 0) currentSlide = slides.length - 1;
    else currentSlide = index;

    slides.forEach(slide => slide.classList.remove("active"));
    dots.forEach(dot => dot.classList.remove("active"));

    slides[currentSlide].classList.add("active");
    dots[currentSlide].classList.add("active");
}

function goToSlide(index) {
    showSlide(index);
    resetInterval();
}

function nextSlide() { showSlide(currentSlide + 1); }
function prevSlide() { showSlide(currentSlide - 1); }

nextBtn.addEventListener("click", () => { nextSlide(); resetInterval(); });
prevBtn.addEventListener("click", () => { prevSlide(); resetInterval(); });

function startInterval() {
    slideInterval = setInterval(nextSlide, 4000);
}
function resetInterval() {
    clearInterval(slideInterval);
    startInterval();
}
startInterval();

// Smooth Scroll
document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if(target) target.scrollIntoView({ behavior: 'smooth' });
    });
});
