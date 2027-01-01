/* =====================================================================
   CHARITY ABOHI — PORTFOLIO SCRIPT
   ---------------------------------------------------------------------
   Vanilla JavaScript. All content comes from content.js (window.PORTFOLIO).
   Sections rendered here: navigation, ticker, projects, about, skills,
   process, contact, footer, résumé dialog and the project screen lightbox.
   ===================================================================== */
(function () {
  "use strict";

  var C = window.PORTFOLIO;
  if (!C) {
    if (window.console) window.console.error("Portfolio content (content.js) could not be loaded.");
    return;
  }

  var doc = document;
  var root = doc.documentElement;
  root.classList.add("js");

  /* ------------------------------------------------------------------
     Small helpers
     ------------------------------------------------------------------ */
  function $(selector, ctx) { return (ctx || doc).querySelector(selector); }
  function $$(selector, ctx) { return Array.prototype.slice.call((ctx || doc).querySelectorAll(selector)); }
  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
  }
  function pad2(number) { return String(number).padStart(2, "0"); }
  function setText(selector, value) {
    var el = $(selector);
    if (el && value != null) el.textContent = value;
  }

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  function scrollBehavior() { return reduceMotion.matches ? "auto" : "smooth"; }

  /* ------------------------------------------------------------------
     Icon set (stroke icons + a few filled brand marks)
     ------------------------------------------------------------------ */
  var ICONS = {
    arrowRight: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    arrowUpRight: '<path d="M7 17 17 7M8 7h9v9"/>',
    arrowDown: '<path d="M12 5v14M6 13l6 6 6-6"/>',
    arrowUp: '<path d="M12 19V5M6 11l6-6 6 6"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/>',
    phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>',
    pin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
    copy: '<rect x="9" y="9" width="11" height="11" rx="2.5"/><path d="M5 15V6.5A2.5 2.5 0 0 1 7.5 4H15"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
    chevronLeft: '<path d="m15 5-7 7 7 7"/>',
    chevronRight: '<path d="m9 5 7 7-7 7"/>',
    expand: '<path d="M9 4H4v5M15 4h5v5M20 15v5h-5M4 15v5h5"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5"/><path d="M12 7.6h.01"/>',
    award: '<circle cx="12" cy="9" r="5.5"/><path d="m8.6 13.6-1.6 7 5-2.7 5 2.7-1.6-7"/>',
    fileText: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8Z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>',
    scale: '<path d="M12 3v18M7 21h10M4 7h16M6.5 7 3 13.5a3.5 3.5 0 0 0 7 0L6.5 7Zm11 0L14 13.5a3.5 3.5 0 0 0 7 0L17.5 7Z"/>',
    heart: '<path d="M12 20.5s-7.5-4.6-7.5-10.1A4.4 4.4 0 0 1 12 7.4a4.4 4.4 0 0 1 7.5 3c0 5.5-7.5 10.1-7.5 10.1Z"/>',
    sparkles: '<path d="m12 3 1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3Z"/><path d="m19 15 .8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15Z"/>',
    compass: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5 5-2Z"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2" fill="currentColor" stroke="none"/>',
    bulb: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.6 10.8c.6.5 1 1.3 1 2.2h5.2c0-.9.4-1.7 1-2.2A6 6 0 0 0 12 3Z"/>',
    pen: '<path d="m12 19 7-7 3 3-7 7-3-3Z"/><path d="m18 13-1.5-7.5L2 2l3.5 14.5L13 18l5-5Z"/><path d="m2 2 7.6 7.6"/><circle cx="11" cy="11" r="2"/>',
    badge: '<path d="M12 3l2.2 1.6 2.7-.1 1 2.5 2.4 1.3-.6 2.7.6 2.7-2.4 1.3-1 2.5-2.7-.1L12 21l-2.2-1.6-2.7.1-1-2.5L3.7 15l.6-2.7-.6-2.7 2.4-1.3 1-2.5 2.7.1L12 3Z"/><path d="m8.8 12.2 2.2 2.2 4.2-4.4"/>'
  };

  var BRANDS = {
    linkedin: '<path fill="currentColor" d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>',
    behance: '<path fill="currentColor" d="M22 7h-7V5h7v2zm1.726 10c-.442 1.297-2.029 3-5.101 3-3.074 0-5.564-1.729-5.564-5.675 0-3.91 2.325-5.92 5.466-5.92 3.082 0 4.964 1.782 5.375 4.426.078.506.109 1.188.095 2.14H15.97c.13 3.211 3.483 3.312 4.588 2.029h3.168zm-7.686-4h4.965c-.105-1.547-1.136-2.219-2.477-2.219-1.466 0-2.277.768-2.488 2.219zm-9.574 6.988H0V5.021h6.953c5.476.081 5.58 5.444 2.72 6.906 3.461 1.26 3.577 8.061-3.207 8.061zM3 11h3.584c2.508 0 2.906-3-.312-3H3v3zm3.391 3H3v3.016h3.341c3.055 0 2.868-3.016.05-3.016z"/>'
  };

  var BRAND_SVGS = {
    figma: {
      viewBox: "0 0 38 57",
      body: '<path fill="#1ABCFE" d="M19 28.5a9.5 9.5 0 1 1 19 0 9.5 9.5 0 0 1-19 0Z"/><path fill="#0ACF83" d="M0 47.5A9.5 9.5 0 0 1 9.5 38H19v9.5a9.5 9.5 0 1 1-19 0Z"/><path fill="#FF7262" d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19Z"/><path fill="#F24E1E" d="M0 9.5A9.5 9.5 0 0 1 9.5 0H19v19H9.5A9.5 9.5 0 0 1 0 9.5Z"/><path fill="#A259FF" d="M0 28.5A9.5 9.5 0 0 1 9.5 19H19v19H9.5A9.5 9.5 0 0 1 0 28.5Z"/>'
    },
    figjam: {
      viewBox: "0 0 24 24",
      body: '<path fill="#F24E1E" d="M3 6.5A3.5 3.5 0 0 1 6.5 3H11v8H3V6.5Z"/><path fill="#FF7262" d="M11 3h3.5A3.5 3.5 0 0 1 18 6.5V11h-7V3Z"/><path fill="#A259FF" d="M3 11h8v8H6.5A3.5 3.5 0 0 1 3 15.5V11Z"/><path fill="#1ABCFE" d="M11 11h7v4.5a3.5 3.5 0 0 1-3.5 3.5H11v-8Z"/><path fill="#0ACF83" d="M14.5 16H21v4.6L14.5 19v-3Z"/>'
    },
    canva: {
      viewBox: "0 0 44 44",
      body: '<defs><linearGradient id="ca-grad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#00C4CC"/><stop offset="1" stop-color="#7D2AE8"/></linearGradient></defs><circle cx="22" cy="22" r="20" fill="url(#ca-grad)"/><path d="M30 16.2c-2-2.5-6.1-2.8-9.2-.2-3.8 3.2-4.8 9.2-1.8 12.4 2.7 2.8 7.3 1.8 10.2-1.4" fill="none" stroke="#fff" stroke-width="3.6" stroke-linecap="round"/>'
    }
  };

  function icon(name, cls) {
    var klass = cls || "icon";
    if (ICONS[name]) {
      return '<svg class="' + klass + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICONS[name] + "</svg>";
    }
    var brand = BRAND_SVGS[name] || BRANDS[name];
    if (brand) {
      var vb = brand.viewBox || "0 0 24 24";
      var body = brand.body || brand;
      return '<svg class="' + klass + '" viewBox="' + vb + '" aria-hidden="true">' + body + "</svg>";
    }
    return "";
  }

  function logoMark(cls) {
    return '<span class="' + (cls || "logo-mark") + '" aria-hidden="true"><svg viewBox="0 0 64 64"><path d="M43.3 20.7A16 16 0 1 0 43.3 43.3" fill="none" stroke="#FFFFFF" stroke-width="6.4" stroke-linecap="round"/><circle cx="39" cy="32" r="4.8" fill="#2DD4BF"/></svg></span>';
  }

  function eyebrow(text, num, light) {
    return '<p class="eyebrow' + (light ? " eyebrow--light" : "") + '">' +
      (num ? '<span class="eyebrow__num" aria-hidden="true">' + esc(num) + "</span>" : "") +
      '<span class="eyebrow__text">' + esc(text) + "</span></p>";
  }

  /* ------------------------------------------------------------------
     Contact helpers
     ------------------------------------------------------------------ */
  function mailtoHref(to, subject, body) {
    var params = [];
    if (subject) params.push("subject=" + encodeURIComponent(subject).replace(/'/g, "%27"));
    if (body) params.push("body=" + encodeURIComponent(body).replace(/'/g, "%27"));
    return "mailto:" + to + (params.length ? "?" + params.join("&") : "");
  }
  function contactMailto() {
    return mailtoHref(C.profile.email, C.profile.emailSubject, C.profile.emailBody);
  }
  function hasResumeFile() {
    return typeof C.profile.resumeUrl === "string" && C.profile.resumeUrl.trim().length > 0;
  }

  var NAV_ITEMS = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "work", label: "Projects" },
    { id: "resume", label: "Resume" },
    { id: "contact", label: "Contact" }
  ];

  /* Colour themes per project id (mat + glow behind each cover) */
  var PROJECT_THEMES = {
    rentease: { tint: "#E3EEFC", tint2: "#C9DEFA", halo: "#B5D0F7" },
    ecoloop: { tint: "#E4F5EC", tint2: "#C6EBDA", halo: "#B1E5CC" },
    zavixo: { tint: "#EEE8FA", tint2: "#DED2F6", halo: "#D2C2F2" },
    tendali: { tint: "#E7EDFE", tint2: "#D0DCFC", halo: "#C1D1FB" },
    choprite: { tint: "#E2F2FC", tint2: "#C6E5FA", halo: "#B0DCF7" },
    amrite: { tint: "#F4E6D8", tint2: "#EAD2BE", halo: "#E4C6AE" },
    fallback: { tint: "#EAF1FA", tint2: "#DCE8F7", halo: "#CBDDF4" }
  };

  /* ------------------------------------------------------------------
     Hero
     ------------------------------------------------------------------ */
  function hydrateHero() {
    var p = C.profile;

    setText("#hero-name", p.name);
    setText("#hero-copy", p.heroCopy);
    setText("#hero-intro", p.heroIntro);

    /* Headline: the words after "That " are accented in teal. */
    var titleEl = $("#hero-title");
    if (titleEl && p.tagline) {
      var tagline = String(p.tagline).trim();
      var splitAt = tagline.lastIndexOf(" That ");
      if (splitAt > 0) {
        var cut = splitAt + 6; // keep the trailing space after "That"
        titleEl.innerHTML = esc(tagline.slice(0, cut)) + '<span class="hero__accent">' + esc(tagline.slice(cut)) + "</span>";
      } else {
        titleEl.textContent = tagline;
      }
    }

    /* Keep the header brand and résumé label in sync with profile.name / profile.roles */
    var brandName = $(".site-header .brand__name");
    if (brandName && p.name) brandName.textContent = p.name;
    var brandRole = $(".site-header .brand__role");
    if (brandRole && p.roles && p.roles.length) brandRole.textContent = p.roles[0];
    var brandLink = $(".site-header .brand");
    if (brandLink && p.name) brandLink.setAttribute("aria-label", p.name + " — back to top");
    var resumeEyebrow = $(".resume__eyebrow");
    if (resumeEyebrow && p.name) resumeEyebrow.textContent = p.name + " · Resume";
    if (p.name && p.roles && p.roles.length) {
      var roleTitle = p.roles.length > 1 ? p.roles[0] + " & " + p.roles[1] : p.roles[0];
      document.title = p.name + " — " + roleTitle;
    }

    var rolesEl = $("#hero-roles");
    if (rolesEl && Array.isArray(p.roles) && p.roles.length) {
      rolesEl.innerHTML = p.roles.map(function (role) { return "<span>" + esc(role) + "</span>"; }).join('<i aria-hidden="true"></i>');
    }

    var portrait = $("#hero-portrait");
    if (portrait) {
      if (p.portrait) portrait.setAttribute("src", p.portrait);
      portrait.setAttribute("alt", p.portraitAlt || p.name);
    }
    var placeholder = $("#hero-placeholder");
    if (placeholder) placeholder.hidden = !p.portraitIsPlaceholder;

    var floatCard = $("#hero-float");
    if (floatCard) {
      if (p.openToWork === false) {
        floatCard.hidden = true;
      } else {
        floatCard.hidden = false;
        setText("#hero-float-note", p.availabilityNote || "Freelance & full-time");
      }
    }

    var statsEl = $("#hero-stats");
    if (statsEl && Array.isArray(C.heroStats)) {
      statsEl.innerHTML = C.heroStats.map(function (stat) {
        return '<div class="stat">' +
          '<dt class="stat__label">' + esc(stat.label) + "</dt>" +
          '<dd class="stat__value">' + esc(stat.value) +
          (stat.suffix ? '<span class="stat__suffix">' + esc(stat.suffix) + "</span>" : "") +
          "</dd></div>";
      }).join("");
    }
  }

  /* ------------------------------------------------------------------
     Skill ticker
     ------------------------------------------------------------------ */
  function renderTicker() {
    var track = $("#ticker-track");
    var items = C.tickerItems || [];
    if (!track || !items.length) return;
    var list = items.concat(items); // repeat so the loop stays seamless on wide screens
    var group = '<div class="ticker__group">' + list.map(function (item) {
      return '<span class="ticker__item">' + esc(item) + '<span class="ticker__star"></span></span>';
    }).join("") + "</div>";
    track.innerHTML = group + group;
  }

  /* ------------------------------------------------------------------
     Navigation (desktop + mobile) and footer quick links
     ------------------------------------------------------------------ */
  function navItemHTML(item, mobile) {
    var cls = mobile ? "mobile-menu__link" : "nav__link";
    if (item.id === "resume") {
      if (hasResumeFile()) {
        return '<a class="' + cls + '" href="' + esc(C.profile.resumeUrl) + '" target="_blank" rel="noopener">' +
          "Resume" + icon("fileText", mobile ? "icon" : "icon") +
          '<span class="sr-only"> (PDF, opens in a new tab)</span></a>';
      }
      return '<button class="' + cls + '" type="button" data-resume-open aria-haspopup="dialog">' +
        "Resume" + icon("fileText", "icon") + "</button>";
    }
    return '<a class="' + cls + '" href="#' + item.id + '" data-nav="' + item.id + '">' +
      esc(item.label) + (mobile ? icon("arrowUpRight", "icon") : "") + "</a>";
  }

  function renderNav() {
    var nav = $("#primary-nav");
    if (nav) {
      nav.innerHTML = NAV_ITEMS.map(function (item) { return navItemHTML(item, false); }).join("");
    }
    var mobileMenu = $("#mobile-menu");
    if (mobileMenu) {
      mobileMenu.innerHTML =
        '<nav class="mobile-menu__nav" aria-label="Mobile">' +
        NAV_ITEMS.map(function (item) { return navItemHTML(item, true); }).join("") +
        "</nav>" +
        '<div class="mobile-menu__foot">' +
        '<a class="btn btn--primary btn--lg btn--block" href="' + esc(contactMailto()) + '" data-mailto>Let\'s Talk ' + icon("arrowUpRight", "icon icon--ne") + "</a>" +
        '<a class="mobile-menu__mail" href="mailto:' + esc(C.profile.email) + '">' + icon("mail") + "<span>" + esc(C.profile.email) + "</span></a>" +
        "</div>";
    }
  }

  /* ------------------------------------------------------------------
     Selected projects
     ------------------------------------------------------------------ */
  function projectHTML(project, index) {
    var theme = PROJECT_THEMES[project.id] || PROJECT_THEMES.fallback;
    var gallery = Array.isArray(project.gallery) ? project.gallery : [];
    var hasGallery = gallery.length > 0;
    var ratio = project.coverRatio || "808 / 632";
    var imgW = project.coverWidth || (project.id === "rentease" ? 1400 : 808);
    var imgH = project.coverHeight || (project.id === "rentease" ? 1050 : 632);
    var titleId = "project-" + project.id;
    var linkUrl = project.url || project.behanceUrl;
    var linkLabel = project.linkLabel || "View Case Study";
    var linkSr = project.linkSr || (" for " + project.name + " on Behance (opens in a new tab)");

    var metaItems = [
      { label: "Role", value: project.role },
      { label: "Context", value: project.team },
      { label: "Tools", value: project.tools }
    ].concat(Array.isArray(project.extraMeta) ? project.extraMeta : []).filter(function (item) {
      return item && item.value;
    });

    var shot =
      '<span class="project__shot">' +
        '<img class="project__img" src="' + esc(project.cover) + '" alt="' + esc(project.coverAlt || project.name + " cover") + '"' +
          ' width="' + imgW + '" height="' + imgH + '" loading="lazy" decoding="async" style="--ratio: ' + esc(ratio) + ';">' +
        (project.coverIsPlaceholder ? '<span class="project__flag">' + icon("info") + "Placeholder cover</span>" : "") +
        (hasGallery ? '<span class="project__peek">' + icon("expand") + "Preview screens " +
          '<span class="project__peek-count">' + gallery.length + "</span></span>" : "") +
      "</span>";

    var frame = hasGallery
      ? '<button class="project__frame project__frame--btn" type="button" data-gallery="' + esc(project.id) + '" aria-haspopup="dialog" aria-label="Preview ' + gallery.length + " screens from the " + esc(project.name) + ' case study">' + shot + "</button>"
      : '<div class="project__frame">' + shot + "</div>";

    return (
      '<article class="project" aria-labelledby="' + titleId + '">' +
        '<div class="project__media" style="--tint: ' + theme.tint + "; --tint-2: " + theme.tint2 + "; --halo: " + theme.halo + ';" data-reveal>' + frame + "</div>" +
        '<div class="project__body" data-reveal style="--reveal-delay: 90ms">' +
          '<div class="project__kicker">' +
            '<span class="project__num" aria-hidden="true">' + pad2(index + 1) + "</span>" +
            '<span class="project__cat">' + esc(project.category) + "</span>" +
          "</div>" +
          '<h3 class="project__name" id="' + titleId + '">' + esc(project.name) + "</h3>" +
          '<p class="project__subtitle">' + esc(project.subtitle) + "</p>" +
          '<p class="project__desc">' + esc(project.description) + "</p>" +
          (project.recognition ? '<p class="project__recognition">' + icon("award") + "<span>" + esc(project.recognition) + "</span></p>" : "") +
          '<dl class="project__meta">' +
            metaItems.map(function (item) {
              return '<div class="meta__item"><dt>' + esc(item.label) + "</dt><dd>" + esc(item.value) + "</dd></div>";
            }).join("") +
          "</dl>" +
          (project.placeholderNote ? '<p class="project__note">' + icon("info") + "<span>" + esc(project.placeholderNote) + "</span></p>" : "") +
          '<div class="project__actions">' +
            '<a class="btn btn--primary" href="' + esc(linkUrl) + '" target="_blank" rel="noopener noreferrer">' + esc(linkLabel) + ' ' +
              icon("arrowUpRight", "icon icon--ne") + '<span class="sr-only">' + esc(linkSr) + "</span></a>" +
            (hasGallery
              ? '<button class="btn btn--outline" type="button" data-gallery="' + esc(project.id) + '" aria-haspopup="dialog">' +
                  icon("expand") + "Preview Screens" + '<span class="sr-only"> for ' + esc(project.name) + " (" + gallery.length + " screens)</span></button>"
              : "") +
          "</div>" +
        "</div>" +
      "</article>"
    );
  }

  function renderWork() {
    var el = $("#work-content");
    if (!el) return;
    var w = C.work || {};
    el.innerHTML =
      '<header class="section-head section-head--split" data-reveal>' +
        '<div class="section-head__main">' +
          eyebrow(w.eyebrow || "Selected Projects", "01") +
          '<h2 class="section__title" id="work-title">' + esc(w.title || "Selected Projects") + "</h2>" +
        "</div>" +
        '<div class="section-head__side">' +
          '<p class="section__lead">' + esc(w.lead || "") + "</p>" +
          '<a class="link-arrow" href="' + esc(C.profile.behance) + '" target="_blank" rel="noopener noreferrer">' +
            esc(w.behanceLabel || "View Behance profile") + icon("arrowUpRight") +
            '<span class="sr-only"> (opens in a new tab)</span></a>' +
        "</div>" +
      "</header>" +
      '<div class="projects">' + (C.projects || []).map(projectHTML).join("") + "</div>";
  }

  /* ------------------------------------------------------------------
     About
     ------------------------------------------------------------------ */
  function renderAbout() {
    var el = $("#about-content");
    if (!el) return;
    var a = C.about;
    el.innerHTML =
      '<div class="about__grid">' +
        '<div class="about__main" data-reveal>' +
          eyebrow(a.eyebrow, "02", true) +
          '<h2 class="section__title section__title--light" id="about-title">' + esc(a.title) + "</h2>" +
          '<p class="about__lede">' + esc(a.lede) + "</p>" +
          (a.paragraphs || []).map(function (text) { return '<p class="about__text">' + esc(text) + "</p>"; }).join("") +
          '<blockquote class="philosophy">' +
            '<span class="philosophy__mark" aria-hidden="true">&ldquo;</span>' +
            '<span class="philosophy__label">Design philosophy</span>' +
            "<p>" + esc(a.philosophy) + "</p>" +
          "</blockquote>" +
          '<div class="about__sig">' + logoMark() +
            '<span class="about__sig-text"><strong>' + esc(C.profile.name) + "</strong><small>" + esc(C.profile.roles.join(" · ")) + "</small></span>" +
          "</div>" +
        "</div>" +
        '<div class="about__aside">' +
          '<div class="pillars">' +
            (a.pillars || []).map(function (pillar, i) {
              return '<article class="pillar" data-reveal style="--reveal-delay: ' + (i * 90) + 'ms">' +
                '<span class="pillar__icon">' + icon(pillar.icon) + "</span>" +
                '<div class="pillar__body"><h3 class="pillar__name">' + esc(pillar.title) + '</h3><p class="pillar__text">' + esc(pillar.text) + "</p></div>" +
              "</article>";
            }).join("") +
          "</div>" +
          '<div class="about__beyond" data-reveal style="--reveal-delay: 270ms">' +
            '<p class="about__beyond-title">' + esc(a.beyondTitle) + "</p>" +
            '<ul class="about__chips">' + (a.beyond || []).map(function (item) {
              return "<li>" + icon("check") + esc(item) + "</li>";
            }).join("") + "</ul>" +
          "</div>" +
        "</div>" +
      "</div>";
  }

  /* ------------------------------------------------------------------
     Skills & tools
     ------------------------------------------------------------------ */
  function renderSkills() {
    var el = $("#skills-content");
    if (!el) return;
    var s = C.skills;
    el.innerHTML =
      '<header class="section-head section-head--center" data-reveal>' +
        eyebrow(s.eyebrow, "03") +
        '<h2 class="section__title" id="skills-title">' + esc(s.title) + "</h2>" +
        '<p class="section__lead" style="margin: 18px auto 0;">' + esc(s.lead) + "</p>" +
      "</header>" +
      '<div class="skills__grid">' +
        '<div class="skills__col" data-reveal>' +
          '<h3 class="skills__col-title">' + esc(s.skillsTitle) +
            '<span class="skills__count" aria-hidden="true">' + pad2((s.items || []).length) + "</span></h3>" +
          '<div class="skill-grid">' +
            (s.items || []).map(function (item, i) {
              return '<article class="skill">' +
                '<span class="skill__num" aria-hidden="true">' + pad2(i + 1) + "</span>" +
                '<h4 class="skill__name">' + esc(item.name) + "</h4>" +
                '<p class="skill__text">' + esc(item.text) + "</p>" +
              "</article>";
            }).join("") +
          "</div>" +
        "</div>" +
        '<aside class="tools" aria-labelledby="tools-title" data-reveal style="--reveal-delay: 120ms">' +
          '<span class="tools__eyebrow">Toolkit</span>' +
          '<h3 class="tools__title" id="tools-title">' + esc(s.toolsTitle) + "</h3>" +
          '<ul class="tools__list">' +
            (s.tools || []).map(function (tool) {
              return '<li class="tool">' +
                '<span class="tool__icon">' + icon(tool.icon) + "</span>" +
                '<span class="tool__text"><span class="tool__name">' + esc(tool.name) + '</span><span class="tool__role">' + esc(tool.role) + "</span></span>" +
              "</li>";
            }).join("") +
          "</ul>" +
          (s.toolsNote ? '<p class="tools__note">' + icon("info") + "<span>" + esc(s.toolsNote) + "</span></p>" : "") +
        "</aside>" +
      "</div>";
  }

  /* ------------------------------------------------------------------
     Design process
     ------------------------------------------------------------------ */
  function renderProcess() {
    var el = $("#process-content");
    if (!el) return;
    var p = C.process;
    el.innerHTML =
      '<header class="section-head section-head--center" data-reveal>' +
        eyebrow(p.eyebrow, "04") +
        '<h2 class="section__title" id="process-title">' + esc(p.title) + "</h2>" +
        '<p class="section__lead" style="margin: 18px auto 0;">' + esc(p.lead) + "</p>" +
      "</header>" +
      '<ol class="process-steps">' +
        (p.steps || []).map(function (step, i) {
          return '<li class="step" data-reveal style="--reveal-delay: ' + (i * 80) + 'ms">' +
            '<div class="step__rail"><span class="step__num">' + pad2(i + 1) + "</span></div>" +
            '<div class="step__card">' +
              '<span class="step__icon">' + icon(step.icon) + "</span>" +
              '<h3 class="step__name">' + esc(step.name) + "</h3>" +
              '<p class="step__text">' + esc(step.text) + "</p>" +
            "</div>" +
          "</li>";
        }).join("") +
      "</ol>" +
      (p.note ? '<p class="process__note" data-reveal>' + icon("sparkles") + "<span>" + esc(p.note) + "</span></p>" : "");
  }

  /* ------------------------------------------------------------------
     Contact
     ------------------------------------------------------------------ */
  function renderContact() {
    var el = $("#contact-content");
    if (!el) return;
    var c = C.contact;
    var p = C.profile;
    var mail = contactMailto();

    function card(href, iconName, label, value, ariaLabel, external) {
      return '<a class="contact-card" href="' + esc(href) + '"' +
        (external ? ' target="_blank" rel="noopener noreferrer"' : "") +
        ' aria-label="' + esc(ariaLabel) + '">' +
        '<span class="contact-card__icon">' + icon(iconName) + "</span>" +
        '<span class="contact-card__text"><span class="contact-card__label">' + esc(label) + '</span><span class="contact-card__value">' + esc(value) + "</span></span>" +
        '<span class="contact-card__arrow">' + icon("arrowUpRight") + "</span>" +
      "</a>";
    }

    var heading = c.heading || "Have a Project in Mind? Let's Create Something Meaningful.";
    var splitAt = heading.indexOf("? ") + 2;
    var headingHTML = splitAt > 1
      ? esc(heading.slice(0, splitAt)) + '<span class="text-teal">' + esc(heading.slice(splitAt)) + "</span>"
      : esc(heading);

    el.innerHTML =
      '<header class="section-head section-head--center" data-reveal>' +
        eyebrow(c.eyebrow, "05", true) +
        '<h2 class="section__title section__title--light section__title--xl" id="contact-title">' + headingHTML + "</h2>" +
        '<p class="section__lead section__lead--light">' + esc(c.text) + "</p>" +
      "</header>" +
      '<div class="contact__actions" data-reveal style="--reveal-delay: 80ms">' +
        '<a class="btn btn--light btn--lg" href="' + esc(mail) + '">' + icon("mail") + "Send Me an Email</a>" +
        '<button class="btn btn--outline-light btn--lg" type="button" data-copy-email="' + esc(p.email) + '">' + icon("copy") + "Copy Email</button>" +
      "</div>" +
      '<div class="contact__cards" data-reveal style="--reveal-delay: 140ms">' +
        card(mail, "mail", "Email", p.email, "Email " + p.name + " at " + p.email, false) +
        card("tel:" + p.phoneHref, "phone", "Phone", p.phoneDisplay, "Call " + p.name + " at " + p.phoneDisplay, false) +
        card(p.linkedin, "linkedin", "LinkedIn", "Connect on LinkedIn", p.name + " on LinkedIn (opens in a new tab)", true) +
        card(p.behance, "behance", "Behance", "View Behance Portfolio", p.name + " on Behance (opens in a new tab)", true) +
      "</div>";
  }

  /* ------------------------------------------------------------------
     Footer
     ------------------------------------------------------------------ */
  function renderFooter() {
    var el = $("#footer-content");
    if (!el) return;
    var p = C.profile;
    var f = C.footer || {};
    var quick = [
      { href: "#home", label: "Home" },
      { href: "#about", label: "About" },
      { href: "#work", label: "Projects" },
      { href: "#process", label: "Design Process" },
      { resume: true, label: "Resume" },
      { href: "#contact", label: "Contact" }
    ];
    var quickHTML = quick.map(function (item) {
      if (item.resume) {
        return "<li>" + (hasResumeFile()
          ? '<a class="footer__link" href="' + esc(p.resumeUrl) + '" target="_blank" rel="noopener">Resume<span class="sr-only"> (PDF, opens in a new tab)</span></a>'
          : '<button class="footer__link" type="button" data-resume-open aria-haspopup="dialog">Resume</button>') + "</li>";
      }
      return '<li><a class="footer__link" href="' + item.href + '">' + esc(item.label) + "</a></li>";
    }).join("");

    el.innerHTML =
      '<div class="footer__top">' +
        '<div class="footer__brand">' +
          '<a class="brand brand--light" href="#home" aria-label="' + esc(p.name) + ' — back to top">' +
            logoMark("logo-mark brand__mark") +
            '<span class="brand__text"><span class="brand__name">' + esc(p.name) + '</span><span class="brand__role">Product Designer</span></span>' +
          "</a>" +
          '<p class="footer__tagline">' + esc(f.tagline || p.heroIntro) + "</p>" +
          '<div class="footer__socials">' +
            '<a class="social-link" href="' + esc(p.linkedin) + '" target="_blank" rel="noopener noreferrer" aria-label="' + esc(p.name) + ' on LinkedIn (opens in a new tab)">' + icon("linkedin") + "</a>" +
            '<a class="social-link" href="' + esc(p.behance) + '" target="_blank" rel="noopener noreferrer" aria-label="' + esc(p.name) + ' on Behance (opens in a new tab)">' + icon("behance") + "</a>" +
            '<a class="social-link" href="' + esc(contactMailto()) + '" aria-label="Email ' + esc(p.name) + '">' + icon("mail") + "</a>" +
          "</div>" +
        "</div>" +
        '<nav class="footer__col" aria-label="Footer quick links">' +
          '<h2 class="footer__heading">Quick links</h2>' +
          '<ul class="footer__list">' + quickHTML + "</ul>" +
        "</nav>" +
        '<div class="footer__col">' +
          '<h2 class="footer__heading">Get in touch</h2>' +
          '<ul class="footer__list">' +
            '<li><a class="footer__link" href="' + esc(contactMailto()) + '">' + esc(p.email) + "</a></li>" +
            '<li><a class="footer__link" href="tel:' + esc(p.phoneHref) + '">' + esc(p.phoneDisplay) + "</a></li>" +
            '<li><span class="footer__link" style="cursor:default;">' + icon("pin") + "<span>" + esc(p.location) + "</span></span></li>" +
          "</ul>" +
        "</div>" +
      "</div>" +
      '<div class="footer__bottom">' +
        "<p>&copy; " + new Date().getFullYear() + " " + esc(p.name) + ". All rights reserved.</p>" +
        '<p class="footer__roles">' + esc(p.roles.join(" · ")) + "</p>" +
      "</div>";
  }

  /* ------------------------------------------------------------------
     Résumé dialog content (used when no PDF has been linked yet)
     ------------------------------------------------------------------ */
  function renderResume() {
    var body = $("#resume-body");
    var foot = $("#resume-foot");
    if (!body || !foot || !C.resume) return;
    var r = C.resume;

    body.innerHTML =
      '<p class="resume__summary">' + esc(r.summary) + "</p>" +
      '<dl class="resume__facts">' +
        (r.facts || []).map(function (fact) {
          return '<div class="resume__fact"><dt>' + esc(fact.label) + "</dt><dd>" + esc(fact.value) + "</dd></div>";
        }).join("") +
      "</dl>" +
      '<h3 class="resume__sub">Core strengths</h3>' +
      '<div class="chip-row">' + (r.strengths || []).map(function (s) { return '<span class="chip">' + esc(s) + "</span>"; }).join("") + "</div>" +
      '<h3 class="resume__sub">Tools</h3>' +
      '<div class="chip-row">' + (r.tools || []).map(function (t) { return '<span class="chip chip--tool">' + esc(t) + "</span>"; }).join("") + "</div>" +
      '<h3 class="resume__sub">Selected work</h3>' +
      '<ol class="resume__work">' +
        (C.projects || []).map(function (project, i) {
          return "<li><span class=\"resume__work-num\">" + pad2(i + 1) + "</span>" +
            '<span><a href="' + esc(project.url || project.behanceUrl) + '" target="_blank" rel="noopener noreferrer">' + esc(project.name) + "</a> " +
            "<small>— " + esc(project.subtitle) + "</small></span></li>";
        }).join("") +
      "</ol>";

    var requestBody = "Hi Charity,\n\nI'd love to receive a copy of your full résumé.\n\nThank you,\n";
    var requestHref = mailtoHref(C.profile.email, "Résumé request — " + C.profile.name, requestBody);
    foot.innerHTML =
      '<a class="btn btn--primary" href="' + esc(requestHref) + '">' + icon("mail") + "Request Full Résumé</a>" +
      '<button class="btn btn--outline" type="button" data-resume-close>Close</button>';
  }

  /* ------------------------------------------------------------------
     Structured data (JSON-LD) for search engines
     ------------------------------------------------------------------ */
  function injectStructuredData() {
    var p = C.profile;
    var isWeb = /^https?:$/.test(window.location.protocol);
    var base = isWeb ? window.location.origin + window.location.pathname.replace(/index\.html?$/i, "") : "";
    var personId = (base ? base + "#person" : "#person");
    var metaDescription = $('meta[name="description"]');

    var person = {
      "@type": "Person",
      "@id": personId,
      "name": p.name,
      "jobTitle": p.roles.join(" | "),
      "description": p.heroIntro,
      "url": base || undefined,
      "image": p.portrait ? (base ? base + p.portrait : p.portrait) : undefined,
      "email": "mailto:" + p.email,
      "telephone": p.phoneDisplay,
      "address": { "@type": "PostalAddress", "addressCountry": p.location },
      "sameAs": [p.behance, p.linkedin],
      "knowsAbout": (C.skills && C.skills.items ? C.skills.items.map(function (s) { return s.name; }) : []).concat(["Figma", "FigJam", "Canva", "CorelDRAW", "Adobe Photoshop"])
    };
    var graph = [
      person,
      {
        "@type": "ProfilePage",
        "@id": (base ? base + "#profile" : "#profile"),
        "name": doc.title,
        "description": metaDescription ? metaDescription.getAttribute("content") : "",
        "mainEntity": { "@id": personId },
        "isPartOf": { "@type": "WebSite", "name": p.name + " — Portfolio", "url": base || undefined }
      },
      {
        "@type": "ItemList",
        "name": "Selected Projects",
        "itemListElement": (C.projects || []).map(function (project, i) {
          return {
            "@type": "ListItem",
            "position": i + 1,
            "name": project.name + " — " + project.subtitle,
            "url": project.url || project.behanceUrl
          };
        })
      }
    ];
    var script = doc.createElement("script");
    script.type = "application/ld+json";
    script.textContent = JSON.stringify({ "@context": "https://schema.org", "@graph": graph });
    doc.head.appendChild(script);
  }

  /* ------------------------------------------------------------------
     Reveal-on-scroll
     ------------------------------------------------------------------ */
  function initReveal() {
    var items = $$("[data-reveal]");
    if (!items.length) return;
    if (!("IntersectionObserver" in window) || reduceMotion.matches) {
      items.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -7% 0px", threshold: 0.08 });
    items.forEach(function (el) { observer.observe(el); });

    if (reduceMotion.addEventListener) {
      reduceMotion.addEventListener("change", function (event) {
        if (event.matches) {
          items.forEach(function (el) { el.classList.add("is-visible"); });
        }
      });
    }
  }

  /* ------------------------------------------------------------------
     Toast + clipboard
     ------------------------------------------------------------------ */
  var toastTimer = null;
  function showToast(message, iconName) {
    var toast = $("#toast");
    if (!toast) return;
    toast.innerHTML = icon(iconName || "check") + "<span>" + esc(message) + "</span>";
    toast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () { toast.classList.remove("is-visible"); }, 3200);
  }
  function legacyCopy(text) {
    try {
      var area = doc.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.top = "-1000px";
      area.style.opacity = "0";
      doc.body.appendChild(area);
      area.select();
      area.setSelectionRange(0, area.value.length);
      var ok = doc.execCommand("copy");
      doc.body.removeChild(area);
      return ok;
    } catch (error) {
      return false;
    }
  }
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(function () { return true; }).catch(function () { return legacyCopy(text); });
    }
    return Promise.resolve(legacyCopy(text));
  }
  function copyEmail(email) {
    copyText(email).then(function (ok) {
      if (ok) showToast("Email address copied to clipboard");
      else showToast("Email: " + email, "mail");
    });
  }

  /* ------------------------------------------------------------------
     Dialogs: résumé + screen lightbox
     ------------------------------------------------------------------ */
  var dialogResume = null;
  var dialogLightbox = null;
  var lb = { project: null, slides: [], index: 0, touchX: null, touchY: null };

  function syncBodyLock() {
    var anyOpen = [dialogResume, dialogLightbox].some(function (dialog) { return dialog && dialog.open; });
    root.classList.toggle("modal-open", anyOpen);
  }
  function openDialog(dialog) {
    if (!dialog || dialog.open) return;
    if (dialog.showModal) dialog.showModal();
    else dialog.setAttribute("open", "");
    syncBodyLock();
  }
  function closeDialog(dialog) {
    if (!dialog || !dialog.open) return;
    if (dialog.close) dialog.close();
    else dialog.removeAttribute("open");
    syncBodyLock();
  }

  function renderLightboxThumbs() {
    var wrap = $("#lightbox-thumbs");
    if (!wrap) return;
    wrap.innerHTML = lb.slides.map(function (slide, i) {
      return '<button class="lightbox__thumb" type="button" data-lb-index="' + i + '" aria-label="Show screen ' + (i + 1) + ": " + esc(slide.label || "project screen") + '">' +
        '<img src="' + esc(slide.src) + '" alt="" loading="lazy" decoding="async"></button>';
    }).join("");
  }

  function showSlide(index) {
    var total = lb.slides.length;
    if (!total) return;
    lb.index = ((index % total) + total) % total;
    var slide = lb.slides[lb.index];
    var img = $("#lightbox-img");
    if (!img) return;
    img.setAttribute("src", slide.src);
    img.setAttribute("alt", slide.alt || ((lb.project ? lb.project.name : "Project") + " — " + (slide.label || "screen")));
    var caption = $("#lightbox-caption");
    if (caption) {
      caption.innerHTML = '<span class="lightbox__label">' + esc(slide.label || "Screen") + "</span>" + esc(slide.caption || "");
    }
    var counter = $("#lightbox-count");
    if (counter) counter.textContent = (lb.index + 1) + " / " + total;
    var thumbs = $$(".lightbox__thumb", $("#lightbox-thumbs"));
    thumbs.forEach(function (thumb, i) {
      if (i === lb.index) thumb.setAttribute("aria-current", "true");
      else thumb.removeAttribute("aria-current");
    });
    var thumbsWrap = $("#lightbox-thumbs");
    var active = thumbs[lb.index];
    if (thumbsWrap && active && thumbsWrap.scrollTo) {
      var wrapRect = thumbsWrap.getBoundingClientRect();
      var activeRect = active.getBoundingClientRect();
      var delta = (activeRect.left - wrapRect.left) - (thumbsWrap.clientWidth - activeRect.width) / 2;
      thumbsWrap.scrollTo({ left: Math.max(0, thumbsWrap.scrollLeft + delta), behavior: scrollBehavior() });
    }
    // Warm up the neighbouring slides
    [-1, 1].forEach(function (offset) {
      var neighbour = lb.slides[(lb.index + offset + total) % total];
      if (neighbour) { var pre = new Image(); pre.src = neighbour.src; }
    });
  }

  function openLightbox(projectId) {
    var project = (C.projects || []).filter(function (p) { return p.id === projectId; })[0];
    if (!project || !project.gallery || !project.gallery.length || !dialogLightbox) return;
    lb.project = project;
    lb.slides = project.gallery.slice();
    lb.index = 0;
    setText("#lightbox-title", project.name + " — " + project.subtitle);
    setText("#lightbox-eyebrow", project.category + " · Screen preview");
    renderLightboxThumbs();
    showSlide(0);
    openDialog(dialogLightbox);
  }

  /* ------------------------------------------------------------------
     Header, mobile menu, scroll UI, back-to-top
     ------------------------------------------------------------------ */
  var header = null;
  var menuToggle = null;
  var mobileMenu = null;
  var activeSection = null;

  function openMobileMenu() {
    if (!mobileMenu) return;
    mobileMenu.hidden = false;
    header.classList.add("menu-open");
    menuToggle.setAttribute("aria-expanded", "true");
    menuToggle.setAttribute("aria-label", "Close menu");
  }
  function closeMobileMenu(returnFocus) {
    if (!mobileMenu || mobileMenu.hidden) return;
    mobileMenu.hidden = true;
    header.classList.remove("menu-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open menu");
    if (returnFocus && menuToggle) menuToggle.focus();
  }

  function setActiveNav(id) {
    $$("[data-nav]").forEach(function (link) {
      if (link.getAttribute("data-nav") === id) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  }

  function updateScrollUI() {
    var y = window.scrollY || window.pageYOffset || 0;
    if (header) header.classList.toggle("is-scrolled", y > 14);

    var docHeight = root.scrollHeight - window.innerHeight;
    var progress = docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0;
    var bar = $("#scroll-progress-bar");
    if (bar) bar.style.transform = "scaleX(" + progress.toFixed(4) + ")";

    var toTop = $("#to-top");
    if (toTop) {
      if (y > 680) { if (toTop.hidden) toTop.hidden = false; }
      else if (!toTop.hidden) toTop.hidden = true;
    }

    var probe = y + 140 + Math.min(window.innerHeight * 0.22, 180);
    var current = "home";
    ["home", "work", "about", "contact"].forEach(function (id) {
      var section = doc.getElementById(id);
      if (!section) return;
      var top = section.getBoundingClientRect().top + y;
      if (top <= probe) current = id;
    });
    if (docHeight > 0 && y >= docHeight - 4) current = "contact";

    if (current !== activeSection) {
      activeSection = current;
      setActiveNav(current);
    }
  }

  var scrollTicking = false;
  function onScroll() {
    if (scrollTicking) return;
    scrollTicking = true;
    window.requestAnimationFrame(function () {
      scrollTicking = false;
      updateScrollUI();
    });
  }

  /* ------------------------------------------------------------------
     Event wiring
     ------------------------------------------------------------------ */
  function bindEvents() {
    header = $("#site-header");
    menuToggle = $("#menu-toggle");
    mobileMenu = $("#mobile-menu");
    dialogResume = $("#resume-dialog");
    dialogLightbox = $("#lightbox");

    /* Mobile menu toggle */
    if (menuToggle && mobileMenu) {
      menuToggle.addEventListener("click", function () {
        if (mobileMenu.hidden) openMobileMenu();
        else closeMobileMenu();
      });
    }

    /* Desktop nav click: reflect active state immediately */
    if ($("#primary-nav")) {
      $("#primary-nav").addEventListener("click", function (event) {
        var link = event.target.closest("[data-nav]");
        if (link) {
          activeSection = link.getAttribute("data-nav");
          setActiveNav(activeSection);
        }
      });
    }

    /* One delegated click handler for dynamic controls */
    doc.addEventListener("click", function (event) {
      var target = event.target;

      /* Close the mobile menu after choosing an item or tapping outside */
      if (mobileMenu && !mobileMenu.hidden) {
        if (target.closest("#mobile-menu a, #mobile-menu button")) {
          closeMobileMenu();
        } else if (!target.closest("#mobile-menu") && !target.closest("#menu-toggle")) {
          closeMobileMenu();
        }
      }

      var resumeOpener = target.closest("[data-resume-open]");
      if (resumeOpener) {
        event.preventDefault();
        openDialog(dialogResume);
        return;
      }
      var resumeCloser = target.closest("[data-resume-close]");
      if (resumeCloser) {
        closeDialog(dialogResume);
        return;
      }
      var galleryBtn = target.closest("[data-gallery]");
      if (galleryBtn) {
        event.preventDefault();
        openLightbox(galleryBtn.getAttribute("data-gallery"));
        return;
      }
      var copyBtn = target.closest("[data-copy-email]");
      if (copyBtn) {
        copyEmail(copyBtn.getAttribute("data-copy-email"));
      }
    });

    /* Dialog behaviour: backdrop click, close events, focus lock class */
    [dialogResume, dialogLightbox].forEach(function (dialog) {
      if (!dialog) return;
      dialog.addEventListener("click", function (event) {
        if (event.target === dialog) closeDialog(dialog);
      });
      dialog.addEventListener("close", function () {
        syncBodyLock();
        if (dialog === dialogLightbox) {
          lb.project = null;
          var img = $("#lightbox-img");
          if (img) img.removeAttribute("src");
        }
      });
    });

    /* Lightbox controls */
    var lbPrev = $("#lightbox-prev");
    var lbNext = $("#lightbox-next");
    if (lbPrev) lbPrev.addEventListener("click", function () { showSlide(lb.index - 1); });
    if (lbNext) lbNext.addEventListener("click", function () { showSlide(lb.index + 1); });
    var lbClose = $("#lightbox-close");
    if (lbClose) lbClose.addEventListener("click", function () { closeDialog(dialogLightbox); });
    var lbThumbs = $("#lightbox-thumbs");
    if (lbThumbs) {
      lbThumbs.addEventListener("click", function (event) {
        var thumb = event.target.closest("[data-lb-index]");
        if (thumb) showSlide(Number(thumb.getAttribute("data-lb-index")));
      });
    }
    if (dialogLightbox) {
      dialogLightbox.addEventListener("keydown", function (event) {
        if (event.key === "ArrowRight") { event.preventDefault(); showSlide(lb.index + 1); }
        else if (event.key === "ArrowLeft") { event.preventDefault(); showSlide(lb.index - 1); }
        else if (event.key === "Home") { event.preventDefault(); showSlide(0); }
        else if (event.key === "End") { event.preventDefault(); showSlide(lb.slides.length - 1); }
      });
    }
    var lbStage = $("#lightbox-stage");
    if (lbStage) {
      lbStage.addEventListener("touchstart", function (event) {
        var touch = event.changedTouches[0];
        lb.touchX = touch.clientX;
        lb.touchY = touch.clientY;
      }, { passive: true });
      lbStage.addEventListener("touchend", function (event) {
        if (lb.touchX == null) return;
        var touch = event.changedTouches[0];
        var dx = touch.clientX - lb.touchX;
        var dy = touch.clientY - lb.touchY;
        lb.touchX = null;
        if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.4) {
          showSlide(lb.index + (dx < 0 ? 1 : -1));
        }
      }, { passive: true });
    }

    /* Escape closes the mobile menu */
    doc.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && mobileMenu && !mobileMenu.hidden) {
        closeMobileMenu(true);
      }
    });

    /* Reset the menu when resizing up to desktop */
    window.addEventListener("resize", function () {
      if (window.innerWidth > 980 && mobileMenu && !mobileMenu.hidden) closeMobileMenu();
    });

    /* Back to top */
    var toTop = $("#to-top");
    if (toTop) {
      toTop.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: scrollBehavior() });
        var brand = $(".brand");
        window.setTimeout(function () {
          if (brand && brand.focus) brand.focus({ preventScroll: true });
        }, reduceMotion.matches ? 0 : 620);
      });
    }

    /* Scroll UI */
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    window.addEventListener("load", updateScrollUI);
    updateScrollUI();
  }

  /* ------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------ */
  function bindMailtoLinks() {
    var href = contactMailto();
    $$("[data-mailto]").forEach(function (el) { el.setAttribute("href", href); });
  }

  function init() {
    hydrateHero();
    renderTicker();
    renderWork();
    renderAbout();
    renderSkills();
    renderProcess();
    renderContact();
    renderFooter();
    renderResume();
    renderNav();
    bindMailtoLinks();
    injectStructuredData();
    bindEvents();
    initReveal();
  }

  if (doc.readyState === "loading") doc.addEventListener("DOMContentLoaded", init);
  else init();
})();
