
// Mohammed Fabis M. — DevOps Portfolio

document.addEventListener("DOMContentLoaded", () => {

  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const typingText = document.getElementById("typingText");
  const year = document.getElementById("year");
  const backToTop = document.getElementById("backToTop");

  // Dynamic copyright year

  if (year) {
    year.textContent = new Date().getFullYear();
  }


  // MOBILE NAVIGATION

  if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {

      const isOpen = navLinks.classList.toggle("open");

      menuToggle.setAttribute(
        "aria-expanded",
        String(isOpen)
      );

      menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
      );

    });

    // Close menu after clicking a navigation link

    navLinks.querySelectorAll("a").forEach((link) => {

      link.addEventListener("click", () => {

        navLinks.classList.remove("open");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.setAttribute(
          "aria-label",
          "Open navigation menu"
        );

      });

    });

  }


  // TYPING ANIMATION

  if (
    typingText &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {

    const roles = [
      "DevOps Engineer",
      "Cloud Engineer",
      "Automation Enthusiast"
    ];

    let roleIndex = 0;
    let charIndex = roles[0].length;
    let deleting = true;

    const typeRole = () => {

      const current = roles[roleIndex];

      if (deleting) {

        charIndex--;

        typingText.textContent =
          current.slice(0, Math.max(0, charIndex));

        if (charIndex <= 0) {

          deleting = false;

          roleIndex = (roleIndex + 1) % roles.length;

          window.setTimeout(typeRole, 350);

          return;

        }

      } else {

        charIndex++;

        typingText.textContent =
          roles[roleIndex].slice(0, charIndex);

        if (charIndex >= roles[roleIndex].length) {

          deleting = true;

          window.setTimeout(typeRole, 1700);

          return;

        }

      }

      window.setTimeout(
        typeRole,
        deleting ? 45 : 75
      );

    };

    window.setTimeout(typeRole, 1800);

  }


  // SCROLL REVEAL ANIMATIONS

  const revealTargets = document.querySelectorAll(

    ".section-heading, " +
    ".about-copy, " +
    ".fact-card, " +
    ".skill-card, " +
    ".project-card, " +
    ".pipeline-step, " +
    ".monitoring-note, " +
    ".education-card, " +
    ".learning-callout, " +
    ".contact-panel"

  );

  revealTargets.forEach((element) => {

    element.classList.add("reveal");

  });


  if (
    "IntersectionObserver" in window &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {

    const observer = new IntersectionObserver(

      (entries, currentObserver) => {

        entries.forEach((entry) => {

          if (entry.isIntersecting) {

            entry.target.classList.add("is-visible");

            currentObserver.unobserve(entry.target);

          }

        });

      },

      {
        threshold: 0.12
      }

    );

    revealTargets.forEach((element) => {

      observer.observe(element);

    });

  } else {

    revealTargets.forEach((element) => {

      element.classList.add("is-visible");

    });

  }


  // ACTIVE NAVIGATION HIGHLIGHT

  const sections = document.querySelectorAll("main section[id]");

  const navAnchors = navLinks
    ? navLinks.querySelectorAll('a[href^="#"]')
    : [];

  if ("IntersectionObserver" in window && navAnchors.length) {

    const sectionObserver = new IntersectionObserver(

      (entries) => {

        entries.forEach((entry) => {

          if (entry.isIntersecting) {

            navAnchors.forEach((anchor) => {

              anchor.classList.toggle(

                "active",

                anchor.getAttribute("href") ===
                `#${entry.target.id}`

              );

            });

          }

        });

      },

      {
        rootMargin: "-35% 0px -55% 0px"
      }

    );

    sections.forEach((section) => {

      sectionObserver.observe(section);

    });

  }


  // BACK TO TOP BUTTON

  const updateBackToTop = () => {

    if (backToTop) {

      backToTop.classList.toggle(
        "visible",
        window.scrollY > 500
      );

    }

  };

  window.addEventListener(
    "scroll",
    updateBackToTop,
    { passive: true }
  );

  updateBackToTop();


  if (backToTop) {

    backToTop.addEventListener("click", () => {

      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });

    });

  }

});

