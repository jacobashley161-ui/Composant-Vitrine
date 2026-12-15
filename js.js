const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".primary-navigation");

if (menuToggle && navigation) {
  const closeMenu = () => {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Ouvrir le menu");
    navigation.classList.remove("is-open");
  };

  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Ouvrir le menu" : "Fermer le menu");
    navigation.classList.toggle("is-open", !isOpen);
  });

  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });
}

document.querySelectorAll("[data-accordion]").forEach((accordion) => {
  accordion.querySelectorAll(".accordion-trigger").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const currentItem = trigger.closest(".accordion-item");
      const shouldOpen = trigger.getAttribute("aria-expanded") !== "true";

      accordion.querySelectorAll(".accordion-item").forEach((item) => {
        const itemTrigger = item.querySelector(".accordion-trigger");
        const panel = item.querySelector(".accordion-panel");
        const isCurrent = item === currentItem;
        const isOpen = isCurrent && shouldOpen;

        item.classList.toggle("is-open", isOpen);
        itemTrigger.setAttribute("aria-expanded", String(isOpen));
        panel.hidden = !isOpen;
      });
    });
  });
});

const projectTrack = document.querySelector(".project-track");
const projectCards = projectTrack ? [...projectTrack.querySelectorAll(".project-card")] : [];
const projectDots = document.querySelector(".carousel-dots");

if (projectTrack && projectCards.length && projectDots) {
  const dots = projectCards.map((card, index) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.setAttribute("aria-label", `Afficher le projet ${index + 1}`);
    dot.setAttribute("aria-current", index === 0 ? "true" : "false");
    dot.addEventListener("click", () => {
      projectTrack.scrollTo({ left: card.offsetLeft - projectCards[0].offsetLeft, behavior: "smooth" });
    });
    projectDots.append(dot);
    return dot;
  });

  const updateProjectDot = () => {
    const firstCardOffset = projectCards[0].offsetLeft;
    const currentIndex = projectCards.reduce((closestIndex, card, index) => {
      const currentDistance = Math.abs(card.offsetLeft - firstCardOffset - projectTrack.scrollLeft);
      const closestDistance = Math.abs(projectCards[closestIndex].offsetLeft - firstCardOffset - projectTrack.scrollLeft);
      return currentDistance < closestDistance ? index : closestIndex;
    }, 0);

    dots.forEach((dot, index) => {
      dot.setAttribute("aria-current", String(index === currentIndex));
    });
  };

  projectTrack.addEventListener("scroll", updateProjectDot, { passive: true });
  document.querySelector(".carousel-prev")?.addEventListener("click", () => {
    projectTrack.scrollBy({ left: -projectCards[0].getBoundingClientRect().width, behavior: "smooth" });
  });
  document.querySelector(".carousel-next")?.addEventListener("click", () => {
    projectTrack.scrollBy({ left: projectCards[0].getBoundingClientRect().width, behavior: "smooth" });
  });
}

const reviewTrack = document.querySelector(".reviews-track");

if (reviewTrack) {
  const reviewCard = reviewTrack.querySelector(".review-card");
  const getReviewStep = () => reviewCard
    ? reviewCard.getBoundingClientRect().width + parseFloat(getComputedStyle(reviewTrack).columnGap || "0")
    : reviewTrack.clientWidth;

  document.querySelector(".review-prev")?.addEventListener("click", () => {
    reviewTrack.scrollBy({ left: -getReviewStep(), behavior: "smooth" });
  });
  document.querySelector(".review-next")?.addEventListener("click", () => {
    reviewTrack.scrollBy({ left: getReviewStep(), behavior: "smooth" });
  });
}

const footerNavigation = document.querySelector(".footer-links");
const footerNavigationToggle = document.querySelector(".footer-nav-toggle");

if (footerNavigation && footerNavigationToggle) {
  footerNavigationToggle.addEventListener("click", () => {
    const isOpen = footerNavigationToggle.getAttribute("aria-expanded") === "true";
    footerNavigationToggle.setAttribute("aria-expanded", String(!isOpen));
    footerNavigation.classList.toggle("is-open", !isOpen);
  });

  footerNavigation.querySelectorAll(".footer-navigation-links a").forEach((link) => {
    link.addEventListener("click", () => {
      footerNavigationToggle.setAttribute("aria-expanded", "false");
      footerNavigation.classList.remove("is-open");
    });
  });
}
