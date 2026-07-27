import "./style.css";

import walletIcon from "./assets/wallet.svg";
import goalIcon from "./assets/goal.svg";
import analyticsIcon from "./assets/analytics.svg";
import moonIcon from "./assets/moon.svg";
import savingIcon from "./assets/saving.svg";
import settingsIcon from "./assets/settings.svg";

/* ==========================================
   FEATURE DATA
========================================== */

const FEATURES = [
  {
    icon: walletIcon,
    title: "Dashboard Keuangan",
    desc: "Lihat ringkasan saldo, pemasukan, dan pengeluaran dalam satu tampilan yang jelas."
  },
  {
    icon: savingIcon,
    title: "Manajemen Tabungan",
    desc: "Catat setiap setoran tabungan dan pantau perkembangannya dari waktu ke waktu."
  },
  {
    icon: goalIcon,
    title: "Target Menabung",
    desc: "Buat target finansial dan lihat progress pencapaiannya secara otomatis."
  },
  {
    icon: analyticsIcon,
    title: "Statistik & Insight",
    desc: "Grafik keuangan otomatis dengan insight sederhana tentang kondisi keuanganmu."
  },
  {
    icon: moonIcon,
    title: "Dark Mode",
    desc: "Nyaman dipakai siang maupun malam dengan mode gelap di seluruh halaman."
  },
  {
    icon: settingsIcon,
    title: "PWA — Bisa Offline",
    desc: "Install ke homescreen dan tetap bisa dipakai walau tanpa koneksi internet."
  }
];

/* ==========================================
   RENDER FEATURES
========================================== */

function renderFeatures() {

  const grid = document.getElementById("featureGrid");

  if (!grid) return;

  grid.innerHTML = FEATURES.map((f) => `
    <div class="feature-card reveal">
      <div class="feature-icon">
        <img src="${f.icon}" alt="${f.title}">
      </div>
      <h3>${f.title}</h3>
      <p>${f.desc}</p>
    </div>
  `).join("");

}

/* ==========================================
   MOBILE MENU
========================================== */

function initMobileMenu() {

  const toggle = document.getElementById("menuToggle");
  const nav = document.getElementById("navLinks");

  if (!toggle || !nav) return;

  toggle.addEventListener("click", () => {
    toggle.classList.toggle("active");
    nav.classList.toggle("active");
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      toggle.classList.remove("active");
      nav.classList.remove("active");
    });
  });

}

/* ==========================================
   HEADER SCROLL STATE
========================================== */

function initHeaderScroll() {

  const header = document.getElementById("siteHeader");

  if (!header) return;

  window.addEventListener("scroll", () => {
    header.style.boxShadow =
      window.scrollY > 10 ? "var(--shadow-sm)" : "none";
  });

}

/* ==========================================
   SCROLL REVEAL ANIMATION
========================================== */

function initScrollReveal() {

  const targets = document.querySelectorAll(".reveal");

  if (!("IntersectionObserver" in window) || targets.length === 0) {
    targets.forEach((el) => el.classList.add("in-view"));
    return;
  }

  const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        observer.unobserve(entry.target);
      }
    });

  }, { threshold: 0.15 });

  targets.forEach((el) => observer.observe(el));

}

/* ==========================================
   FOOTER YEAR
========================================== */

function setFooterYear() {

  const el = document.getElementById("year");

  if (el) el.textContent = new Date().getFullYear();

}

/* ==========================================
   COUNTDOWN — RILIS RESMI
   Target: 1 September 2026, 00:00 WIB
========================================== */

const RELEASE_DATE = new Date("2026-09-01T00:00:00+07:00").getTime();

function initCountdown() {

  const wrap = document.getElementById("countdown");

  if (!wrap) return;

  const elDays = document.getElementById("cdDays");
  const elHours = document.getElementById("cdHours");
  const elMinutes = document.getElementById("cdMinutes");
  const elSeconds = document.getElementById("cdSeconds");

  function pad(n) {
    return String(n).padStart(2, "0");
  }

  function tick() {

    const now = Date.now();
    const diff = RELEASE_DATE - now;

    if (diff <= 0) {

      elDays.textContent = "00";
      elHours.textContent = "00";
      elMinutes.textContent = "00";
      elSeconds.textContent = "00";

      const target = document.querySelector(".countdown-target");
      if (target) target.textContent = "Savora resmi sudah rilis! 🎉";

      clearInterval(timer);
      return;

    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    elDays.textContent = pad(days);
    elHours.textContent = pad(hours);
    elMinutes.textContent = pad(minutes);
    elSeconds.textContent = pad(seconds);

  }

  tick();

  const timer = setInterval(tick, 1000);

}

/* ==========================================
   SUBSCRIBE EMAIL
   Catatan: belum terhubung ke layanan email
   sungguhan — email disimpan lokal di browser
   sebagai placeholder sampai backend siap.
========================================== */

function initSubscribe() {

  const form = document.getElementById("subscribeForm");
  const message = document.getElementById("subscribeMessage");

  if (!form) return;

  form.addEventListener("submit", (e) => {

    e.preventDefault();

    const emailInput = document.getElementById("subscribeEmail");
    const email = emailInput.value.trim();

    if (!email) return;

    try {

      const saved = JSON.parse(
        localStorage.getItem("savora-subscribers") || "[]"
      );

      if (!saved.includes(email)) {
        saved.push(email);
        localStorage.setItem("savora-subscribers", JSON.stringify(saved));
      }

    } catch (err) {
      console.warn("Gagal menyimpan email:", err);
    }

    message.textContent =
      `Terima kasih! Kami akan kabari ${email} saat Savora resmi rilis.`;

    form.reset();

  });

}

/* ==========================================
   INIT
========================================== */

document.addEventListener("DOMContentLoaded", () => {

  renderFeatures();
  initMobileMenu();
  initHeaderScroll();
  initScrollReveal();
  setFooterYear();
  initCountdown();
  initSubscribe();

});
