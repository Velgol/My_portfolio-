const revealElements = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  },
  { threshold: 0.2 }
);

revealElements.forEach((el) => observer.observe(el));

const tabButtons = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');

tabButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const targetTab = button.dataset.tab;
    tabButtons.forEach((btn) => btn.classList.remove('active'));
    button.classList.add('active');

    tabContents.forEach((content) => {
      content.classList.toggle('active', content.id === targetTab);
    });
  });
});

const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

navToggle?.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

document.querySelectorAll('.nav-links a').forEach((link) => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

const videoModal = document.querySelector('.video-modal');
const videoFrame = document.querySelector('.video-modal iframe');
const closeModalButton = document.querySelector('.close-modal');

function closeModal() {
  videoModal.classList.remove('open');
  videoModal.setAttribute('aria-hidden', 'true');
  videoFrame.src = '';
}

document.querySelectorAll('.video-thumb').forEach((thumb) => {
  thumb.addEventListener('click', () => {
    const videoId = thumb.dataset.video;
    videoFrame.src = `https://www.youtube.com/embed/${videoId}?autoplay=1`;
    videoModal.classList.add('open');
    videoModal.setAttribute('aria-hidden', 'false');
  });
});

closeModalButton?.addEventListener('click', closeModal);
videoModal?.addEventListener('click', (event) => {
  if (event.target === videoModal) {
    closeModal();
  }
});

window.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && videoModal.classList.contains('open')) {
    closeModal();
  }
});

const contactForm = document.querySelector('.contact-form');
contactForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  alert('Thank you! Your message has been received.');
  contactForm.reset();
});
const roles = ["Web Developer", "Video Editor"];
let index = 0;
let charIndex = 0;
let currentText = "";
let isDeleting = false;

function typeEffect() {
  const typing = document.getElementById("typing");
  if (!typing) return;

  if (index >= roles.length) index = 0;

  currentText = roles[index];

  if (!isDeleting) {
    typing.textContent = currentText.substring(0, charIndex + 1);
    charIndex++;
    if (charIndex === currentText.length) {
      isDeleting = true;
      setTimeout(typeEffect, 1000);
      return;
    }
  } else {
    typing.textContent = currentText.substring(0, charIndex - 1);
    charIndex--;
    if (charIndex === 0) {
      isDeleting = false;
      index++;
    }
  }

  setTimeout(typeEffect, isDeleting ? 50 : 100);
}

document.addEventListener("DOMContentLoaded", typeEffect);