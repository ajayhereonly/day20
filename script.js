/* ==========================================================
   ACADEMY CONTACT DETAILS: edit these to your real details.
   phone / whatsapp: digits only, with country code (91 for India)
   ========================================================== */
const ACADEMY = {
  phoneDisplay: "+91 XXXXX XXXXX",
  phone: "910000000000",
  whatsapp: "910000000000",
  email: "info@trishakti.example",
  address: "Academy Road, Your City",
};

(function () {
  "use strict";

  /* ---- Contact links ---- */
  const tel = "tel:+" + ACADEMY.phone;
  const wa = "https://wa.me/" + ACADEMY.whatsapp;
  document.querySelectorAll("[data-contact]").forEach(function (el) {
    switch (el.dataset.contact) {
      case "phone": el.href = tel; el.textContent = ACADEMY.phoneDisplay; break;
      case "phone-bar": el.href = tel; break;
      case "whatsapp":
      case "whatsapp-bar": el.href = wa; el.target = "_blank"; el.rel = "noopener"; break;
      case "email": el.href = "mailto:" + ACADEMY.email; el.textContent = ACADEMY.email; break;
      case "address": el.textContent = ACADEMY.address; break;
    }
  });

  /* ---- Year ---- */
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  /* ---- Mobile menu ---- */
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.getElementById("site-nav");
  function setMenu(open) {
    toggle.setAttribute("aria-expanded", String(open));
    nav.classList.toggle("is-open", open);
    document.body.classList.toggle("menu-open", open);
  }
  toggle.addEventListener("click", function () {
    setMenu(toggle.getAttribute("aria-expanded") !== "true");
  });
  nav.addEventListener("click", function (e) {
    if (e.target.closest("a")) setMenu(false);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && nav.classList.contains("is-open")) { setMenu(false); toggle.focus(); }
  });
  window.matchMedia("(min-width: 981px)").addEventListener("change", function (m) { if (m.matches) setMenu(false); });

  /* ---- Generic tabs (keyboard: arrows, Home, End) ---- */
  function initTabs(tablist, onChange) {
    const tabs = Array.from(tablist.querySelectorAll('[role="tab"]'));
    function select(tab, focus) {
      tabs.forEach(function (t) {
        const on = t === tab;
        t.setAttribute("aria-selected", String(on));
        t.tabIndex = on ? 0 : -1;
        t.classList.toggle("is-active", on);
        document.getElementById(t.getAttribute("aria-controls")).hidden = !on;
      });
      if (focus) tab.focus();
      if (onChange) onChange(tabs.indexOf(tab), tabs);
    }
    tabs.forEach(function (t, i) {
      t.addEventListener("click", function () { select(t, false); });
      t.addEventListener("keydown", function (e) {
        let n = null;
        if (e.key === "ArrowRight") n = (i + 1) % tabs.length;
        else if (e.key === "ArrowLeft") n = (i - 1 + tabs.length) % tabs.length;
        else if (e.key === "Home") n = 0;
        else if (e.key === "End") n = tabs.length - 1;
        if (n !== null) { e.preventDefault(); select(tabs[n], true); }
      });
    });
    return select;
  }

  /* Exam tabs */
  const examTabs = document.querySelector(".tabs");
  if (examTabs) initTabs(examTabs);

  /* SSB day track: progress line fills to the chosen day */
  const track = document.querySelector(".ssb-track");
  if (track) {
    const fill = track.querySelector(".ssb-line-fill");
    initTabs(track, function (index, tabs) {
      tabs.forEach(function (t, i) { t.classList.toggle("is-done", i < index); });
      fill.style.width = (index / (tabs.length - 1)) * 100 + "%";
    });
  }

  /* ---- Course card → preselect course in form ---- */
  const courseSelect = document.getElementById("f-course");
  document.querySelectorAll("[data-course]").forEach(function (a) {
    a.addEventListener("click", function () {
      const want = a.dataset.course;
      Array.from(courseSelect.options).forEach(function (o) { if (o.text === want) courseSelect.value = o.value || o.text; });
      clearError(courseSelect);
    });
  });

  /* ---- Enquiry form → WhatsApp ---- */
  const form = document.getElementById("enquiry-form");
  function showError(input, show) {
    const err = document.getElementById(input.getAttribute("aria-describedby"));
    input.setAttribute("aria-invalid", show ? "true" : "false");
    if (err) err.hidden = !show;
  }
  function clearError(input) { showError(input, false); }

  const rules = {
    name: function (v) { return v.trim().length >= 2; },
    phone: function (v) { return /^(\+?91[\s-]?)?[6-9]\d{9}$/.test(v.replace(/[\s-]/g, "")); },
    course: function (v) { return v !== ""; },
  };
  Object.keys(rules).forEach(function (name) {
    const input = form.elements[name];
    input.addEventListener("input", function () { if (input.getAttribute("aria-invalid") === "true" && rules[name](input.value)) clearError(input); });
    input.addEventListener("change", function () { if (rules[name](input.value)) clearError(input); });
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    let firstBad = null;
    Object.keys(rules).forEach(function (name) {
      const input = form.elements[name];
      const ok = rules[name](input.value);
      showError(input, !ok);
      if (!ok && !firstBad) firstBad = input;
    });
    if (firstBad) { firstBad.focus(); return; }

    const f = form.elements;
    const lines = [
      "Hello Trishakti Defence Academy, I would like free counselling.",
      "Name: " + f.name.value.trim(),
      "Mobile: " + f.phone.value.trim(),
      "Course: " + f.course.value,
    ];
    if (f.level.value.trim()) lines.push("Class/degree: " + f.level.value.trim());
    if (f.message.value.trim()) lines.push("Message: " + f.message.value.trim());
    window.open(wa + "?text=" + encodeURIComponent(lines.join("\n")), "_blank", "noopener");
  });
})();
