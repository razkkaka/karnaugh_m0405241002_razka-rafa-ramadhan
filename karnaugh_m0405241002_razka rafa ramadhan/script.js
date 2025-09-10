// theme toggle & persist
const themeToggle = document.getElementById('themeToggle');
const body = document.body;
const stored = localStorage.getItem('site-theme');
if(stored === 'light') body.classList.add('light');
themeToggle.textContent = body.classList.contains('light') ? '☀️' : '🌙';

themeToggle.addEventListener('click', ()=>{
  body.classList.toggle('light');
  const isLight = body.classList.contains('light');
  themeToggle.textContent = isLight ? '☀️' : '🌙';
  localStorage.setItem('site-theme', isLight ? 'light' : 'dark');
});

// mobile menu
const menuToggle = document.getElementById('menuToggle');
const mobileMenu = document.getElementById('mobileMenu');
const closeMobile = document.getElementById('closeMobile');
if(menuToggle){
  menuToggle.addEventListener('click', ()=> mobileMenu.setAttribute('aria-hidden','false'));
  if(closeMobile) closeMobile.addEventListener('click', ()=> mobileMenu.setAttribute('aria-hidden','true'));
  mobileMenu.querySelectorAll('a').forEach(a=>a.addEventListener('click', ()=> mobileMenu.setAttribute('aria-hidden','true')));
}

// scroll reveal using IntersectionObserver
const reveals = document.querySelectorAll('.reveal');
const io = new IntersectionObserver((entries)=>{
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add('is-visible');
      // once visible, unobserve to keep performance
      io.unobserve(entry.target);
    }
  });
},{threshold: 0.12});

reveals.forEach(r => io.observe(r));

// contact form (local demo)
const form = document.getElementById('contactForm');
const sendBtn = document.getElementById('sendBtn');
const formNotice = document.getElementById('formNotice');
if(sendBtn){
  sendBtn.addEventListener('click', ()=>{
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const msg = document.getElementById('message').value.trim();
    if(!name || !email || !msg){ formNotice.textContent = 'Mohon isi semua kolom.'; return; }
    formNotice.textContent = 'Terima kasih! Pesan Anda telah terkirim (demo).';
    setTimeout(()=>{ form.reset(); formNotice.textContent = ''; }, 1400);
  });
}

// year in footer
document.getElementById('year').textContent = new Date().getFullYear();
