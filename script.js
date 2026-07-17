// Mobile menu toggle
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
hamburger && hamburger.addEventListener('click', () => {
  const expanded = hamburger.getAttribute('aria-expanded') === 'true';
  hamburger.setAttribute('aria-expanded', String(!expanded));
  mobileMenu.style.display = expanded ? 'none' : 'block';
  mobileMenu.setAttribute('aria-hidden', String(expanded));
});

// Smooth scroll for nav links and CTAs
document.querySelectorAll('a[href^="#"], button.enquire, #visitBtn').forEach(el => {
  el.addEventListener('click', (e) => {
    const target = e.currentTarget.getAttribute('href') || e.currentTarget.dataset.target;
    // buttons without href: handle enquire and visit
    if (e.currentTarget.classList.contains('enquire') || e.currentTarget.id === 'visitBtn'){
      e.preventDefault();
      document.getElementById('contact').scrollIntoView({behavior:'smooth'});
      // close mobile menu if open
      if (window.getComputedStyle(mobileMenu).display === 'block'){
        mobileMenu.style.display='none';hamburger.setAttribute('aria-expanded','false');
      }
      return;
    }
    if (target && target.startsWith('#')){
      e.preventDefault();
      const node = document.querySelector(target);
      if (node) node.scrollIntoView({behavior:'smooth'});
      if (window.getComputedStyle(mobileMenu).display === 'block'){
        mobileMenu.style.display='none';hamburger.setAttribute('aria-expanded','false');
      }
    }
  });
});

// IntersectionObserver for reveal
const reveals = document.querySelectorAll('.reveal');
const io = new IntersectionObserver((entries)=>{
  entries.forEach(entry =>{
    if (entry.isIntersecting){
      entry.target.classList.add('visible');
      io.unobserve(entry.target);
    }
  });
},{threshold:0.12});
reveals.forEach(r => io.observe(r));

// Form validation
const form = document.getElementById('leadForm');
const formMsg = document.getElementById('formMsg');
if (form){
  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    formMsg.textContent='';
    const name = document.getElementById('name').value.trim();
    const phone = document.getElementById('phone').value.replace(/\s+/g,'');
    const email = document.getElementById('email').value.trim();
    const unit = document.getElementById('unit').value;
    const phoneRegex = /^[6-9]\d{9}$/;
    if (!name){formMsg.textContent='Please enter full name.';formMsg.style.color='crimson';return}
    if (!phoneRegex.test(phone)){formMsg.textContent='Please enter a valid 10-digit Indian mobile number.';formMsg.style.color='crimson';return}
    if (!email || !email.includes('@')){formMsg.textContent='Please enter a valid email.';formMsg.style.color='crimson';return}
    if (!unit){formMsg.textContent='Please select a preferred unit type.';formMsg.style.color='crimson';return}
    // success (no backend) — show thank you message
    formMsg.style.color='green';
    formMsg.textContent='Thank you! Your enquiry has been received. We will contact you shortly.';
    form.reset();
  });
}

// set copyright year
document.getElementById('year') && (document.getElementById('year').textContent = new Date().getFullYear());

// WhatsApp toast feedback
const whatsappFab = document.getElementById('whatsappFab');
const whatsappToast = document.getElementById('whatsappToast');
if (whatsappFab && whatsappToast){
  whatsappFab.addEventListener('click', (e) => {
    whatsappToast.classList.add('show');
    setTimeout(() => whatsappToast.classList.remove('show'), 2200);
  });
}

// Close mobile menu when clicking outside
document.addEventListener('click', (e)=>{
  if (!mobileMenu) return;
  if (mobileMenu.style.display === 'block' && !mobileMenu.contains(e.target) && !hamburger.contains(e.target)){
    mobileMenu.style.display='none';hamburger.setAttribute('aria-expanded','false');
  }
});

// Improve accessibility: close menu on Escape
document.addEventListener('keydown', (e)=>{
  if (e.key === 'Escape'){
    if (mobileMenu && mobileMenu.style.display === 'block'){
      mobileMenu.style.display='none';hamburger.setAttribute('aria-expanded','false');
    }
  }
});
