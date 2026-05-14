/* ── LOADER ─────────────────────────────────────────── */
window.addEventListener("load", () => {
  const loader = document.getElementById("loader");
  setTimeout(() => {
    loader.classList.add("hidden");
  }, 2000); // Ensures the name is seen for at least 2 seconds
});

/* ── THEME SWITCHER ──────────────────────────────────── */
      const root = document.documentElement;
      const STORAGE_KEY = "portfolio-theme";

      function applyTheme(t) {
        root.setAttribute("data-theme", t);
        document.querySelectorAll("[data-theme-btn]").forEach((btn) => {
          const active = btn.dataset.themeBtn === t;
          btn.classList.toggle("active", active);
          btn.setAttribute("aria-pressed", String(active));
        });
        localStorage.setItem(STORAGE_KEY, t);
      }

      // Initialise from saved preference, default → system
      applyTheme(localStorage.getItem(STORAGE_KEY) || "system");

      document
        .querySelectorAll("[data-theme-btn]")
        .forEach((btn) =>
          btn.addEventListener("click", () => applyTheme(btn.dataset.themeBtn)),
        );

      /* ── CURSOR ──────────────────────────────────────────── */
      const cur = document.getElementById("cursor");
      document.addEventListener("mousemove", (e) => {
        cur.style.left = e.clientX + "px";
        cur.style.top = e.clientY + "px";
      });
      document.querySelectorAll("a, button, .proj-card").forEach((el) => {
        el.addEventListener("mouseenter", () => cur.classList.add("big"));
        el.addEventListener("mouseleave", () => cur.classList.remove("big"));
      });

      /* ── SMOOTH SCROLL ───────────────────────────────────── */
      function smoothScrollTo(targetId, duration = 400) {
        const target = document.getElementById(targetId);
        if (!target) return;

        const startPosition = window.scrollY;
        const targetPosition = target.offsetTop;
        const distance = targetPosition - startPosition;
        let startTime = null;

        function animation(currentTime) {
          if (!startTime) startTime = currentTime;
          const elapsed = currentTime - startTime;
          const progress = Math.min(elapsed / duration, 1);

          // Ease-in-out curve
          const ease =
            progress < 0.5
              ? 2 * progress * progress
              : -1 + (4 - 2 * progress) * progress;

          window.scrollTo(0, startPosition + distance * ease);

          if (elapsed < duration) {
            requestAnimationFrame(animation);
          }
        }

        requestAnimationFrame(animation);
      }

      // Wire every in-page anchor (href="#sectionId") to smoothScrollTo
      document.querySelectorAll('a[href^="#"]').forEach((link) => {
        link.addEventListener("click", (e) => {
          const id = link.getAttribute("href").slice(1);
          if (!id) return;
          e.preventDefault();
          smoothScrollTo(id, 700);
        });
      });

      /* ── NAV SCROLL ──────────────────────────────────────── */
      const nav = document.getElementById("nav");
      window.addEventListener("scroll", () =>
        nav.classList.toggle("scrolled", window.scrollY > 30),
      );

      /* ── INTERSECTION OBSERVER ───────────────────────────── */
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add("visible");
              io.unobserve(e.target);
            }
          });
        },
        { threshold: 0.12 },
      );
      document
        .querySelectorAll("[data-animate]")
        .forEach((el) => io.observe(el));

      /* ── SKILL BARS ──────────────────────────────────────── */
      const barObs = new IntersectionObserver(
        (entries) => {
          if (entries[0].isIntersecting) {
            document.querySelectorAll(".skill-bar-fill").forEach((b) => {
              b.style.width = b.dataset.w + "%";
            });
            barObs.disconnect();
          }
        },
        { threshold: 0.4 },
      );
      barObs.observe(document.getElementById("skillBars"));