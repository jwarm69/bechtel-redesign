/* =========================================================================
   BECHTEL JEWELERS — interactions
   ========================================================================= */
(() => {
  "use strict";

  /* ------ sticky-nav state ----------------------------------------------- */
  const nav = document.getElementById("nav");
  if (nav && !nav.classList.contains("is-scrolled")) {
    const onScroll = () => {
      if (window.scrollY > 80) nav.classList.add("is-scrolled");
      else nav.classList.remove("is-scrolled");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ------ scroll reveal -------------------------------------------------- */
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const reveals = document.querySelectorAll(".reveal");
  if (reduced || !("IntersectionObserver" in window)) {
    reveals.forEach((el) => el.classList.add("is-visible"));
  } else {
    const io = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -10% 0px" }
    );
    reveals.forEach((el) => io.observe(el));
    // safety fallback: never let an element stay hidden forever
    // (handles fullPage screenshots, fast scrollers, observer edge cases)
    setTimeout(() => {
      document.querySelectorAll(".reveal:not(.is-visible)").forEach((el) =>
        el.classList.add("is-visible")
      );
    }, 2500);
  }

  /* ------ smooth anchor scroll w/ nav offset ----------------------------- */
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (e) => {
      const id = link.getAttribute("href");
      if (!id || id === "#") return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - 60;
      window.scrollTo({ top, behavior: reduced ? "auto" : "smooth" });
      history.replaceState(null, "", id);
    });
  });

  /* ------ contact form --------------------------------------------------- */
  const form = document.getElementById("appointment-form");
  if (form) {
    const status = document.getElementById("form-status");
    const setStatus = (msg, kind) => {
      status.textContent = msg;
      status.className = "form-status" + (kind ? ` is-${kind}` : "");
    };

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      setStatus("Sending…");

      const data = Object.fromEntries(new FormData(form).entries());

      // basic validation
      if (!data.first || !data.last || !data.email || !data.reason) {
        setStatus("Please fill out the required fields.", "error");
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
        setStatus("That email address doesn’t look right.", "error");
        return;
      }

      // PLACEHOLDER: swap to Formspree endpoint or Pages Function during deploy.
      // For the demo we simulate a successful send.
      try {
        await new Promise((r) => setTimeout(r, 700));
        setStatus(
          "Thank you. We’ll be in touch within one business day.",
          "ok"
        );
        form.reset();
      } catch {
        setStatus(
          "Something went wrong. Please email bechteljewelers@gmail.com.",
          "error"
        );
      }
    });
  }
})();
