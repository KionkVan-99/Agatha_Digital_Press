
document.addEventListener("DOMContentLoaded", () => {

  // MOBILE NAVIGATION

  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {

      const isOpen = navLinks.classList.toggle("show");

      menuToggle.setAttribute("aria-expanded", isOpen);

      menuToggle.classList.toggle("active", isOpen);

    });


    // CLOSE MENU WHEN A LINK IS CLICKED

    navLinks.querySelectorAll("a").forEach(link => {

      link.addEventListener("click", () => {

        navLinks.classList.remove("show");

        menuToggle.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

      });

    });


    // CLOSE MENU WHEN CLICKING OUTSIDE

    document.addEventListener("click", event => {

      if (
        !navLinks.contains(event.target) &&
        !menuToggle.contains(event.target)
      ) {

        navLinks.classList.remove("show");

        menuToggle.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

      }

    });

  }


  // SCROLL REVEAL ANIMATION

  const revealElements = document.querySelectorAll(
    ".service-card, .about-content, .work-image, .section-top, .location-item"
  );

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;


  if ("IntersectionObserver" in window && !prefersReducedMotion) {

    revealElements.forEach(element => {
      element.classList.add("reveal");
    });


    const observer = new IntersectionObserver((entries, observer) => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {

          entry.target.classList.add("visible");

          observer.unobserve(entry.target);

        }

      });

    }, {
      threshold: 0.12
    });


    revealElements.forEach(element => {
      observer.observe(element);
    });

  }


  // UPDATE ACTIVE NAVIGATION LINK

  const currentPage = window.location.pathname.split("/").pop() || "index.html";

  document.querySelectorAll(".nav-links a").forEach(link => {

    const linkPage = link.getAttribute("href");

    if (linkPage === currentPage) {

      link.classList.add("active");

    } else {

      link.classList.remove("active");

    }

  });


  // HERO IMAGE FALLBACK

  document.querySelectorAll("img").forEach(img => {

    img.addEventListener("error", () => {

      img.style.display = "none";

      if (img.parentElement) {
        img.parentElement.classList.add("image-fallback");
      }

    });

  });


  console.log("Agatha Digital Press website loaded successfully.");

});
