import { useEffect } from "react";

const useCafeInteractions = () => {
  useEffect(() => {
    // Mobile menu toggle
    const hamburger = document.querySelector(".hamburger");
    const navLinks = document.querySelector(".nav-links");

    if (hamburger && navLinks) {
      const handleHamburgerClick = () => {
        navLinks.classList.toggle("active");
        hamburger.classList.toggle("toggle");
      };

      hamburger.addEventListener("click", handleHamburgerClick);

      // Close mobile menu when clicking a link
      const navItems = document.querySelectorAll(".nav-links a");
      navItems.forEach((item) => {
        item.addEventListener("click", () => {
          navLinks.classList.remove("active");
          hamburger.classList.remove("toggle");
        });
      });

      return () => {
        hamburger.removeEventListener("click", handleHamburgerClick);
        navItems.forEach((item) => {
          item.removeEventListener("click", () => {
            navLinks.classList.remove("active");
            hamburger.classList.remove("toggle");
          });
        });
      };
    }
  }, []);

  useEffect(() => {
    // Smooth scrolling for navigation links
    const anchors = document.querySelectorAll('a[href^="#"]');
    anchors.forEach((anchor) => {
      anchor.addEventListener("click", function (e) {
        e.preventDefault();

        const targetId = this.getAttribute("href");
        const targetElement = document.querySelector(targetId);

        if (targetElement) {
          window.scrollTo({
            top: targetElement.offsetTop - 80,
            behavior: "smooth",
          });
        }
      });
    });

    return () => {
      anchors.forEach((anchor) => {
        anchor.removeEventListener("click", function (e) {
          e.preventDefault();

          const targetId = this.getAttribute("href");
          const targetElement = document.querySelector(targetId);

          if (targetElement) {
            window.scrollTo({
              top: targetElement.offsetTop - 80,
              behavior: "smooth",
            });
          }
        });
      });
    };
  }, []);

  useEffect(() => {
    // 3D tilt effect for menu items
    const menuItems = document.querySelectorAll(".menu-item");
    menuItems.forEach((item) => {
      const handleMouseMove = (e) => {
        const rect = item.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateY = (x - centerX) / 25;
        const rotateX = (centerY - y) / 25;

        const item3d = item.querySelector(".item-3d");
        if (item3d) {
          item3d.style.transform = `rotateY(${rotateY}deg) rotateX(${rotateX}deg)`;
        }
      };

      const handleMouseLeave = () => {
        const item3d = item.querySelector(".item-3d");
        if (item3d) {
          item3d.style.transform = "rotateY(0) rotateX(0)";
        }
      };

      item.addEventListener("mousemove", handleMouseMove);
      item.addEventListener("mouseleave", handleMouseLeave);

      return () => {
        item.removeEventListener("mousemove", handleMouseMove);
        item.removeEventListener("mouseleave", handleMouseLeave);
      };
    });
  }, []);

  useEffect(() => {
    // 3D tilt effect for gallery items
    const galleryItems = document.querySelectorAll(".gallery-item");
    galleryItems.forEach((item) => {
      const handleMouseMove = (e) => {
        const rect = item.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateY = (x - centerX) / 25;
        const rotateX = (centerY - y) / 25;

        const gallery3d = item.querySelector(".gallery-3d");
        if (gallery3d) {
          gallery3d.style.transform = `rotateY(${rotateY}deg) rotateX(${rotateX}deg) scale(1.05)`;
        }
      };

      const handleMouseLeave = () => {
        const gallery3d = item.querySelector(".gallery-3d");
        if (gallery3d) {
          gallery3d.style.transform = "rotateY(0) rotateX(0) scale(1)";
        }
      };

      item.addEventListener("mousemove", handleMouseMove);
      item.addEventListener("mouseleave", handleMouseLeave);

      return () => {
        item.removeEventListener("mousemove", handleMouseMove);
        item.removeEventListener("mouseleave", handleMouseLeave);
      };
    });
  }, []);

  useEffect(() => {
    // Tab functionality for menu
    const tabBtns = document.querySelectorAll(".tab-btn");
    const allMenuItems = document.querySelectorAll(".menu-item");

    tabBtns.forEach((btn) => {
      const handleClick = () => {
        // Remove active class from all buttons
        tabBtns.forEach((b) => b.classList.remove("active"));
        // Add active class to clicked button
        btn.classList.add("active");

        const category = btn.getAttribute("data-category");

        allMenuItems.forEach((item) => {
          if (
            category === "all" ||
            item.getAttribute("data-category") === category
          ) {
            item.style.display = "block";
          } else {
            item.style.display = "none";
          }
        });
      };

      btn.addEventListener("click", handleClick);

      return () => {
        btn.removeEventListener("click", handleClick);
      };
    });
  }, []);

  useEffect(() => {
    // Modal for gallery images
    const modal = document.getElementById("imageModal");
    const modalImg = document.getElementById("modalImage");
    const closeBtn = document.querySelector(".close");

    const galleryImages = document.querySelectorAll(".gallery-3d img");
    galleryImages.forEach((img) => {
      const handleClick = function () {
        if (modal && modalImg) {
          modal.style.display = "block";
          modalImg.src = this.src;
          modalImg.alt = this.alt;
          document.body.style.overflow = "hidden";
        }
      };

      img.addEventListener("click", handleClick);

      return () => {
        img.removeEventListener("click", handleClick);
      };
    });

    if (closeBtn) {
      const handleCloseClick = function () {
        if (modal) {
          modal.style.display = "none";
          document.body.style.overflow = "auto";
        }
      };

      closeBtn.addEventListener("click", handleCloseClick);

      return () => {
        closeBtn.removeEventListener("click", handleCloseClick);
      };
    }

    const handleWindowClick = function (event) {
      if (modal && event.target === modal) {
        modal.style.display = "none";
        document.body.style.overflow = "auto";
      }
    };

    window.addEventListener("click", handleWindowClick);

    return () => {
      window.removeEventListener("click", handleWindowClick);
    };
  }, []);

  useEffect(() => {
    // Form submission
    const reservationForm = document.getElementById("reservationForm");
    if (reservationForm) {
      const handleSubmit = function (e) {
        e.preventDefault();
        alert(
          "Thank you for your reservation! We will contact you shortly to confirm."
        );
        this.reset();
      };

      reservationForm.addEventListener("submit", handleSubmit);

      return () => {
        reservationForm.removeEventListener("submit", handleSubmit);
      };
    }
  }, []);

  useEffect(() => {
    // Add to cart functionality
    const addToCartButtons = document.querySelectorAll(".add-to-cart");
    const cartCount = document.querySelector(".cart-count");
    const checkoutButton = document.querySelector(".checkout-button");

    let count = 0;

    const handleAddClick = (e) => {
      e.preventDefault();
      count++;
      if (cartCount) {
        cartCount.textContent = count;
      }

      // Show feedback
      const button = e.target;
      const originalText = button.textContent;
      button.textContent = "Added!";
      button.classList.add("added");

      setTimeout(() => {
        button.textContent = originalText;
        button.classList.remove("added");
      }, 1000);
    };

    const handleCheckoutClick = (e) => {
      e.preventDefault();
      if (count > 0) {
        alert(
          `Thank you for your order! ${count} items will be prepared for pickup.`
        );
        count = 0;
        if (cartCount) {
          cartCount.textContent = count;
        }
      } else {
        alert("Please add items to your cart before checking out.");
      }
    };

    addToCartButtons.forEach((button) => {
      button.addEventListener("click", handleAddClick);
    });

    if (checkoutButton) {
      checkoutButton.addEventListener("click", handleCheckoutClick);
    }

    return () => {
      addToCartButtons.forEach((button) => {
        button.removeEventListener("click", handleAddClick);
      });
      if (checkoutButton) {
        checkoutButton.removeEventListener("click", handleCheckoutClick);
      }
    };
  }, []);

  useEffect(() => {
    // Animation on scroll
    const animateOnScroll = () => {
      const elements = document.querySelectorAll(
        ".about-text, .section-header, .menu-item, .gallery-item, .contact-info, .contact-form"
      );

      elements.forEach((element) => {
        const elementPosition = element.getBoundingClientRect().top;
        const screenPosition = window.innerHeight / 1.3;

        if (elementPosition < screenPosition) {
          element.style.opacity = "1";
          element.style.transform = "translateY(0)";
        }
      });
    };

    // Set initial state for animated elements
    const animatedElements = document.querySelectorAll(
      ".about-text, .section-header, .menu-item, .gallery-item, .contact-info, .contact-form"
    );
    animatedElements.forEach((element) => {
      element.style.opacity = "0";
      element.style.transform = "translateY(30px)";
      element.style.transition = "opacity 0.6s ease, transform 0.6s ease";
    });

    // Trigger animations on scroll
    window.addEventListener("scroll", animateOnScroll);
    // Trigger once on load
    animateOnScroll();

    return () => {
      window.removeEventListener("scroll", animateOnScroll);
    };
  }, []);

  useEffect(() => {
    // Parallax effect for floating elements
    const handleScroll = () => {
      const scrolled = window.pageYOffset;
      const rate = scrolled * -0.5;

      const floatingElements = document.querySelectorAll(".floating-element");
      floatingElements.forEach((el, index) => {
        const speed = 0.1 + index * 0.05;
        el.style.transform = `translateY(${rate * speed}px) translateX(${
          Math.sin(scrolled * 0.01 + index) * 10
        }px)`;
      });

      // Parallax effect for background elements
      const bgElements = document.querySelectorAll(".bg-element, .particle");
      bgElements.forEach((el, index) => {
        const speed = 0.05 + index * 0.02;
        el.style.transform = `translateY(${scrolled * speed}px)`;
      });
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    // 3D Coffee Cup Interaction
    const coffeeCup3D = document.querySelector(".coffee-cup-3d");
    if (coffeeCup3D) {
      const handleMouseMove = (e) => {
        const rect = coffeeCup3D.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateY = (x - centerX) / 20;
        const rotateX = (centerY - y) / 20;

        const cupContainer = coffeeCup3D.querySelector(".cup-container");
        if (cupContainer) {
          cupContainer.style.transform = `rotateX(${10 + rotateX}deg) rotateY(${
            -10 + rotateY
          }deg)`;
        }
      };

      const handleMouseLeave = () => {
        const cupContainer = coffeeCup3D.querySelector(".cup-container");
        if (cupContainer) {
          cupContainer.style.transform = "rotateX(10deg) rotateY(-10deg)";
        }
      };

      coffeeCup3D.addEventListener("mousemove", handleMouseMove);
      coffeeCup3D.addEventListener("mouseleave", handleMouseLeave);

      return () => {
        coffeeCup3D.removeEventListener("mousemove", handleMouseMove);
        coffeeCup3D.removeEventListener("mouseleave", handleMouseLeave);
      };
    }
  }, []);
};

export default useCafeInteractions;
