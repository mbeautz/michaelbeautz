const projectMedia = {
  'canal-locator': {
    folder: 'geog-655-database',
    images: [
      [4, 'Towpath incident and resource locations on a corridor map — earlier reporting prototype'],
      [8, 'Map popup with a selected C&O Canal access location'],
      [6, 'Earlier C&O Canal reporting prototype with map and incident form'],
      [3, 'Workflow diagram for the C&O Canal incident reporting system']
    ]
  },
  'flood-screening': {
    folder: 'geog-656-flood',
    images: [
      [2, 'ArcGIS Pro map and output from the address-based flood screening workflow'],
      [1, 'Washington, DC address-based flood screening workflow diagram'],
      [3, 'ArcGIS Pro map view and flood screening output']
    ]
  },
  assateague: {
    folder: 'geog-666-coastal',
    images: [
      [3, 'Elevation vulnerability classification map'],
      [1, 'LiDAR digital elevation model for the study area'],
      [2, 'AirHub airspace and flight screening view'],
      [4, 'Northern Assateague Island study area and area-of-interest map'],
      [5, 'Coastal flood exposure map output'],
      [6, 'Crosshatch 3D UAV survey flight plan'],
      [7, 'Dune transect elevation profile'],
      [8, 'Drone2Map processing workspace'],
      [9, 'Nadir area survey flight plan'],
      [10, 'UAV processing settings and report view'],
      [11, 'Slope map from the elevation analysis'],
      [12, 'Land-only flood risk map'],
      [13, 'Three-dimensional terrain scene']
    ]
  },
  helene: {
    folder: 'geog-652-helene',
    images: [
      [3, 'Pre- and post-flood land-cover classification for the Old Fort study area'],
      [1, 'NAIP aerial imagery of Old Fort, North Carolina'],
      [2, 'Grayscale imagery comparison for the study area'],
      [4, 'Red-band change-difference analysis'],
      [5, 'WorldView-2 post-flood imagery'],
      [6, 'Enhanced red-band change-difference output'],
      [7, 'Pre- and post-flood regions of interest']
    ]
  },
  crime: {
    folder: 'geog-651-crime',
    images: [
      [1, 'Kernel density estimation for crime in Montgomery County'],
      [2, 'Crime kernel density within 1,000 feet of Montgomery County schools'],
      [3, 'Crime points and hot spot analysis'],
      [4, 'Emerging hot spot analysis across Montgomery County'],
      [5, 'Crime incident points across Montgomery County']
    ]
  },
  database: {
    folder: 'geog-655-database',
    images: [
      [6, 'C&O Canal incident reporting prototype with a map and report form'],
      [2, 'Relational data model for the canal incidents database'],
      [3, 'Incident reporting system workflow diagram'],
      [4, 'Towpath map with incident and resource locations'],
      [1, 'Incident search results view'],
      [5, 'Incident search and filtering interface'],
      [7, 'Contact page from the earlier reporting prototype'],
      [8, 'Selected access point on the towpath map']
    ]
  }
};

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const header = document.querySelector('.site-header');
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

function closeNavigation() {
  navLinks.classList.remove('open');
  navToggle.setAttribute('aria-expanded', 'false');
  navToggle.setAttribute('aria-label', 'Open navigation');
}

navToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', String(isOpen));
  navToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
});
navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', closeNavigation));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') closeNavigation();
});

function updateHeader() {
  header.classList.toggle('scrolled', window.scrollY > 24);
}
window.addEventListener('scroll', updateHeader, { passive: true });
updateHeader();

const navObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    navLinks.querySelectorAll('a[href^="#"]').forEach(link => {
      link.classList.toggle('active', link.hash === `#${entry.target.id}`);
    });
  });
}, { rootMargin: '-38% 0px -52% 0px' });
document.querySelectorAll('main section[id]').forEach(section => navObserver.observe(section));

if (reducedMotion || !('IntersectionObserver' in window)) {
  document.querySelectorAll('.reveal').forEach(element => element.classList.add('visible'));
} else {
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    });
  }, { threshold: .12 });
  document.querySelectorAll('.reveal').forEach(element => revealObserver.observe(element));
}

const filterButtons = [...document.querySelectorAll('.project-filters button')];
filterButtons.forEach(button => button.addEventListener('click', () => {
  filterButtons.forEach(item => {
    const active = item === button;
    item.classList.toggle('active', active);
    item.setAttribute('aria-pressed', String(active));
  });
  const filter = button.dataset.filter;
  document.querySelectorAll('.case-study[data-category], .secondary-project[data-category]').forEach(project => {
    project.hidden = filter !== 'all' && project.dataset.category !== filter;
  });
}));

const counterObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const node = entry.target;
    const target = Number(node.dataset.count);
    const suffix = node.dataset.suffix || '';
    if (reducedMotion) {
      node.textContent = `${target}${suffix}`;
      counterObserver.unobserve(node);
      return;
    }
    const start = performance.now();
    const duration = 1050;
    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      node.textContent = `${Math.round(target * eased)}${suffix}`;
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
    counterObserver.unobserve(node);
  });
}, { threshold: .65 });
document.querySelectorAll('[data-count]').forEach(counter => counterObserver.observe(counter));

for (const [galleryId, gallery] of Object.entries(projectMedia)) {
  const panel = document.querySelector(`[data-gallery-panel="${galleryId}"]`);
  const grid = panel.querySelector('.gallery-grid');
  gallery.images.slice(1).forEach(([imageIndex, caption]) => {
    const src = `assets/projects/${gallery.folder}/${gallery.folder}-image${imageIndex}.webp`;
    const button = document.createElement('button');
    button.className = 'gallery-image';
    button.type = 'button';
    button.dataset.gallery = galleryId;
    button.dataset.caption = caption;
    button.setAttribute('aria-label', `View image: ${caption}`);

    const image = document.createElement('img');
    image.src = src;
    image.alt = caption;
    image.loading = 'lazy';
    image.decoding = 'async';
    button.append(image);

    const label = document.createElement('span');
    label.textContent = caption;
    button.append(label);
    grid.append(button);
  });
}

const lightbox = document.querySelector('.lightbox');
const lightboxImage = lightbox.querySelector('figure img');
const lightboxCaption = lightbox.querySelector('figcaption');
const lightboxCount = lightbox.querySelector('.lightbox-count');
let galleryItems = [];
let galleryIndex = 0;
let touchStartX = 0;

function showGalleryItem(index) {
  galleryIndex = (index + galleryItems.length) % galleryItems.length;
  const button = galleryItems[galleryIndex];
  const image = button.querySelector('img');
  lightboxImage.src = image.currentSrc || image.src;
  lightboxImage.alt = image.alt;
  lightboxCaption.textContent = button.dataset.caption || image.alt;
  lightboxCount.textContent = `${galleryIndex + 1} / ${galleryItems.length}`;
  const multipleImages = galleryItems.length > 1;
  lightbox.querySelector('.lightbox-prev').hidden = !multipleImages;
  lightbox.querySelector('.lightbox-next').hidden = !multipleImages;
}

document.querySelectorAll('button[data-gallery]').forEach(button => {
  button.addEventListener('click', () => {
    galleryItems = [...document.querySelectorAll(`button[data-gallery="${button.dataset.gallery}"]`)];
    galleryIndex = galleryItems.indexOf(button);
    showGalleryItem(galleryIndex);
    lightbox.showModal();
  });
});
lightbox.querySelector('.lightbox-close').addEventListener('click', () => lightbox.close());
lightbox.querySelector('.lightbox-prev').addEventListener('click', () => showGalleryItem(galleryIndex - 1));
lightbox.querySelector('.lightbox-next').addEventListener('click', () => showGalleryItem(galleryIndex + 1));
lightbox.addEventListener('click', event => {
  if (event.target === lightbox) lightbox.close();
});
lightbox.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft' && galleryItems.length > 1) {
    event.preventDefault();
    showGalleryItem(galleryIndex - 1);
  }
  if (event.key === 'ArrowRight' && galleryItems.length > 1) {
    event.preventDefault();
    showGalleryItem(galleryIndex + 1);
  }
});
lightbox.addEventListener('touchstart', event => {
  touchStartX = event.changedTouches[0].screenX;
}, { passive: true });
lightbox.addEventListener('touchend', event => {
  if (galleryItems.length < 2) return;
  const delta = event.changedTouches[0].screenX - touchStartX;
  if (Math.abs(delta) > 45) showGalleryItem(galleryIndex + (delta < 0 ? 1 : -1));
}, { passive: true });
lightbox.addEventListener('close', () => {
  lightboxImage.removeAttribute('src');
  lightboxImage.alt = '';
  lightboxCaption.textContent = '';
});

const heroImage = document.querySelector('.hero-image');
if (!reducedMotion) {
  let parallaxFrame = 0;
  window.addEventListener('scroll', () => {
    if (parallaxFrame) return;
    parallaxFrame = requestAnimationFrame(() => {
      const offset = Math.min(window.scrollY, window.innerHeight) * .075;
      heroImage.style.transform = `translate3d(0, ${offset}px, 0) scale(1.02)`;
      parallaxFrame = 0;
    });
  }, { passive: true });
}

document.getElementById('year').textContent = new Date().getFullYear();
