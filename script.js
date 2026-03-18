const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const navAnchors = document.querySelectorAll(".nav-links a");
const sections = document.querySelectorAll("main section[id]");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

navAnchors.forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
  });
});

document.addEventListener("click", (event) => {
  const isNavClick = navLinks.contains(event.target);
  const isMenuClick = menuToggle.contains(event.target);
  if (!isNavClick && !isMenuClick) {
    navLinks.classList.remove("open");
  }
});

const typingElement = document.getElementById("typingText");
const typingPhrases = [
  "beautiful web experiences.",
  "modern full-stack applications.",
  "responsive and scalable products.",
];

let phraseIndex = 0;
let charIndex = 0;
let deleting = false;

function runTypingEffect() {
  const currentPhrase = typingPhrases[phraseIndex];

  if (!deleting) {
    typingElement.textContent = currentPhrase.slice(0, charIndex + 1);
    charIndex++;

    if (charIndex === currentPhrase.length) {
      deleting = true;
      setTimeout(runTypingEffect, 1400);
      return;
    }

    setTimeout(runTypingEffect, 90);
  } else {
    typingElement.textContent = currentPhrase.slice(0, charIndex - 1);
    charIndex--;

    if (charIndex === 0) {
      deleting = false;
      phraseIndex = (phraseIndex + 1) % typingPhrases.length;
      setTimeout(runTypingEffect, 350);
      return;
    }

    setTimeout(runTypingEffect, 45);
  }
}

runTypingEffect();

const revealItems = document.querySelectorAll(".reveal");
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.15,
    rootMargin: "0px 0px -40px 0px",
  }
);

revealItems.forEach((item) => revealObserver.observe(item));

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute("id");
        navAnchors.forEach((link) => {
          const targetId = link.getAttribute("href").replace("#", "");
          link.classList.toggle("active", targetId === id);
        });
      }
    });
  },
  {
    threshold: 0.45,
  }
);

sections.forEach((section) => sectionObserver.observe(section));

const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(contactForm);
  const name = formData.get("name");

  formStatus.textContent = `Thank you, ${name}! Your message has been recorded.`;
  contactForm.reset();

  setTimeout(() => {
    formStatus.textContent = "";
  }, 4000);
});
