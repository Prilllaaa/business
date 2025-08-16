
// Smooth scroll for internal links
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const id = a.getAttribute('href');
    if(id.length > 1){
      e.preventDefault();
      document.querySelector(id).scrollIntoView({behavior:'smooth'});
      document.getElementById('menu')?.classList.remove('open');
    }
  });
});

// Mobile menu
document.getElementById('hamburger')?.addEventListener('click', () => {
  document.getElementById('menu')?.classList.toggle('open');
});

// Intersection Observer animations
const io = new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.setAttribute('data-inview', '1');
      io.unobserve(entry.target);
    }
  });
}, {threshold:.15});
document.querySelectorAll('[data-animate], .card').forEach(el=> io.observe(el));

// Lightbox for gallery
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxClose = document.getElementById('lightboxClose');

document.getElementById('gallery')?.addEventListener('click', (e)=>{
  const a = e.target.closest('a.tile');
  if(!a) return;
  e.preventDefault();
  lightboxImg.src = a.getAttribute('href');
  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden','false');
});
[lightbox, lightboxClose].forEach(el=> el?.addEventListener('click', (e)=>{
  if(e.target === lightbox || e.currentTarget === lightboxClose){
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden','true');
    lightboxImg.removeAttribute('src');
  }
}));

// Testimonials simple auto-scroll
const track = document.getElementById('testimonialTrack');
if(track){
  let offset = 0;
  setInterval(()=>{
    offset += track.clientWidth / 3 + 16; // card width approximation
    if(offset > track.scrollWidth - track.clientWidth){ offset = 0; }
    track.scrollTo({left: offset, behavior: 'smooth'});
  }, 4000);
}

// Contact form (no backend) — replace with your endpoint if available
const form = document.getElementById('contactForm');
const statusEl = document.getElementById('formStatus');
form?.addEventListener('submit', async (e)=>{
  e.preventDefault();
  const data = Object.fromEntries(new FormData(form));
  // demo: open mailto; replace with real POST endpoint if needed
  const subject = encodeURIComponent('New Quote Request — Aurora Events');
  const body = encodeURIComponent(
    `Name: ${data.name}\nEmail: ${data.email}\nType: ${data.type}\nMessage:\n${data.message}`
  );
  window.location.href = `mailto:hello@auroraevents.co?subject=${subject}&body=${body}`;
  statusEl.textContent = 'Opening your email app...';
});

// Year in footer
document.getElementById('year').textContent = new Date().getFullYear();
