/* ==========================================================================
       1. DATA STRUCTURES (CRICKET, BADMINTON, LUDO GALLERY & PROJECT FILES)
       ========================================================================== */
    const galleryItems = [
      { id: 1, title: 'Cricket Net Bowling Practice', category: 'cricket', url: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=800&q=80' },
      { id: 2, title: 'Indoor Badminton Doubles Match', category: 'badminton', url: 'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?auto=format&fit=crop&w=800&q=80' },
      { id: 3, title: 'Ludo Board Game Championship', category: 'ludo', url: 'https://images.unsplash.com/photo-1610890716171-6b1bb98ffd09?auto=format&fit=crop&w=800&q=80' },
      { id: 4, title: 'Night Floodlight Cricket Session', category: 'cricket', url: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=800&q=80' },
      { id: 5, title: 'Badminton Court Warmup', category: 'badminton', url: 'https://images.unsplash.com/photo-1521537634581-0ddea2efa298?auto=format&fit=crop&w=800&q=80' },
      { id: 6, title: 'Ludo Strategy Showdown', category: 'ludo', url: 'https://images.unsplash.com/photo-1606167668584-78701c57f13d?auto=format&fit=crop&w=800&q=80' },
      { id: 7, title: 'Community Sports Gathering', category: 'community', url: 'https://images.unsplash.com/photo-1517649763962-0c623266010b?auto=format&fit=crop&w=800&q=80' }
    ];

    const projectFiles = {
      'index.html': `<!-- JCC Sports Arena Website by Abdul Samad -->
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>JCC Sports Arena | Mirpur AJK</title>
  <!-- Tailwind CSS & FontAwesome -->
  <script src="https://cdn.tailwindcss.com"><\/script>
</head>
<body class="bg-slate-50">
  <!-- Developer Top Free Banner: Abdul Samad -->
  <!-- Navigation Header, Hero, Sports Cards & SPA Container -->
</body>
</html>`,

      'main.js': `/* JCC Sports Arena Main JavaScript
 * Developer: Abdul Samad
 * GitHub: https://github.com/Abdul-Samad-1020
 */
document.addEventListener('DOMContentLoaded', () => {
  console.log('JCC Sports Arena platform ready. Developer: Abdul Samad');
});

function switchPage(pageId) {
  const pages = document.querySelectorAll('.page-content');
  pages.forEach(p => p.classList.add('hidden'));
  
  const target = document.getElementById('page-' + pageId);
  if (target) {
    target.classList.remove('hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}`,

      'gallery.js': `/* Gallery Filter & Lightbox Module */
let activeLightboxIndex = 0;
let currentFilteredItems = [...galleryItems];

function filterGallery(cat) {
  currentFilteredItems = cat === 'all' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === cat);
  renderGallery(currentFilteredItems);
}`,

      'contact.js': `/* Contact Form Validation */
function handleContactSubmit(e) {
  e.preventDefault();
  const name = document.getElementById('contact-name').value;
  const email = document.getElementById('contact-email').value;
  if (name && email) {
    document.getElementById('form-success').classList.remove('hidden');
  }
}`,

      'styles.css': `/* Custom CSS Extensions for JCC Sports Arena */
:root {
  --navy: #102A43;
  --royal: #2563EB;
  --sky: #38BDF8;
}
.glass-nav {
  background: rgba(16, 42, 67, 0.96);
  backdrop-filter: blur(12px);
}`,

      'jcc-logo.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
  <circle cx="50" cy="50" r="45" fill="#102A43" stroke="#38BDF8" stroke-width="4"/>
  <!-- Cricket Wickets & Badminton Racket Silhouette -->
  <path d="M35 30 L35 70 M45 30 L45 70 M55 30 L55 70 M30 30 L60 30" stroke="#38BDF8" stroke-width="4"/>
</svg>`,

      'sitemap.xml': `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>https://jccsportsarena.com/#home</loc><priority>1.0</priority></url>
  <url><loc>https://jccsportsarena.com/#about</loc><priority>0.8</priority></url>
  <url><loc>https://jccsportsarena.com/#sports</loc><priority>0.8</priority></url>
  <url><loc>https://jccsportsarena.com/#players</loc><priority>0.7</priority></url>
  <url><loc>https://jccsportsarena.com/#gallery</loc><priority>0.7</priority></url>
  <url><loc>https://jccsportsarena.com/#contact</loc><priority>0.9</priority></url>
</urlset>`,

      'robots.txt': `User-agent: *
Allow: /
Sitemap: https://jccsportsarena.com/sitemap.xml`,

      'README.md': `# JCC Sports Arena Website
**Location:** Mirpur, Azad Kashmir, Pakistan
**Developer:** Abdul Samad
- GitHub: https://github.com/Abdul-Samad-1020
- LinkedIn: https://www.linkedin.com/in/abdulsamadmughal
- Email: abdulsamadmughal@icloud.com

## Featured Sports
- Cricket (Pitches & Nets)
- Badminton (Indoor Synthetic Courts)
- Ludo (Board Gaming Lounge)

## Hosting Deployment
1. Upload to GitHub Repository.
2. Enable GitHub Pages from Repository Settings -> Pages.
3. Or drag & drop folder directly to Netlify.`
    };

    let activeLightboxIndex = 0;
    let currentFilteredItems = [...galleryItems];

    /* ==========================================================================
       2. SPA PAGE SWITCHING & MOBILE MENU
       ========================================================================== */
    function switchPage(pageId) {
      document.querySelectorAll('.page-content').forEach(el => el.classList.add('hidden'));

      const target = document.getElementById(`page-${pageId}`);
      if (target) {
        target.classList.remove('hidden');
      }

      document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.remove('text-brand-sky', 'bg-slate-800/80');
      });
      const activeBtn = document.getElementById(`nav-${pageId}`);
      if (activeBtn) {
        activeBtn.classList.add('text-brand-sky', 'bg-slate-800/80');
      }

      window.scrollTo({ top: 0, behavior: 'smooth' });

      if (pageId === 'code') {
        viewFile('index.html');
      }
    }

    function toggleMobileMenu() {
      const menu = document.getElementById('mobile-menu');
      menu.classList.toggle('hidden');
    }

    /* ==========================================================================
       3. GALLERY & LIGHTBOX LOGIC
       ========================================================================== */
    function renderGallery(items) {
      const grid = document.getElementById('gallery-grid');
      grid.innerHTML = '';

      items.forEach((item, index) => {
        const card = document.createElement('div');
        card.className = 'bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-lg transition-all cursor-pointer group';
        card.onclick = () => openLightbox(index);

        card.innerHTML = `
          <div class="relative h-48 overflow-hidden">
            <img src="${item.url}" alt="${item.title}" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500">
            <span class="absolute top-3 left-3 bg-brand-navy/80 text-brand-sky text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full backdrop-blur-sm">
              ${item.category}
            </span>
          </div>
          <div class="p-4 flex items-center justify-between">
            <p class="font-bold text-sm text-brand-darkText truncate">${item.title}</p>
            <i class="fa-solid fa-expand text-slate-400 group-hover:text-brand-royal transition"></i>
          </div>
        `;
        grid.appendChild(card);
      });
    }

    function filterGallery(category) {
      document.querySelectorAll('.gallery-filter-btn').forEach(btn => {
        if (btn.getAttribute('data-filter') === category) {
          btn.className = 'gallery-filter-btn px-5 py-2 rounded-xl text-xs sm:text-sm font-bold transition bg-brand-navy text-white shadow-md';
        } else {
          btn.className = 'gallery-filter-btn px-5 py-2 rounded-xl text-xs sm:text-sm font-bold transition bg-white text-slate-700 hover:bg-slate-200';
        }
      });

      if (category === 'all') {
        currentFilteredItems = [...galleryItems];
      } else {
        currentFilteredItems = galleryItems.filter(item => item.category === category);
      }
      renderGallery(currentFilteredItems);
    }

    function openLightbox(index) {
      activeLightboxIndex = index;
      const item = currentFilteredItems[index];
      if (!item) return;

      document.getElementById('lightbox-img').src = item.url;
      document.getElementById('lightbox-caption').innerText = item.title;
      document.getElementById('lightbox-category').innerText = `Category: ${item.category}`;
      document.getElementById('lightbox-modal').classList.remove('hidden');
    }

    function closeLightbox() {
      document.getElementById('lightbox-modal').classList.add('hidden');
    }

    function prevLightboxImage() {
      activeLightboxIndex = (activeLightboxIndex - 1 + currentFilteredItems.length) % currentFilteredItems.length;
      openLightbox(activeLightboxIndex);
    }

    function nextLightboxImage() {
      activeLightboxIndex = (activeLightboxIndex + 1) % currentFilteredItems.length;
      openLightbox(activeLightboxIndex);
    }

    /* ==========================================================================
       4. CODE INSPECTOR & FILE VIEWER
       ========================================================================== */
    function viewFile(filename) {
      document.getElementById('active-filename').innerText = filename;
      document.getElementById('code-content').innerText = projectFiles[filename] || '// File content not loaded';

      document.querySelectorAll('.file-btn').forEach(btn => {
        if (btn.innerText.includes(filename)) {
          btn.className = 'file-btn w-full text-left px-3 py-2 rounded-lg bg-brand-royal/20 text-brand-sky font-semibold flex items-center gap-2';
        } else {
          btn.className = 'file-btn w-full text-left px-3 py-2 rounded-lg text-slate-300 hover:bg-slate-700/50 flex items-center gap-2';
        }
      });
    }

    function copyCurrentCode() {
      const code = document.getElementById('code-content').innerText;
      const textarea = document.createElement('textarea');
      textarea.value = code;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      alert('Code copied to clipboard!');
    }

    /* ==========================================================================
       5. CONTACT FORM VALIDATION
       ========================================================================== */
    function handleContactSubmit(event) {
      event.preventDefault();
      
      const name = document.getElementById('contact-name').value.trim();
      const email = document.getElementById('contact-email').value.trim();
      const message = document.getElementById('contact-message').value.trim();

      let valid = true;

      if (!name) {
        document.getElementById('err-name').classList.remove('hidden');
        valid = false;
      } else {
        document.getElementById('err-name').classList.add('hidden');
      }

      if (!email || !email.includes('@')) {
        document.getElementById('err-email').classList.remove('hidden');
        valid = false;
      } else {
        document.getElementById('err-email').classList.add('hidden');
      }

      if (!message) {
        document.getElementById('err-message').classList.remove('hidden');
        valid = false;
      } else {
        document.getElementById('err-message').classList.add('hidden');
      }

      if (valid) {
        document.getElementById('form-success').classList.remove('hidden');
        document.getElementById('contact-form').reset();
        setTimeout(() => {
          document.getElementById('form-success').classList.add('hidden');
        }, 5000);
      }
    }

    /* ==========================================================================
       6. SCROLL LISTENER & BACK TO TOP
       ========================================================================== */
    function scrollToTop() {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    window.addEventListener('scroll', () => {
      const topBtn = document.getElementById('back-to-top');
      if (window.scrollY > 300) {
        topBtn.classList.remove('opacity-0', 'pointer-events-none', 'translate-y-4');
        topBtn.classList.add('opacity-100', 'translate-y-0');
      } else {
        topBtn.classList.add('opacity-0', 'pointer-events-none', 'translate-y-4');
        topBtn.classList.remove('opacity-100', 'translate-y-0');
      }
    });

    /* ==========================================================================
       7. INITIALIZATION ON LOAD
       ========================================================================== */
    window.onload = function() {
      renderGallery(galleryItems);
      switchPage('home');
    };
