const glassPanels = document.querySelectorAll(".glass-panel");
const cursorAura = document.querySelector(".cursor-aura");
const parallaxItems = document.querySelectorAll("[data-parallax]");
const resumeSidebar = document.querySelector(".resume-sidebar");
const skillStack = document.querySelector(".skill-stack");

glassPanels.forEach((panel) => {
  panel.addEventListener("pointermove", (event) => {
    const rect = panel.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    panel.style.setProperty("--x", `${x}%`);
    panel.style.setProperty("--y", `${y}%`);
  });
});

if (cursorAura) {
  window.addEventListener("pointermove", (event) => {
    document.body.classList.add("is-pointing");
    cursorAura.style.transform = `translate3d(${event.clientX - 110}px, ${event.clientY - 110}px, 0)`;
  });

  window.addEventListener("pointerleave", () => {
    document.body.classList.remove("is-pointing");
  });
}

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!prefersReducedMotion && parallaxItems.length) {
  let ticking = false;

  const updateParallax = () => {
    const viewportCenter = window.innerHeight / 2;

    parallaxItems.forEach((item) => {
      const rect = item.getBoundingClientRect();
      const strength = Number(item.dataset.parallax || 0);
      const distance = rect.top + rect.height / 2 - viewportCenter;
      const offset = Math.max(-42, Math.min(42, distance * strength));
      item.style.setProperty("--parallax-y", `${offset}px`);
    });

    ticking = false;
  };

  const requestParallax = () => {
    if (!ticking) {
      window.requestAnimationFrame(updateParallax);
      ticking = true;
    }
  };

  window.addEventListener("scroll", requestParallax, { passive: true });
  window.addEventListener("resize", requestParallax);
  requestParallax();
}

if (resumeSidebar && skillStack) {
  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    resumeSidebar.classList.add("skills-visible");
  } else {
    const skillObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            resumeSidebar.classList.add("skills-visible");
          } else {
            resumeSidebar.classList.remove("skills-visible");
          }
        });
      },
      { threshold: 0.22 },
    );

    skillObserver.observe(skillStack);
  }
}
