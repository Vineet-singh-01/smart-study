// ===== PAGE NAVIGATION =====
function showPage(name) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById('page-' + name).classList.add('active');
  document.querySelectorAll('.nav-link').forEach(l => {
    l.classList.toggle('active', l.dataset.page === name);
  });
  window.scrollTo({ top: 0, behavior: 'smooth' });
  // Close mobile menu
  document.getElementById('navLinks').classList.remove('open');
  // Trigger animations for the new page
  if (name === 'home') initStats();
}

// ===== NAVBAR SCROLL =====
window.addEventListener('scroll', () => {
  document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 20);
});

// ===== MOBILE MENU =====
function toggleMenu() {
  document.getElementById('navLinks').classList.toggle('open');
}

// ===== DARK MODE =====
function toggleTheme() {
  const html = document.documentElement;
  const isDark = html.getAttribute('data-theme') === 'dark';
  html.setAttribute('data-theme', isDark ? 'light' : 'dark');
  document.querySelector('.theme-icon').textContent = isDark ? '🌙' : '☀️';
  localStorage.setItem('theme', isDark ? 'light' : 'dark');
}

// Load saved theme
(function () {
  const saved = localStorage.getItem('theme') || 'light';
  document.documentElement.setAttribute('data-theme', saved);
  if (saved === 'dark') document.querySelector('.theme-icon').textContent = '☀️';
})();

// ===== ANIMATED STATS =====
function animateCounter(el, target, suffix) {
  const start = performance.now();
  const duration = 2000;
  const isLarge = target >= 1000;
  
  function update(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.floor(eased * target);
    
    if (target >= 100000) {
      el.textContent = (current >= 1000 ? (current / 1000).toFixed(0) + 'K+' : current);
    } else if (target >= 10000) {
      el.textContent = (current >= 1000 ? (current / 1000).toFixed(0) + 'K+' : current);
    } else {
      el.textContent = current + (suffix || '');
    }
    
    if (progress < 1) requestAnimationFrame(update);
    else {
      if (target >= 100000) el.textContent = '500K+';
      else if (target >= 10000) el.textContent = '10K+';
      else if (target === 98) el.textContent = '98%';
      else if (target === 3) el.textContent = '3×';
    }
  }
  requestAnimationFrame(update);
}

let statsAnimated = false;
function initStats() {
  if (statsAnimated) return;
  statsAnimated = false; // Allow re-animation on page revisit
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !statsAnimated) {
        statsAnimated = true;
        document.querySelectorAll('.stat-number').forEach(el => {
          animateCounter(el, parseInt(el.dataset.target));
        });
        observer.disconnect();
      }
    });
  }, { threshold: 0.3 });
  
  const statsSection = document.querySelector('.stats-section');
  if (statsSection) observer.observe(statsSection);
}

// Also observe on scroll in general
const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !statsAnimated) {
      statsAnimated = true;
      document.querySelectorAll('.stat-number').forEach(el => {
        animateCounter(el, parseInt(el.dataset.target));
      });
    }
  });
}, { threshold: 0.3 });

const statsSection = document.querySelector('.stats-section');
if (statsSection) statsObserver.observe(statsSection);

// ===== SCROLL REVEAL =====
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.animation = 'fadeInUp 0.6s ease both';
      entry.target.style.opacity = '1';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.feature-card, .step-card, .testi-card, .use-card, .spec-card, .team-card, .vm-card, .timeline-content').forEach(el => {
  el.style.opacity = '0';
  revealObserver.observe(el);
});

// ===== PRODUCT FEATURE TABS =====
function switchFeature(index) {
  document.querySelectorAll('.ftab').forEach((tab, i) => {
    tab.classList.toggle('active', i === index);
  });
  document.querySelectorAll('.fpanel').forEach((panel, i) => {
    panel.classList.toggle('active', i === index);
  });
}

// ===== PRICING TOGGLE =====
let isYearly = false;
const prices = {
  free: [0, 0],
  pro: [199, 159],
  premium: [399, 319]
};

function toggleBilling() {
  isYearly = !isYearly;
  const knob = document.getElementById('toggleKnob');
  const toggle = document.querySelector('.toggle-switch');
  const monthly = document.getElementById('tgl-monthly');
  const yearly = document.getElementById('tgl-yearly');
  
  knob.classList.toggle('active', isYearly);
  toggle.classList.toggle('active', isYearly);
  monthly.classList.toggle('active', !isYearly);
  yearly.classList.toggle('active', isYearly);
  
  const idx = isYearly ? 1 : 0;
  animatePriceChange('price-free', prices.free[idx]);
  animatePriceChange('price-pro', prices.pro[idx]);
  animatePriceChange('price-premium', prices.premium[idx]);
}

function animatePriceChange(id, target) {
  const el = document.getElementById(id);
  if (!el) return;
  el.style.transform = 'scale(0.8)';
  el.style.opacity = '0';
  el.style.transition = 'all 0.2s ease';
  setTimeout(() => {
    el.textContent = target;
    el.style.transform = 'scale(1)';
    el.style.opacity = '1';
  }, 200);
}

// ===== DEMO MODAL =====
function openDemo() {
  document.getElementById('demoModal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeDemo() {
  document.getElementById('demoModal').classList.remove('open');
  document.body.style.overflow = '';
}

async function runDemo() {
  const input = document.getElementById('demoInput').value.trim();
  if (!input) return;
  
  const result = document.getElementById('demoResult');
  result.classList.remove('hidden');
  result.innerHTML = '<div style="color:var(--primary);font-weight:600">⚡ AI is analyzing your text...</div>';
  
  // Simulate AI processing
  await new Promise(r => setTimeout(r, 1500));
  
  // Generate a mock summary based on input
  const sentences = input.split('.').filter(s => s.trim().length > 10).slice(0, 4);
  const bullets = sentences.map((s, i) => {
    const icons = ['🔵', '🟣', '🟢', '🔴'];
    return `<div style="padding:6px 0;border-bottom:1px solid rgba(79,70,229,0.1)">${icons[i] || '•'} ${s.trim().substring(0, 80)}${s.trim().length > 80 ? '...' : ''}</div>`;
  });
  
  result.innerHTML = `
    <div style="font-weight:700;margin-bottom:10px;color:var(--primary)">✨ AI Summary Generated</div>
    ${bullets.join('')}
    <div style="margin-top:12px;font-size:12px;color:var(--text2)">⏱ Processed in 1.2s · 📊 Reduced by 78%</div>
  `;
}

// ===== CHAT WIDGET =====
function toggleChat() {
  document.getElementById('chatPanel').classList.toggle('open');
}

const chatResponses = [
  "Great question! I can help you understand that concept. Could you share which subject or topic you're studying?",
  "Based on common exam patterns, this topic usually appears as a 5-mark question. Here's what you should focus on...",
  "I'd recommend breaking this topic into 3 key parts. Want me to generate a quick summary?",
  "That's a tricky concept! The key insight is understanding the relationship between cause and effect here.",
  "I can generate practice questions on this topic. Shall I create 5 MCQs or short-answer questions?",
  "Great! Based on your query, I've found 3 important points you should memorize for your exam.",
];

let chatResponseIdx = 0;

function sendChat() {
  const input = document.getElementById('chatInput');
  const msg = input.value.trim();
  if (!msg) return;
  
  const messages = document.getElementById('chatMessages');
  
  // Add user message
  const userMsg = document.createElement('div');
  userMsg.className = 'msg user';
  userMsg.textContent = msg;
  messages.appendChild(userMsg);
  input.value = '';
  
  // Scroll to bottom
  messages.scrollTop = messages.scrollHeight;
  
  // Add typing indicator
  const typing = document.createElement('div');
  typing.className = 'msg bot';
  typing.innerHTML = '<span style="opacity:0.6">✦ Thinking...</span>';
  messages.appendChild(typing);
  messages.scrollTop = messages.scrollHeight;
  
  // Simulate AI response
  setTimeout(() => {
    typing.textContent = chatResponses[chatResponseIdx % chatResponses.length];
    chatResponseIdx++;
    messages.scrollTop = messages.scrollHeight;
  }, 1200);
}

// ===== CONTACT FORM =====
function validateForm() {
  let isValid = true;
  
  const name = document.getElementById('fname');
  const email = document.getElementById('femail');
  const message = document.getElementById('fmessage');
  
  // Reset errors
  ['fname', 'femail', 'fmessage'].forEach(id => {
    document.getElementById(id).classList.remove('error');
    document.getElementById('err-' + id).textContent = '';
  });
  
  if (!name.value.trim() || name.value.trim().length < 2) {
    name.classList.add('error');
    document.getElementById('err-fname').textContent = 'Please enter your full name (min 2 chars)';
    isValid = false;
  }
  
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email.value.trim() || !emailRegex.test(email.value)) {
    email.classList.add('error');
    document.getElementById('err-femail').textContent = 'Please enter a valid email address';
    isValid = false;
  }
  
  if (!message.value.trim() || message.value.trim().length < 10) {
    message.classList.add('error');
    document.getElementById('err-fmessage').textContent = 'Message must be at least 10 characters';
    isValid = false;
  }
  
  return isValid;
}

function submitForm(e) {
  e.preventDefault();
  if (!validateForm()) return;
  
  // Simulate form submission
  document.getElementById('contactForm').classList.add('hidden');
  document.getElementById('formSuccess').classList.remove('hidden');
}

function resetForm() {
  document.getElementById('contactForm').classList.remove('hidden');
  document.getElementById('formSuccess').classList.add('hidden');
  document.getElementById('contactForm').reset();
}

// ===== TYPING ANIMATION =====
function initTypingAnimation() {
  const el = document.querySelector('.typing-text');
  if (!el) return;
  const text = el.textContent;
  el.textContent = '';
  let i = 0;
  const interval = setInterval(() => {
    el.textContent += text[i];
    i++;
    if (i >= text.length) clearInterval(interval);
  }, 30);
}

// Init on load
initTypingAnimation();

// ===== KEYBOARD SHORTCUT =====
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeDemo();
    document.getElementById('chatPanel').classList.remove('open');
  }
});

// ===== SMOOTH SCROLL for anchor links =====
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// ===== PROGRESS BAR ANIMATION =====
const progressObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.db-bar-fill').forEach(bar => {
        const width = bar.style.width;
        bar.style.width = '0';
        setTimeout(() => { bar.style.width = width; bar.style.transition = 'width 1s ease'; }, 100);
      });
    }
  });
}, { threshold: 0.3 });

const dashboardEl = document.querySelector('.dashboard-preview');
if (dashboardEl) progressObserver.observe(dashboardEl);

console.log('✦ StudyAI — Loaded successfully! Built for students, by students.');
