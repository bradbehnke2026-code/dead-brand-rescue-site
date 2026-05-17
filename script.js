const menuButton = document.querySelector(".menu-button");
const siteNav = document.querySelector(".site-nav");
const siteHeader = document.querySelector(".site-header");

if (menuButton && siteNav) {
  menuButton.addEventListener("click", () => {
    const isOpen = siteNav.classList.toggle("is-open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });

  siteNav.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      siteNav.classList.remove("is-open");
      menuButton.setAttribute("aria-expanded", "false");
    }
  });
}

const scrollToHash = (hash, updateHistory = true) => {
  const target = document.querySelector(hash);
  if (!target) return;

  target.scrollIntoView({ behavior: "smooth", block: "start" });
  if (updateHistory) {
    history.pushState(null, "", hash);
  }
};

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const hash = link.getAttribute("href");
    if (!hash || hash === "#") return;

    event.preventDefault();
    scrollToHash(hash);
  });
});

window.addEventListener("load", () => {
  if (window.location.hash) {
    setTimeout(() => scrollToHash(window.location.hash, false), 120);
  }
});

window.addEventListener("hashchange", () => {
  if (window.location.hash) {
    scrollToHash(window.location.hash, false);
  }
});

const syncHeader = () => {
  if (!siteHeader) return;
  siteHeader.classList.toggle("is-scrolled", window.scrollY > 24);
};

window.addEventListener("scroll", syncHeader, { passive: true });
syncHeader();

document.querySelectorAll("[data-slider]").forEach((slider) => {
  const input = slider.querySelector("input");
  const before = slider.querySelector(".slider-before img");

  const update = () => {
    const value = Number(input.value);
    slider.style.setProperty("--position", `${value}%`);
    slider.style.setProperty("--position-num", value);
    before.style.width = `${10000 / Math.max(value, 1)}%`;
  };

  input.addEventListener("input", update);
  update();
});

const scoreForm = document.querySelector("[data-score-form]");

if (scoreForm) {
  const scoreValue = scoreForm.querySelector("[data-score-value]");
  const scoreLabel = scoreForm.querySelector("[data-score-label]");
  const scoreSmall = scoreForm.querySelector(".score-result small");

  const updateScore = () => {
    const values = Array.from(scoreForm.querySelectorAll('input[type="range"]')).map((input) => Number(input.value));
    const score = Math.round(values.reduce((sum, value) => sum + value, 0) / values.length * 10);

    scoreValue.textContent = score;

    if (score >= 76) {
      scoreLabel.textContent = "Critical: manual rescue recommended";
      scoreSmall.textContent = "Luxury perception rating: failing / Survival probability: low";
    } else if (score >= 46) {
      scoreLabel.textContent = "Unstable: pending identity reconstruction";
      scoreSmall.textContent = "Luxury perception rating: inconsistent / Survival probability: recoverable";
    } else {
      scoreLabel.textContent = "Alive, but under-leveraged";
      scoreSmall.textContent = "Luxury perception rating: repairable / Survival probability: strong";
    }
  };

  scoreForm.addEventListener("input", updateScore);
  updateScore();
}

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.28 });

document.querySelectorAll(".reveal-card").forEach((card) => {
  revealObserver.observe(card);
});
