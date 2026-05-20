// ===== Photo Data =====
const photos = [
  { src: 'https://picsum.photos/seed/photo1/800/600', caption: '晨曦', category: 'landscape' },
  { src: 'https://picsum.photos/seed/photo2/600/800', caption: '回眸', category: 'portrait', tall: true },
  { src: 'https://picsum.photos/seed/photo3/800/600', caption: '城市脉搏', category: 'street' },
  { src: 'https://picsum.photos/seed/photo4/800/600', caption: '静谧森林', category: 'nature' },
  { src: 'https://picsum.photos/seed/photo5/600/800', caption: '都市夜归人', category: 'street', tall: true },
  { src: 'https://picsum.photos/seed/photo6/800/600', caption: '山巅云海', category: 'landscape' },
  { src: 'https://picsum.photos/seed/photo7/800/600', caption: '凝视', category: 'portrait' },
  { src: 'https://picsum.photos/seed/photo8/800/600', caption: '雨后', category: 'nature' },
  { src: 'https://picsum.photos/seed/photo9/600/800', caption: '金色时刻', category: 'landscape', tall: true },
  { src: 'https://picsum.photos/seed/photo10/800/600', caption: '巷陌', category: 'street' },
  { src: 'https://picsum.photos/seed/photo11/800/600', caption: '花语', category: 'nature' },
  { src: 'https://picsum.photos/seed/photo12/600/800', caption: '侧影', category: 'portrait', tall: true },
];

// ===== Render Gallery =====
const galleryGrid = document.getElementById('galleryGrid');

function renderGallery(filter = 'all') {
  const filtered = filter === 'all' ? photos : photos.filter(p => p.category === filter);
  galleryGrid.innerHTML = filtered.map(p => `
    <div class="gallery-item ${p.tall ? 'tall' : ''}" data-category="${p.category}">
      <img src="${p.src}" alt="${p.caption}" loading="lazy">
      <div class="gallery-item-overlay">
        <h4>${p.caption}</h4>
        <span>${categoryLabel(p.category)}</span>
      </div>
    </div>
  `).join('');

  // Re-bind lightbox clicks
  document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', () => {
      const img = item.querySelector('img');
      const caption = item.querySelector('h4').textContent;
      openLightbox(img.src, caption);
    });
  });
}

function categoryLabel(cat) {
  const map = { landscape: '风光', portrait: '人像', street: '街拍', nature: '自然' };
  return map[cat] || cat;
}

renderGallery();

// ===== Filter =====
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelector('.filter-btn.active').classList.remove('active');
    btn.classList.add('active');
    renderGallery(btn.dataset.filter);
  });
});

// ===== Lightbox =====
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxCaption = document.getElementById('lightboxCaption');
const lightboxClose = document.getElementById('lightboxClose');

function openLightbox(src, caption) {
  lightboxImg.src = src;
  lightboxCaption.textContent = caption;
  lightbox.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  lightbox.classList.remove('active');
  document.body.style.overflow = '';
}

lightboxClose.addEventListener('click', closeLightbox);
lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) closeLightbox();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeLightbox();
});

// ===== Navbar Scroll =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
});

// ===== Hamburger Menu =====
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navLinks.classList.toggle('active');
  document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
});

// Close menu on link click
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navLinks.classList.remove('active');
    document.body.style.overflow = '';
  });
});

// ===== Scroll Animations (Intersection Observer) =====
const fadeEls = document.querySelectorAll('.section-title, .about-content, .contact-content, .gallery-grid, .filter-bar');
fadeEls.forEach(el => el.classList.add('fade-in'));

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });

fadeEls.forEach(el => observer.observe(el));

// ===== Contact Form =====
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  let valid = true;

  const name = document.getElementById('name');
  const email = document.getElementById('email');
  const message = document.getElementById('message');

  [name, email, message].forEach(field => field.classList.remove('error'));

  if (!name.value.trim()) { name.classList.add('error'); valid = false; }
  if (!email.value.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
    email.classList.add('error'); valid = false;
  }
  if (!message.value.trim()) { message.classList.add('error'); valid = false; }

  if (valid) {
    const btn = contactForm.querySelector('.submit-btn');
    btn.textContent = '已发送 ✓';
    btn.style.background = '#c9a96e';
    btn.style.color = '#0a0a0a';
    contactForm.reset();
    setTimeout(() => {
      btn.textContent = '发送消息';
      btn.style.background = '';
      btn.style.color = '';
    }, 2500);
  }
});

// ===== Back to Top =====
const backToTop = document.getElementById('backToTop');
backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
