
/* =================================
   PASSWORD AND CINEMATIC OPENING
================================= */

const correctPassword = "12082026";

const lockScreen = document.getElementById("lockScreen");
const cinematicIntro = document.getElementById("cinematicIntro");
const mainContent = document.getElementById("mainContent");

const passwordInput = document.getElementById("passwordInput");
const unlockButton = document.getElementById("unlockButton");
const errorMessage = document.getElementById("errorMessage");

const initializing = document.getElementById("initializing");
const foundScene = document.getElementById("foundScene");
const titleScene = document.getElementById("titleScene");

let introStarted = false;

function unlockWebsite() {
  if (introStarted) return;

  if (passwordInput.value.trim() === correctPassword) {
    introStarted = true;
    errorMessage.textContent = "";

    lockScreen.classList.add("hidden");
    cinematicIntro.classList.remove("hidden");

    startParticles();

    // Scene 1: INITIALIZING
    setTimeout(function() {
      initializing.classList.add("hidden");
      foundScene.classList.remove("hidden");
    }, 3000);

    // Scene 2: FOUND MY KATE
    setTimeout(function() {
      foundScene.classList.add("hidden");
      titleScene.classList.remove("hidden");
    }, 5900);

  } else {
    errorMessage.textContent = "Incorrect password. Try again ♡";
    passwordInput.value = "";
    passwordInput.focus();
  }
}

unlockButton.addEventListener("click", unlockWebsite);

passwordInput.addEventListener("keydown", function(event) {
  if (event.key === "Enter") {
    unlockWebsite();
  }
});


/* =================================
   ENTER MAIN WEBSITE
================================= */

const enterWebsite = document.getElementById("enterWebsite");

enterWebsite.addEventListener("click", function() {
  cinematicIntro.classList.add("hidden");
  mainContent.classList.remove("hidden");

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

  startScrollAnimations();
  updateCounter();
  setInterval(updateCounter, 1000);
});


/* =================================
   FLOATING CINEMATIC PARTICLES
================================= */

function startParticles() {
  const particleContainer = document.getElementById("particles");

  const symbols = ["✧", "♡", "·", "✦"];

  for (let i = 0; i < 28; i++) {
    const particle = document.createElement("span");

    particle.className = "particle";
    particle.textContent =
      symbols[Math.floor(Math.random() * symbols.length)];

    particle.style.left = Math.random() * 100 + "%";
    particle.style.animationDuration =
      (7 + Math.random() * 9) + "s";

    particle.style.animationDelay =
      (Math.random() * 8) + "s";

    particle.style.fontSize =
      (10 + Math.random() * 15) + "px";

    particleContainer.appendChild(particle);
  }
}


/* =================================
   SCROLL REVEAL ANIMATIONS
================================= */

function startScrollAnimations() {
  const revealElements = document.querySelectorAll(".reveal");

  if (!("IntersectionObserver" in window)) {
    revealElements.forEach(function(element) {
      element.classList.add("visible");
    });
    return;
  }

  const observer = new IntersectionObserver(function(entries, obs) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        obs.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12
  });

  revealElements.forEach(function(element) {
    observer.observe(element);
  });
}


/* =================================
   THREE PHOTO MESSAGES
================================= */

const photoMessages = [
  {
    title: "A Little Reminder",
    message: "I hope you never forget that you deserve genuine care, patience, and kindness. You deserve to be appreciated for who you are."
  },
  {
    title: "Something Genuine",
    message: "I don't need everything to happen all at once. I'd rather take the time to understand you and appreciate the person you are."
  },
  {
    title: "Just Because",
    message: "This little page is one way of showing that I care. I hope it reminds you that my intentions are sincere."
  }
];

const photoCards = document.querySelectorAll(".photo-card");
const photoModal = document.getElementById("photoModal");
const modalTitle = document.getElementById("modalTitle");
const modalMessage = document.getElementById("modalMessage");
const closeModal = document.getElementById("closeModal");

photoCards.forEach(function(card) {
  card.addEventListener("click", function() {
    const index = Number(card.dataset.photo);

    modalTitle.textContent = photoMessages[index].title;
    modalMessage.textContent = photoMessages[index].message;

    photoModal.classList.remove("hidden");
  });
});

function closePhotoModal() {
  photoModal.classList.add("hidden");
}

closeModal.addEventListener("click", closePhotoModal);

photoModal.addEventListener("click", function(event) {
  if (event.target === photoModal) {
    closePhotoModal();
  }
});

document.addEventListener("keydown", function(event) {
  if (event.key === "Escape") {
    closePhotoModal();
  }
});


/* =================================
   CHECK PHOTO FILES
================================= */

document.querySelectorAll(".photo-card img").forEach(function(photo) {
  photo.addEventListener("error", function() {
    photo.alt = "Photo not found - check the image filename";
    photo.style.opacity = "0.25";
  });
});


/* =================================
   LIVE COUNTER
================================= */

// December 8, 2026
const startDate = new Date(2026, 11, 8, 0, 0, 0);

function updateCounter() {
  const now = new Date();
  const difference = Math.max(0, now.getTime() - startDate.getTime());

  const days = Math.floor(
    difference / (1000 * 60 * 60 * 24)
  );

  const hours = Math.floor(
    (difference / (1000 * 60 * 60)) % 24
  );

  const minutes = Math.floor(
    (difference / (1000 * 60)) % 60
  );

  const seconds = Math.floor(
    (difference / 1000) % 60
  );

  document.getElementById("days").textContent = days;
  document.getElementById("hours").textContent =
    String(hours).padStart(2, "0");

  document.getElementById("minutes").textContent =
    String(minutes).padStart(2, "0");

  document.getElementById("seconds").textContent =
    String(seconds).padStart(2, "0");
}


/* =================================
   365 DIFFERENT REASONS
================================= */

const qualities = [
  "your kindness",
  "your sincerity",
  "your thoughtful nature",
  "your gentle way of speaking",
  "your individuality",
  "your honesty",
  "your perspective",
  "your determination",
  "your patience",
  "your curiosity",
  "your little details",
  "your sense of humor",
  "your courage",
  "your authenticity",
  "your compassion",
  "your openness",
  "your strength",
  "your creativity",
  "your intelligence",
  "your warmth",
  "your personality",
  "your willingness to grow",
  "your dreams",
  "your unique point of view",
  "your ability to inspire",
  "your thoughtful words",
  "your independence",
  "your resilience",
  "your calm presence",
  "your genuine heart",
  "your effort",
  "your ambition",
  "your values",
  "your honesty with yourself",
  "your beautiful way of thinking",
  "your appreciation for little things",
  "your willingness to understand",
  "your sense of wonder",
  "your quiet confidence",
  "your perseverance",
  "your good intentions",
  "your thoughtful questions",
  "your passion",
  "your ability to listen",
  "your sincerity in conversations",
  "your emotional depth",
  "your kindness to others",
  "your willingness to learn",
  "your personal growth",
  "your sense of purpose",
  "your gentle heart",
  "your thoughtful decisions",
  "your curiosity about life",
  "your honesty in expressing yourself",
  "your unique interests",
  "your dedication",
  "your perspective on things",
  "your ability to be yourself",
  "your little accomplishments",
  "your dreams for the future",
  "your appreciation for others",
  "your inner strength",
  "your soft side",
  "your sense of responsibility",
  "your willingness to communicate",
  "your patience with yourself",
  "your way of seeing the world",
  "your thoughtful approach",
  "your courage to be honest",
  "your ability to make others feel heard",
  "your determination to keep learning",
  "your genuine intentions",
  "your love for the things that matter"
];

const reasonTemplates = [
  function(quality) {
    return "I appreciate " + quality + ".";
  },
  function(quality) {
    return quality.charAt(0).toUpperCase() +
      quality.slice(1) + " is one of the things that makes you, you.";
  },
  function(quality) {
    return "I hope you never lose " + quality + ".";
  },
  function(quality) {
    return "There's something genuinely lovely about " + quality + ".";
  },
  function(quality) {
    return quality.charAt(0).toUpperCase() +
      quality.slice(1) + " deserves to be appreciated.";
  }
];

const reasons = [];

qualities.forEach(function(quality) {
  reasonTemplates.forEach(function(template) {
    reasons.push(template(quality));
  });
});

const reasonNumber = document.getElementById("reasonNumber");
const reasonText = document.getElementById("reasonText");

const previousReason = document.getElementById("previousReason");
const nextReason = document.getElementById("nextReason");
const randomReason = document.getElementById("randomReason");

let currentReason = 0;

function showReason() {
  reasonNumber.textContent =
    "REASON " +
    String(currentReason + 1).padStart(3, "0") +
    " OF " + reasons.length;

  reasonText.textContent = reasons[currentReason];
}

nextReason.addEventListener("click", function() {
  currentReason = (currentReason + 1) % reasons.length;
  showReason();
});

previousReason.addEventListener("click", function() {
  currentReason =
    (currentReason - 1 + reasons.length) % reasons.length;

  showReason();
});

randomReason.addEventListener("click", function() {
  let newIndex = currentReason;

  while (newIndex === currentReason) {
    newIndex = Math.floor(Math.random() * reasons.length);
  }

  currentReason = newIndex;
  showReason();
});

showReason();
