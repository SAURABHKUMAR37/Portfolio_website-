// ===== NAVBAR =====
const navbar = document.getElementById("navbar");
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
});

const humburger = document.getElementById('humburger');
const navLinks = document.getElementById('navLinks');
humburger.addEventListener('click', () => {
  humburger.classList.toggle('open');
  navLinks.classList.toggle('open');
  humburger.setAttribute('aria-label', navLinks.classList.contains('open') ? 'Close menu' : 'Open menu');
});
navLinks.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    humburger.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

// ===== HIDE PLACEHOLDER LINKS =====
// Any link whose href still starts with YOUR_ stays hidden.
// Replace it with the real URL in index.html and the button shows up automatically.
document.querySelectorAll('a[href^="YOUR_"]').forEach(a => {
  a.style.display = 'none';
});

// ===== ACTIVE NAV LINK =====
const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
  sections.forEach(section => {
    const top = section.offsetTop - 120;
    const bottom = top + section.offsetHeight;
    if (window.scrollY >= top && window.scrollY < bottom) {
      navItems.forEach(l => l.classList.remove('active'));
      const id = section.getAttribute('id');
      const activeLink = document.querySelector(`.nav-link[href="#${id}"]`);
      if (activeLink) activeLink.classList.add('active');
    }
  });
});

// ===== TYPING EFFECT =====
const roles = [
  'MCA Student at NIT Patna 🎓',
  'C & C++ Programmer 💻',
  'Python Enthusiast 🐍',
  'Web Developer (Learning MERN) 🌐',
  'Airbnb Project Builder 🏠',
  'Problem Solver 🔍',
  'Aspiring Full‑Stack Developer 🚀',
  'Cricket Lover 🏏'
];

let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typingE1 = document.getElementById("typingText");

function type() {
  const currentRole = roles[roleIndex];

  if (!isDeleting) {
    typingE1.textContent = currentRole.substring(0, charIndex + 1);
    charIndex++;
    if (charIndex === currentRole.length) {
      // real pause once the full word is typed
      isDeleting = true;
      setTimeout(type, 1800);
      return;
    }
  } else {
    typingE1.textContent = currentRole.substring(0, charIndex - 1);
    charIndex--;
    if (charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
    }
  }
  setTimeout(type, isDeleting ? 60 : 110);
}
setTimeout(type, 1000);

// ===== SCROLL REVEAL + SKILL BARS =====
const revealElements = document.querySelectorAll('.reveal');

function animateSkillbar(skillItem) {
  const level = skillItem.getAttribute('data-level');
  const fill = skillItem.querySelector('.skill-fill');
  if (fill) fill.style.width = level + '%';
}

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('visible');
          if (entry.target.classList.contains('skill-item')) {
            animateSkillbar(entry.target);
          }
        }, index * 100);
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1 }
);
revealElements.forEach(el => revealObserver.observe(el));

// ===== CONTACT FORM =====
const form = document.getElementById('contactForm');
const statusEl = document.getElementById('formStatus');
const submitBtn = document.getElementById('submitBtn');

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById('fname').value.trim();
  const email = document.getElementById('femail').value.trim();
  const message = document.getElementById('fmsg').value.trim();

  if (!name || !email || !message) {
    showStatus("Please fill in all fields!", "error");
    return;
  }

  submitBtn.disabled = true;
  submitBtn.textContent = "Sending...";

  emailjs.send(
    'service_ffwapan',      //  Service ID
    'template_bpmsnb6',     // Template ID
    { from_name: name, from_email: email, message: message }
  )
  .then(() => {
    showStatus("Message sent successfully!", "success");
    form.reset();
  })
  .catch((error) => {
    showStatus("Something went wrong. Please try again.", "error");
    console.log("EmailJS error:", error.status, error.text);
  })
  .finally(() => {
    submitBtn.disabled = false;
    submitBtn.textContent = 'Send Message 🚀';
  });
});

function showStatus(message, type) {
  statusEl.textContent = message;
  statusEl.className = "form-status " + type;
  setTimeout(() => {
    statusEl.textContent = "";
    statusEl.className = "form-status";
  }, 5000);
}

// ===== BACK TO TOP =====
const topBtn = document.getElementById("scrollToTop");
window.addEventListener("scroll", () => {
  topBtn.classList.toggle("visible", window.scrollY > 400);
});
topBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
