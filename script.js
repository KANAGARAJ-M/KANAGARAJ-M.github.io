(function () {
  "use strict";

  // 1. Typing / Role Rotator in Hero
  const roleEl = document.getElementById("role-rotator");
  const roles = [
    "Software Developer",
    "Open Source Contributor",
    "Creator of SENG Language"
  ];

  if (roleEl) {
    let roleIdx = 0;
    let charIdx = roles[0].length;
    let isDeleting = true;

    function tickRole() {
      const current = roles[roleIdx];
      if (isDeleting) {
        charIdx -= 1;
        roleEl.textContent = current.slice(0, charIdx);
        if (charIdx === 0) {
          isDeleting = false;
          roleIdx = (roleIdx + 1) % roles.length;
          setTimeout(tickRole, 320);
          return;
        }
        setTimeout(tickRole, 36);
      } else {
        charIdx += 1;
        roleEl.textContent = current.slice(0, charIdx);
        if (charIdx === current.length) {
          isDeleting = true;
          setTimeout(tickRole, 1800);
          return;
        }
        setTimeout(tickRole, 62);
      }
    }

    setTimeout(tickRole, 1800);
  }

  // 2. Scroll Progress Bar & Active Nav Link
  const progressBar = document.getElementById("scroll-progress");
  const navLinks = document.querySelectorAll(".nav a");
  const sections = document.querySelectorAll("main section[id]");

  function updateScroll() {
    if (progressBar) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
      progressBar.style.transform = `scaleX(${ratio})`;
    }

    let currentId = "";
    sections.forEach((sec) => {
      const rect = sec.getBoundingClientRect();
      if (rect.top <= 140) {
        currentId = sec.id;
      }
    });

    navLinks.forEach((link) => {
      const href = link.getAttribute("href");
      link.classList.toggle("is-active", href === `#${currentId}`);
    });
  }

  window.addEventListener("scroll", updateScroll, { passive: true });
  updateScroll();

  // 3. Staggered Scroll Reveals for Sections & Cards
  const revealSections = document.querySelectorAll(".reveal");
  const revealCards = document.querySelectorAll(".reveal-card");

  revealCards.forEach((card, index) => {
    const delay = (index % 4) * 80;
    card.style.setProperty("--card-delay", `${delay}ms`);
  });

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.08,
        rootMargin: "0px 0px -24px 0px"
      }
    );

    revealSections.forEach((el) => observer.observe(el));
    revealCards.forEach((el) => observer.observe(el));
  } else {
    revealSections.forEach((el) => el.classList.add("is-visible"));
    revealCards.forEach((el) => el.classList.add("is-visible"));
  }

  // 4. Cursor Spotlight on Cards & Featured Box
  const spotlightCards = document.querySelectorAll(".spotlight-card");
  spotlightCards.forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty("--mouse-x", `${x}px`);
      card.style.setProperty("--mouse-y", `${y}px`);
    });
  });
})();
