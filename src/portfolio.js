import { profile } from "./profile.js";
import { photoArchive } from "./gallery.js";
document.documentElement.classList.add("js");

const { person, socialLinks } = profile;
const { contact } = person;
const app = document.querySelector("#app");
const escapeHTML = (value = "") => String(value).replace(/[&<>"']/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character]);
const photoById = new Map(photoArchive.map((photo, index) => [photo.id, { ...photo, index }]));
const photo = (id) => photoById.get(id);
const safeSocialLinks = socialLinks.filter((item) => {
  try { return ["https:", "http:"].includes(new URL(item.url).protocol); } catch { return false; }
});

const icons = {
  arrow: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M7 7h10v10"/></svg>',
  down: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v15m-6-6 6 6 6-6"/></svg>',
  left: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>',
  right: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>',
  pause: '<svg class="pause-mark" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6v12M15 6v12"/></svg><svg class="play-mark" viewBox="0 0 24 24" aria-hidden="true"><path d="m8 5 11 7-11 7z"/></svg>',
  phone: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 3.8 9 3l2 4.5-1.7 1.7a14 14 0 0 0 5.5 5.5l1.7-1.7 4.5 2-.8 2.4a2 2 0 0 1-2.1 1.4A16.2 16.2 0 0 1 5.2 6a2 2 0 0 1 1.4-2.2Z"/></svg>',
  mail: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="5" width="17" height="14" rx="1.5"/><path d="m4 7 8 6 8-6"/></svg>',
  whatsapp: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.3 11.7a8.2 8.2 0 0 1-12.1 7.2L4 20l1.1-4A8.2 8.2 0 1 1 20.3 11.7Z"/><path d="M8.7 8.2c.2-.4.4-.4.7-.4h.5c.2 0 .3.1.4.4l.7 1.7c.1.2.1.4-.1.6l-.5.6c-.2.2-.2.4-.1.6.4.7 1.1 1.4 1.8 1.8.2.1.4.1.6-.1l.6-.6c.2-.2.4-.2.6-.1l1.7.8c.3.1.4.3.4.5 0 .4-.2 1.1-.6 1.4-.4.4-1 .6-1.6.5-1.1-.2-2.4-.8-3.8-2.1-1.1-1-2-2.3-2.2-3.4-.2-.8.1-1.5.5-2Z"/></svg>',
  contact: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="3.5" width="16" height="17" rx="2"/><circle cx="12" cy="9" r="2.2"/><path d="M8 16c.8-1.7 2.1-2.5 4-2.5s3.2.8 4 2.5"/></svg>',
  share: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="m8.2 10.8 7.6-4.4m-7.6 6.8 7.6 4.4"/></svg>',
  close: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>',
};

function imageMarkup(item, { eager = false, className = "", sizes = "(max-width: 700px) 92vw, 48vw" } = {}) {
  const p = typeof item === "number" ? photo(item) : item;
  if (!p) return "";
  return `<img class="${className}" src="${escapeHTML(p.small)}" srcset="${escapeHTML(p.small)} ${p.smallWidth}w, ${escapeHTML(p.src)} ${p.width}w" sizes="${sizes}" width="${p.width}" height="${p.height}" alt="${escapeHTML(p.alt)}" loading="${eager ? "eager" : "lazy"}" decoding="async"${eager ? ' fetchpriority="high"' : ""} />`;
}

function renderHeader() {
  const links = [
    ["story", "Story"], ["woman", "The Woman"], ["model", "The Model"],
    ["frames", "In Frames"], ["changemaker", "Social Work"], ["world", "My World"],
    ...(safeSocialLinks.length ? [["digital", "Digital World"]] : []), ["contact", "Connect"],
  ];
  const nav = links.map(([id, label]) => `<a href="#${id}" data-nav-link>${label}</a>`).join("");
  return `<header class="site-header"><a class="brand" href="#intro" aria-label="KNOW ME home"><img src="assets/know-me-mark.jpg" alt="" /><span>KNOW <b>ME</b></span></a><nav class="desktop-nav" aria-label="Story chapters">${nav}</nav><a class="header-contact" href="#contact">Connect <span>${icons.arrow}</span></a><button class="menu-toggle" type="button" aria-expanded="false" aria-controls="mobile-nav"><span></span><span></span><span class="visually-hidden">Open menu</span></button><nav class="mobile-nav" id="mobile-nav" aria-label="Story chapters" hidden>${nav}</nav></header>`;
}

const heroIds = [45, 69, 4, 12, 30];
function renderHero() {
  const slides = heroIds.map((id, index) => {
    const p = photo(id);
    return `<img class="hero-slide${index === 0 ? " is-active" : ""}" data-hero-slide="${index}" src="${escapeHTML(p.src)}" srcset="${escapeHTML(p.small)} ${p.smallWidth}w, ${escapeHTML(p.src)} ${p.width}w" sizes="(max-width: 720px) 100vw, 58vw" width="${p.width}" height="${p.height}" alt="${escapeHTML(p.alt)}" loading="${index === 0 ? "eager" : "lazy"}" decoding="async"${index === 0 ? ' fetchpriority="high"' : ' aria-hidden="true"'} />`;
  }).join("");
  return `<section class="hero" id="intro" aria-labelledby="hero-title"><div class="hero-copy"><p class="eyebrow hero-eyebrow">A KNOW ME portrait</p><h1 id="hero-title"><span>Divine</span><em>Barhalehana</em></h1><p class="hero-roles">Social Worker <i>·</i> Influencer <i>·</i> Model</p><p class="hero-line">Grace in Presence.<br /><span>Purpose in Action.</span></p><a class="text-link" href="#story">Discover her story ${icons.down}</a></div><figure class="hero-visual" aria-roledescription="carousel" aria-label="Portraits of Divine Barhalehana"><div class="hero-slides">${slides}</div><div class="hero-shade"></div><div class="hero-caption"><span class="live-mark"></span><span id="hero-word" aria-live="polite">Grace</span><div class="hero-controls"><button type="button" data-hero-prev aria-label="Previous portrait">${icons.left}</button><button type="button" data-hero-toggle aria-label="Pause image rotation" aria-pressed="false">${icons.pause}</button><button type="button" data-hero-next aria-label="Next portrait">${icons.right}</button></div></div><span class="hero-side-note">DIVINE BARHALEHANA · KNOW ME</span></figure><div class="hero-bottom"><span>Social Worker · Influencer · Model</span><a href="#story" aria-label="Scroll to Divine's story">Scroll to discover ${icons.down}</a></div></section>`;
}

function renderStory() {
  return `<section class="story-section section-pad" id="story" aria-labelledby="story-title"><div class="section-kicker reveal"><span class="eyebrow">Behind the name</span><span class="fine-rule"></span><span>Divine Barhalehana</span></div><div class="story-layout"><div class="story-images reveal"><figure class="story-photo story-photo-main">${imageMarkup(68, { sizes: "(max-width: 760px) 82vw, 36vw" })}</figure><figure class="story-photo story-photo-inset">${imageMarkup(23, { sizes: "(max-width: 760px) 44vw, 20vw" })}<span>BEYOND THE FRAME</span></figure><span class="editorial-stamp">D<span>B</span></span></div><div class="story-copy reveal"><h2 id="story-title">More than<br /><em>a title.</em></h2><p class="story-lead">Social work. Self-expression.<br />Visual creativity.</p><p>${escapeHTML(profile.biography)}</p><a class="circle-link" href="#woman" aria-label="Continue to The Woman">${icons.down}</a></div></div></section>`;
}

function renderWoman() {
  const set = [2, 17, 39].map((id, index) => `<figure class="woman-frame woman-frame-${index + 1} reveal">${imageMarkup(id, { sizes: "(max-width: 760px) 72vw, 30vw" })}</figure>`).join("");
  return `<section class="woman-section" id="woman" aria-labelledby="woman-title"><div class="woman-top"><div class="woman-heading reveal"><p class="eyebrow">Beyond beauty. Beyond labels.</p><h2 id="woman-title">The<br /><em>Woman.</em></h2></div><p class="woman-note reveal">An identity of her own.<br />A story still unfolding.</p></div><div class="woman-composition">${set}<span class="woman-vertical">PERSONALITY · PRESENCE · POSSIBILITY</span><span class="woman-mark">D.</span></div></section>`;
}

function renderModel() {
  const showcaseIds = [45, 4, 34, 69, 24, 53, 35, 46];
  const cards = showcaseIds.map((id, index) => `<button class="lookbook-tile lookbook-${index + 1} reveal" type="button" data-photo-id="${id}" aria-label="Open photograph: ${escapeHTML(photo(id).alt)}">${imageMarkup(id, { sizes: "(max-width: 760px) 68vw, 28vw" })}<span class="lookbook-open" aria-hidden="true">${icons.arrow}</span></button>`).join("");
  return `<section class="model-section" id="model" aria-labelledby="model-title"><div class="model-intro reveal"><p class="eyebrow">A point of view</p><h2 id="model-title">Presence<br /><em>in motion.</em></h2><p>Fashion as expression. Confidence without a script.</p><a class="text-link text-link-light" href="#frames">Explore the photographs ${icons.down}</a></div><div class="lookbook-wall">${cards}<p class="lookbook-word" aria-hidden="true">DIVINE</p></div><div class="model-footer"><span>Portraits · Style · Self-expression</span><span>Divine Barhalehana</span></div></section>`;
}

const collectionCopy = {
  portraits: ["Portraits", "A closer look"],
  style: ["Style", "A study in expression"],
  moments: ["Moments", "Life, in her own frame"],
};
function renderCollection(name) {
  const [title, note] = collectionCopy[name];
  const items = photoArchive.filter((item) => item.collection === name);
  const tiles = items.map((item) => `<button class="archive-tile tile-${escapeHTML(item.shape)} reveal" type="button" data-photo-id="${item.id}" aria-label="Open photograph: ${escapeHTML(item.alt)}">${imageMarkup(item, { sizes: "(max-width: 700px) 46vw, (max-width: 1100px) 31vw, 22vw" })}<span class="tile-zoom" aria-hidden="true">${icons.arrow}</span></button>`).join("");
  return `<div class="archive-collection"><div class="archive-heading reveal"><h3>${title}</h3><span>${note}</span></div><div class="archive-grid archive-grid-${name}">${tiles}</div></div>`;
}
function renderFrames() {
  return `<section class="frames-section" id="frames" aria-labelledby="frames-title"><div class="frames-heading section-pad reveal"><p class="eyebrow">Life in frames</p><h2 id="frames-title">Every side.<br /><em>Every frame.</em></h2><p>Selected photographs from Divine’s collection.</p></div><div class="archive-groups">${renderCollection("portraits")}${renderCollection("style")}${renderCollection("moments")}</div></section>`;
}

function renderChangemaker() {
  return `<section class="changemaker-section" id="changemaker" aria-labelledby="changemaker-title"><div class="changemaker-image reveal">${imageMarkup(64, { sizes: "(max-width: 760px) 100vw, 45vw" })}<span class="image-caption">DIVINE BARHALEHANA</span></div><div class="changemaker-copy reveal"><p class="eyebrow">Beyond the camera</p><h2 id="changemaker-title">Purpose<br /><em>in action.</em></h2><p class="purpose-statement">${escapeHTML(profile.socialWork)}</p><div class="purpose-values"><span>People</span><span>Dignity</span><span>Wellbeing</span></div></div></section>`;
}

function renderTicker() {
  const words = "Grace in Presence · Purpose in Action · More than a Name · A Story of Her Own ·";
  return `<div class="editorial-marquee" aria-hidden="true"><div class="marquee-track"><span>${words}</span><span>${words}</span></div></div>`;
}
function renderWorld() {
  const ids = [61, 26, 41, 68];
  const tiles = ids.map((id, index) => `<figure class="world-tile world-tile-${index + 1} reveal">${imageMarkup(id, { sizes: "(max-width: 760px) 68vw, 30vw" })}</figure>`).join("");
  return `<section class="world-section" id="world" aria-labelledby="world-title"><div class="world-heading reveal"><p class="eyebrow">My world</p><h2 id="world-title">A life beyond<br /><em>the lens.</em></h2></div><div class="world-collage">${tiles}<p class="world-note">An evolving portrait,<br />in her own time.</p></div></section>`;
}

function renderDigital() {
  if (!safeSocialLinks.length) return "";
  const links = safeSocialLinks.map((item) => `<a class="social-tile" href="${escapeHTML(item.url)}" target="_blank" rel="noopener noreferrer"><span>${escapeHTML(item.label)}</span>${icons.arrow}</a>`).join("");
  return `<section class="digital-section section-pad" id="digital" aria-labelledby="digital-title"><p class="eyebrow">My digital world</p><h2 id="digital-title">Find Divine<br /><em>online.</em></h2><div class="social-wall">${links}</div></section>`;
}

function renderContact() {
  return `<section class="contact-section" id="contact" aria-labelledby="contact-title"><div class="contact-top"><p class="eyebrow">Connect with Divine</p><p>Every connection<br />begins with a hello.</p></div><div class="contact-main"><h2 id="contact-title">Say<br /><em>hello.</em></h2><div class="contact-details"><a href="tel:${escapeHTML(contact.phoneHref)}">${icons.phone}<span>${escapeHTML(contact.phone)}</span>${icons.arrow}</a><a href="https://wa.me/${escapeHTML(contact.whatsapp)}" target="_blank" rel="noopener noreferrer">${icons.whatsapp}<span>WhatsApp</span>${icons.arrow}</a><a href="mailto:${escapeHTML(contact.email)}">${icons.mail}<span>${escapeHTML(contact.email)}</span>${icons.arrow}</a></div></div><div class="contact-bottom"><div class="contact-actions"><button type="button" data-vcard>${icons.contact}<span>Save contact</span></button><button type="button" data-share>${icons.share}<span>Share profile</span></button></div><div class="qr-card"><div class="qr-holder" id="qr-holder"><span class="qr-placeholder">D.</span></div><div><strong>Divine Barhalehana</strong><span>Scan to open this profile</span></div></div></div><footer class="site-footer"><a href="#intro" class="footer-brand"><img src="assets/know-me-logo.jpg" alt="KNOW ME" /></a><span>Social Worker · Influencer · Model</span><small>© ${new Date().getFullYear()} KNOW ME</small></footer></section>`;
}

function renderDock() {
  return `<nav class="contact-dock" aria-label="Quick contact"><a class="dock-action" href="assets/divine-barhalehana.vcf" download aria-label="Save Divine’s contact card">${icons.contact}</a><a class="dock-action" href="https://wa.me/${escapeHTML(contact.whatsapp)}" target="_blank" rel="noopener noreferrer" aria-label="Chat with Divine on WhatsApp">${icons.whatsapp}</a><a class="dock-action" href="tel:${escapeHTML(contact.phoneHref)}" aria-label="Call Divine">${icons.phone}</a><a class="dock-action" href="mailto:${escapeHTML(contact.email)}" aria-label="Email Divine">${icons.mail}</a></nav>`;
}

function renderLightbox() {
  return `<dialog class="lightbox" id="lightbox" aria-label="Photo viewer"><button class="lightbox-close" type="button" aria-label="Close photo viewer">${icons.close}</button><button class="lightbox-arrow lightbox-previous" type="button" aria-label="Previous photograph">${icons.left}</button><img id="lightbox-image" src="" alt="" /><button class="lightbox-arrow lightbox-next" type="button" aria-label="Next photograph">${icons.right}</button><p id="lightbox-caption" class="visually-hidden" aria-live="polite"></p></dialog><div class="toast" id="toast" role="status" aria-live="polite"></div>`;
}

app.innerHTML = `${renderHeader()}<main id="main">${renderHero()}${renderStory()}${renderWoman()}${renderModel()}${renderFrames()}${renderChangemaker()}${renderTicker()}${renderWorld()}${renderDigital()}${renderContact()}</main>${renderDock()}${renderLightbox()}`;

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const heroSlides = [...document.querySelectorAll("[data-hero-slide]")];
const heroVisual = document.querySelector(".hero-visual");
const heroWords = ["Grace", "Purpose", "Identity", "Expression"];
let heroIndex = 0;
let wordIndex = 0;
let heroTimer;
let heroPlaying = !reducedMotion;
let heroFocused = false;
function showHeroSlide(index) {
  heroIndex = (index + heroSlides.length) % heroSlides.length;
  heroSlides.forEach((slide, slideIndex) => {
    const active = slideIndex === heroIndex;
    slide.classList.toggle("is-active", active);
    slide.setAttribute("aria-hidden", String(!active));
  });
  const word = document.querySelector("#hero-word");
  word.classList.add("is-changing");
  window.setTimeout(() => {
    wordIndex = (wordIndex + 1) % heroWords.length;
    word.textContent = heroWords[wordIndex];
    word.classList.remove("is-changing");
  }, 240);
}
function updateCarousel() {
  window.clearInterval(heroTimer);
  if (heroPlaying && !heroFocused && document.visibilityState === "visible") heroTimer = window.setInterval(() => showHeroSlide(heroIndex + 1), 6200);
  heroVisual.classList.toggle("is-paused", !heroPlaying);
  document.querySelector("[data-hero-toggle]").setAttribute("aria-label", heroPlaying ? "Pause image rotation" : "Play image rotation");
  document.querySelector("[data-hero-toggle]").setAttribute("aria-pressed", String(!heroPlaying));
}
document.querySelector("[data-hero-prev]").addEventListener("click", () => { showHeroSlide(heroIndex - 1); updateCarousel(); });
document.querySelector("[data-hero-next]").addEventListener("click", () => { showHeroSlide(heroIndex + 1); updateCarousel(); });
document.querySelector("[data-hero-toggle]").addEventListener("click", () => { heroPlaying = !heroPlaying; updateCarousel(); });
heroVisual.addEventListener("focusin", () => { heroFocused = true; updateCarousel(); });
heroVisual.addEventListener("focusout", (event) => { heroFocused = Boolean(event.relatedTarget && heroVisual.contains(event.relatedTarget)); updateCarousel(); });
document.addEventListener("visibilitychange", updateCarousel);
updateCarousel();


const lightbox = document.querySelector("#lightbox");
const lightboxImage = document.querySelector("#lightbox-image");
const lightboxCaption = document.querySelector("#lightbox-caption");
let activePhotoIndex = 0;
function openPhoto(index) {
  activePhotoIndex = (index + photoArchive.length) % photoArchive.length;
  const item = photoArchive[activePhotoIndex];
  lightboxImage.src = item.src;
  lightboxImage.alt = item.alt;
  lightboxCaption.textContent = item.alt;
  if (!lightbox.open) lightbox.showModal();
}
document.querySelectorAll("[data-photo-id]").forEach((button) => button.addEventListener("click", () => openPhoto(photoById.get(Number(button.dataset.photoId)).index)));
document.querySelector(".lightbox-close").addEventListener("click", () => lightbox.close());
document.querySelector(".lightbox-previous").addEventListener("click", () => openPhoto(activePhotoIndex - 1));
document.querySelector(".lightbox-next").addEventListener("click", () => openPhoto(activePhotoIndex + 1));
lightbox.addEventListener("click", (event) => { if (event.target === lightbox) lightbox.close(); });
lightbox.addEventListener("keydown", (event) => { if (event.key === "ArrowLeft") openPhoto(activePhotoIndex - 1); if (event.key === "ArrowRight") openPhoto(activePhotoIndex + 1); });
let touchX = 0;
lightbox.addEventListener("touchstart", (event) => { touchX = event.changedTouches[0].screenX; }, { passive: true });
lightbox.addEventListener("touchend", (event) => { const delta = event.changedTouches[0].screenX - touchX; if (Math.abs(delta) > 48) openPhoto(activePhotoIndex + (delta < 0 ? 1 : -1)); }, { passive: true });

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => entries.forEach((entry) => {
    if (entry.isIntersecting) { entry.target.classList.add("is-visible"); observer.unobserve(entry.target); }
  }), { threshold: 0.08, rootMargin: "0px 0px -40px 0px" });
  document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));
  const navObserver = new IntersectionObserver((entries) => entries.forEach((entry) => {
    if (entry.isIntersecting) document.querySelectorAll("[data-nav-link]").forEach((link) => {
      if (link.getAttribute("href") === `#${entry.target.id}`) link.setAttribute("aria-current", "location"); else link.removeAttribute("aria-current");
    });
  }), { rootMargin: "-35% 0px -55% 0px" });
  document.querySelectorAll("main section[id]").forEach((section) => navObserver.observe(section));
} else document.querySelectorAll(".reveal").forEach((element) => element.classList.add("is-visible"));

const progressFill = document.querySelector("#story-progress-fill");
let progressFrame = 0;
window.addEventListener("scroll", () => {
  if (progressFrame) return;
  progressFrame = window.requestAnimationFrame(() => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progressFill.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
    if (!reducedMotion) heroVisual.style.setProperty("--hero-parallax", `${Math.min(window.scrollY, window.innerHeight) * 0.035}px`);
    progressFrame = 0;
  });
}, { passive: true });

const menuToggle = document.querySelector(".menu-toggle");
const mobileNav = document.querySelector(".mobile-nav");
menuToggle.addEventListener("click", () => {
  const opening = menuToggle.getAttribute("aria-expanded") !== "true";
  menuToggle.setAttribute("aria-expanded", String(opening));
  mobileNav.hidden = !opening;
  document.body.classList.toggle("menu-open", opening);
});
mobileNav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
  menuToggle.setAttribute("aria-expanded", "false");
  mobileNav.hidden = true;
  document.body.classList.remove("menu-open");
}));

let toastTimer;
function showToast(message) {
  const toast = document.querySelector("#toast");
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 2600);
}
function publicProfileUrl() {
  if (contact.profileUrl) return contact.profileUrl;
  if (!["http:", "https:"].includes(window.location.protocol)) return "";
  if (["localhost", "127.0.0.1", "0.0.0.0"].includes(window.location.hostname)) return "";
  return window.location.href.split("#")[0];
}
function downloadVCard() {
  const urlLine = publicProfileUrl() ? `URL:${publicProfileUrl()}\r\n` : "";
  const card = ["BEGIN:VCARD", "VERSION:3.0", `N:Barhalehana;Divine;;;`, `FN:${person.name}`, `TITLE:${person.title}`, `TEL;TYPE=CELL:${contact.phoneHref}`, `EMAIL;TYPE=INTERNET:${contact.email}`, urlLine.trimEnd(), "END:VCARD"].filter(Boolean).join("\r\n");
  const objectUrl = URL.createObjectURL(new Blob([card], { type: "text/vcard;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = objectUrl;
  link.download = "divine-barhalehana.vcf";
  link.click();
  URL.revokeObjectURL(objectUrl);
  showToast("Contact card downloaded");
}
document.querySelectorAll("[data-vcard]").forEach((button) => button.addEventListener("click", downloadVCard));
async function shareProfile() {
  const url = publicProfileUrl();
  if (!url) { showToast("Open this page on its public address to share it"); return; }
  const shareData = { title: `${person.name} — KNOW ME`, text: person.tagline, url };
  if (navigator.share) {
    try { await navigator.share(shareData); } catch (error) { if (error.name !== "AbortError") showToast("Sharing is unavailable here"); }
  } else {
    try { await navigator.clipboard.writeText(url); showToast("Profile link copied"); }
    catch { showToast(url); }
  }
}
document.querySelectorAll("[data-share]").forEach((button) => button.addEventListener("click", shareProfile));

const qrHolder = document.querySelector("#qr-holder");
const profileUrl = publicProfileUrl();
const isPublicHost = profileUrl && !["localhost", "127.0.0.1", "0.0.0.0"].includes(window.location.hostname);
if (isPublicHost) {
  const qr = document.createElement("img");
  qr.alt = "QR code to open Divine Barhalehana’s profile";
  qr.loading = "lazy";
  qr.width = 220;
  qr.height = 220;
  qr.src = `https://api.qrserver.com/v1/create-qr-code/?size=220x220&format=svg&data=${encodeURIComponent(profileUrl)}`;
  qrHolder.replaceChildren(qr);
} else qrHolder.classList.add("qr-placeholder-active");