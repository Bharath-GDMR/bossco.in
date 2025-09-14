// Smooth scrolling for navigation links
      document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener("click", function (e) {
          e.preventDefault();
          const target = document.querySelector(this.getAttribute("href"));
          if (target) {
            target.scrollIntoView({
              behavior: "smooth",
              block: "start",
            });
          }
        });
      });

      // Header background change on scroll
      window.addEventListener("scroll", () => {
        const header = document.querySelector(".header");
        if (window.scrollY > 100) {
          header.style.background = "rgba(0, 0, 0, 0.98)";
        } else {
          header.style.background = "rgba(0, 0, 0, 0.95)";
        }
      });

      // Intersection Observer for fade-in animations
      const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px",
      };

      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      }, observerOptions);

      // Observe all fade-in elements
      document.querySelectorAll(".fade-in").forEach((el) => {
        observer.observe(el);
      });

      // Counter animation for stats
      const animateCounter = (element, target, duration = 2000) => {
        let start = 0;
        const increment = target / (duration / 16);

        const updateCounter = () => {
          start += increment;
          if (start < target) {
            element.textContent = Math.floor(start).toLocaleString();
            requestAnimationFrame(updateCounter);
          } else {
            element.textContent = target.toLocaleString();
          }
        };

        updateCounter();
      };

      // Animate stats when they come into view
      const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const statItems = entry.target.querySelectorAll(".stat-item h3");
            statItems.forEach((item) => {
              const text = item.textContent;
              let target = 0;

              if (text.includes("50K+")) target = 50000;
              else if (text.includes("2M+")) target = 2000000;
              else if (text.includes("₹100Cr+")) {
                item.textContent = "₹100Cr+";
                return;
              } else if (text.includes("99.9%")) {
                item.textContent = "99.9%";
                return;
              }

              if (target > 0) {
                animateCounter(item, target);
              }
            });
            statsObserver.unobserve(entry.target);
          }
        });
      });

      const statsSection = document.querySelector(".stats");
      if (statsSection) {
        statsObserver.observe(statsSection);
      }

      // Mobile menu functionality
      const mobileMenu = document.querySelector(".mobile-menu");
      const navLinks = document.querySelector(".nav-links");

      mobileMenu.addEventListener("click", () => {
        navLinks.style.display =
          navLinks.style.display === "flex" ? "none" : "flex";
        if (navLinks.style.display === "flex") {
          navLinks.style.position = "absolute";
          navLinks.style.top = "100%";
          navLinks.style.left = "0";
          navLinks.style.right = "0";
          navLinks.style.background = "rgba(0, 0, 0, 0.98)";
          navLinks.style.flexDirection = "column";
          navLinks.style.padding = "2rem";
          navLinks.style.gap = "1rem";
        }
      });

      // Particle effect on hero section
      const createParticle = () => {
        const particle = document.createElement("div");
        particle.style.position = "absolute";
        particle.style.width = "2px";
        particle.style.height = "2px";
        particle.style.background = "#d4af37";
        particle.style.borderRadius = "50%";
        particle.style.pointerEvents = "none";
        particle.style.opacity = "0.5";

        const x = Math.random() * window.innerWidth;
        const y = Math.random() * window.innerHeight;

        particle.style.left = x + "px";
        particle.style.top = y + "px";

        document.querySelector(".hero").appendChild(particle);

        // Animate particle
        const animation = particle.animate(
          [
            { transform: "translateY(0px)", opacity: 0.5 },
            { transform: "translateY(-100px)", opacity: 0 },
          ],
          {
            duration: 3000,
            easing: "ease-out",
          }
        );

        animation.onfinish = () => particle.remove();
      };

      // Create particles periodically
      setInterval(createParticle, 500);

      // Add loading animation
      window.addEventListener("load", () => {
        document.body.style.opacity = "0";
        document.body.style.transition = "opacity 0.5s ease";
        setTimeout(() => {
          document.body.style.opacity = "1";
        }, 100);
      });