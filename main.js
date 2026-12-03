const ASSET_V = 2; // bump this whenever an image file is replaced, to bust browser cache
const v = (src) => `${src}?v=${ASSET_V}`;

const works = [
  {
    id: 'adaptive-sports-festival',
    title: 'The 1st Korean & American Adaptive Sports Festival',
    subtitle: 'Kansas City 2020',
    year: '2019',
    medium: 'Logo, poster, booklet · medal design (Autodesk Fusion 360, Adobe Dimension)',
    cover: 'img/projects/adaptive-sports-festival-cover.jpg',
    gallery: ['img/projects/adaptive-sports-festival-1.jpg', 'img/projects/adaptive-sports-festival-2.jpg', 'img/projects/adaptive-sports-festival-3.jpg', 'img/projects/adaptive-sports-festival-4.jpg', 'img/projects/adaptive-sports-festival-5.jpg', 'img/projects/adaptive-sports-festival-6.jpg', 'img/projects/adaptive-sports-festival-7.jpg'],
    description: "A unified sports festival inviting athletes with and without intellectual disabilities, built to celebrate Korean culture and its traditional sports and arts while fostering exchange with other cultures across North and South America. I led the full visual identity — logo, poster, and booklet — and designed the award medal, modeled in Fusion 360 and rendered in Adobe Dimension."
  },
  {
    id: 'still-life',
    title: 'Still Life',
    subtitle: 'Yellow · Black · Red',
    year: '2019',
    medium: 'Digital print, 24"×36"',
    color: '#DFF72C',
    tone: 'dark',
    cover: 'img/projects/still-life-cover.jpg',
    gallery: ['img/projects/still-life-1.jpg', 'img/projects/still-life-2.jpg'],
    description: "Commercial product photography sells a flawless life, stripped of any imperfection. This series pushes back — ordinary, well-worn sneakers lit and retouched with the same glossy technique usually reserved for brand-new product shots, arguing that an imperfect life can still shine when given the same skillful care."
  },
  {
    id: 'hard-art-art-hard',
    title: 'Hard Art Art Hard',
    year: '2018',
    medium: 'Digital print, 24"×36"',
    color: '#F7442C',
    tone: 'light',
    cover: 'img/projects/hard-art-art-hard-cover.jpg',
    gallery: [],
    description: "A response to the growing conversation around machine learning and its effect on the graphic design industry. To some designers ML reads as a threat; to others, a tool. Either way, the day is coming — so you'd better ART HARD for HARD ART."
  },
  {
    id: 'united-easter-worship',
    title: 'United Easter Worship',
    subtitle: 'Kansas City',
    year: '2018',
    medium: 'Digital print, 24"×36"',
    color: '#21BFAD',
    tone: 'light',
    cover: 'img/projects/united-easter-worship-cover.jpg',
    gallery: [],
    description: "Poster design for a unified Easter worship service serving Kansas City's Korean community — one of many chances this “small big city” has given me to serve the people around me as a graphic designer."
  },
  {
    id: 'kpcl-signage',
    title: 'Signage Design',
    subtitle: 'Korean Presbyterian Church of Lawrence',
    year: '2018',
    medium: 'AutoCAD · laser & plasma CNC · wood and metal fabrication',
    cover: 'img/projects/kpcl-signage-cover.jpg',
    gallery: ['img/projects/kpcl-signage-1.jpg', 'img/projects/kpcl-signage-2.jpg', 'img/projects/kpcl-signage-3.jpg', 'img/projects/kpcl-signage-4.jpg'],
    description: "Exterior signage for a small congregation, led end to end: concept and 3D modeling, AutoCAD construction drawings, and laser- and plasma-CNC fabrication in wood and metal, built to hold up outdoors through Kansas weather. A collaboration with Junghyun Kook (3D modeling & rendering), Sojin Park (concept design), and Seongil Kim (fabrication & installation)."
  },
  {
    id: 'communication-101',
    title: 'Communication 101',
    year: '2018',
    medium: 'Printmaking & drawing · AutoCAD/laser CNC · Arduino, servo motor, motion sensor, LEDs · 36"×6"×60"',
    color: '#C6553B',
    tone: 'light',
    video: '515565393',
    poster: 'img/projects/communication-101-cover.jpg',
    cover: 'img/projects/communication-101-cover.jpg',
    gallery: ['img/projects/communication-101-1.jpg', 'img/projects/communication-101-2.jpg', 'img/projects/communication-101-3.jpg', 'img/projects/communication-101-4.jpg', 'img/projects/communication-101-5.jpg'],
    description: "A sculptural self-portrait of the mind's complexity. About ten years of prints and drawings — visual conversations with my children and colleagues — are sealed in resin across a laser-cut panel, topped with a folded paper head wired to a servo motor and motion sensor that turns at random. Communication often lands somewhere unintended; understanding another person's mind takes more than average effort."
  },
  {
    id: 'meet-the-cambrians',
    title: 'Meet the Cambrians',
    year: '2014',
    medium: 'Smooth-On rubber mold · plastic casting · 11"×11"×18"',
    color: '#3B7C61',
    tone: 'light',
    video: '110422081',
    poster: 'img/projects/meet-the-cambrians-2.jpg',
    cover: 'img/projects/meet-the-cambrians-cover.jpg',
    gallery: ['img/projects/meet-the-cambrians-1.jpg'],
    description: "A collaboration with Chicago-based contemporary dancer Melinda Jean Myers, now a visiting assistant professor of dance at the University of Iowa — a cast bust built from a rubber mold, made to be danced with and around on stage."
  },
  {
    id: 'solite',
    title: 'Solite',
    year: '2013',
    medium: 'Solar panel · Shopbot-CNC birch plywood · Arduino, photo sensor, LEDs · 48"×48"×72"',
    color: '#7CC946',
    tone: 'dark',
    cover: 'img/projects/solite-cover.jpg',
    gallery: ['img/projects/solite-1.jpg', 'img/projects/solite-2.jpg', 'img/projects/solite-3.jpg', 'img/projects/solite-4.jpg', 'img/projects/solite-5.jpg'],
    description: "A solar-powered sculpture built for Fall In… Art and Sol, a month-long arts festival in Michigan's Great Lakes Bay Region that installed twenty solar sculptures by international artists across the region. Solite takes its diagonals from the geometry of downtown Bay City's buildings and the canvas of its sail ships, charging by day and lighting its cut-outs by night."
  },
  {
    id: 'the-head',
    title: 'The Head',
    year: '2012',
    medium: 'Bronze casting · laser-CNC plywood panels · fabricated turntable (AutoCAD, DC motor, plasma CNC) · 18"×18"×60"',
    color: '#161110',
    tone: 'light',
    video: '69935299',
    poster: 'img/projects/the-head-cover.jpg',
    cover: 'img/projects/the-head-cover.jpg',
    gallery: ['img/projects/the-head-1.jpg', 'img/projects/the-head-2.jpg', 'img/projects/the-head-3.jpg', 'img/projects/the-head-4.jpg'],
    description: "A bronze-cast bust of Professor Steve McGuire, then director of the School of Art and Art History at the University of Iowa, mounted on a motorized turntable built from scratch — lathed rod, DC motor, plasma-cut plates and rollers. A toggle switch on the front panel hands control to the viewer, who decides when East meets West, when authority turns, when control is theirs. Three collaborating artists — Yyeon Lee, Bobby Tso, and Ryan Rasmussen — each cast their own variation of the same form."
  },
  {
    id: 'someday',
    title: 'Someday',
    year: '2012',
    medium: 'Enviro-resin-coated paper-tissue busts · metal rods · Arduino, tilt sensor, LEDs · 10"×10"×72"',
    color: '#E81454',
    tone: 'light',
    video: '48039258',
    poster: 'img/projects/someday-cover.jpg',
    cover: 'img/projects/someday-cover.jpg',
    gallery: [],
    description: "An outdoor installation cast from close friends' clay busts, each one wired with a tilt sensor and RGB LEDs so it lights a different color depending on which way the wind is blowing — three people, three futures, all still waiting to find out which way things turn."
  },
  {
    id: 'older-posts',
    title: 'Older Posts',
    year: '2011',
    medium: 'Laser-CNC etched & cut plywood · paper/packaging-tape sculpture · found objects',
    cover: 'img/projects/older-posts-cover.jpg',
    gallery: ['img/projects/older-posts-1.jpg', 'img/projects/older-posts-2.jpg', 'img/projects/older-posts-3.jpg', 'img/projects/older-posts-4.jpg', 'img/projects/older-posts-5.jpg'],
    description: "A direct response to blogging and social-media “habit” — one of the most advanced behaviors of 21st-century life. Rather than judge it, I built a wall of laser-cut wooden frames, each holding a real object from my own life — a childhood toy, my wife's suitcase from the day she arrived in the U.S., a map of Chicago, an old Army vest — alongside sculpture and text: an analog, physical version of the posts we now just scroll past."
  },
  {
    id: '49er-nude-bike',
    title: '49er Nude Bike',
    year: '2010',
    medium: 'Chromoly tube · fillet brazing · AutoCAD geometry · recycled bicycle parts · 18"×18"×60"',
    color: '#001C77',
    tone: 'light',
    galleryGrid: true,
    cover: 'img/projects/49er-nude-bike-cover.jpg',
    gallery: ['img/projects/49er-nude-bike-1.jpg', 'img/projects/49er-nude-bike-2.jpg', 'img/projects/49er-nude-bike-3.jpg'],
    description: "A hand-built bicycle frame from scratch — AutoCAD geometry, chromoly tube, and fillet brazing — made to belong to exactly one rider. There's only ever one of a frame like this; riding it feels less like using an object and more like an ongoing conversation with something that has its own life and its own say in when it needs adjusting."
  },
  {
    id: 'honey-its-okay',
    title: "Honey, It's Okay",
    subtitle: 'Sketchbook & Prints',
    year: '2008',
    medium: 'Photopolymer plate prints · painting/drawing · stamps · 4"×4" each',
    color: '#FFF0B2',
    tone: 'dark',
    cover: 'img/projects/honey-its-okay-cover.jpg',
    gallery: ['img/projects/honey-its-okay-1.jpg', 'img/projects/honey-its-okay-2.jpg', 'img/projects/honey-its-okay-3.jpg', 'img/projects/honey-its-okay-4.jpg', 'img/projects/honey-its-okay-5.jpg', 'img/projects/honey-its-okay-6.jpg', 'img/projects/honey-its-okay-7.jpg', 'img/projects/honey-its-okay-8.jpg', 'img/projects/honey-its-okay-9.jpg'],
    description: "The sketchbook this whole practice grew out of. In 2008 my wife and I lost a pregnancy, and in the same weeks doctors found a tumor on her ovary. While she was in treatment I started drawing — the same small, circling, repetitive mark, again and again — until drawing became a way to think, then a way to talk with my daughter, and eventually a scrapbook, research journal, and collection of prints all at once."
  },
  {
    id: 'taekukki',
    title: 'Taekukki',
    year: '2007',
    medium: 'Photopolymer plate prints · digital process · 24"×36"',
    color: '#0B0B0F',
    tone: 'light',
    cover: 'img/projects/taekukki-cover.jpg',
    gallery: ['img/projects/taekukki-1.jpg', 'img/projects/taekukki-2.jpg', 'img/projects/taekukki-3.jpg', 'img/projects/taekukki-4.jpg', 'img/projects/taekukki-5.jpg', 'img/projects/taekukki-6.jpg', 'img/projects/taekukki-7.jpg', 'img/projects/taekukki-8.jpg'],
    description: "A series that takes apart the Taekukki, the Korean national flag, and reassembles its shapes and colors according to Gestalt principles of figure and ground — nine compositions built from the same few elements, each one asking how little you can keep and still read “flag.”"
  },
  {
    id: 'elmo',
    title: 'Elmo',
    year: '2006',
    medium: 'Printed fabric · traditional Korean patterns · stuffed doll · 3"×2"×6"',
    color: '#D6D6D6',
    tone: 'dark',
    cover: 'img/projects/elmo-cover.jpg',
    gallery: ['img/projects/elmo-1.jpg', 'img/projects/elmo-3.jpg', 'img/projects/elmo-2.jpg', 'img/projects/elmo-5.jpg', 'img/projects/elmo-6.jpg', 'img/projects/elmo-4.jpg'],
    gallerySpans: [2, 1, 1, 1, 1, 2],
    description: "Six Elmo dolls, each re-skinned in a different traditional Korean textile pattern and sewn by hand — a small, soft object standing in for the conflicted, in-between feeling of raising a child between two cultures at once."
  }
];

const $ = (id) => document.getElementById(id);
const grid = $('workGrid');

grid.innerHTML = works.map((w) => `
  <button class="work-tile" data-id="${w.id}" type="button">
    <span class="tile-img"><img src="${v(w.cover)}" alt="${w.title}" loading="lazy"></span>
    <span class="tile-info">
      <span class="tile-title">${w.title}</span>
      <span class="tile-year">${w.year}</span>
    </span>
  </button>
`).join('');

// Hero marquee strip
const marquee = $('heroMarquee');
if (marquee) {
  const strip = works.map((w) => `<img src="${v(w.cover)}" alt="${w.title}" loading="lazy">`).join('');
  marquee.innerHTML = `<div class="marquee-track">${strip}${strip}</div>`;
}

const overlay = $('overlay');
const overlayBody = $('overlayBody');
const overlayEyebrow = $('overlayEyebrow');
let lastFocused = null;

function videoPosterHTML(w, extraClass) {
  const poster = w.poster || w.cover;
  return `
    <button class="video-poster${extraClass ? ' ' + extraClass : ''}" type="button" data-video="${w.video}" aria-label="Play video: ${w.title}">
      <img src="${v(poster)}" alt="${w.title} — video preview" loading="lazy">
      <span class="play-btn" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="22" height="22"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>
      </span>
    </button>`;
}

function renderWork(w) {
  const idx = works.findIndex((x) => x.id === w.id);
  const prev = works[(idx - 1 + works.length) % works.length];
  const next = works[(idx + 1) % works.length];
  const aside = w.color ? `style="background:${w.color}"` : '';
  const toneClass = w.tone === 'light' ? ' is-light' : '';
  const posterIsCover = w.video && (w.poster || w.cover) === w.cover;
  overlayEyebrow.textContent = `Artechumanity · ${w.year}`;
  overlayBody.innerHTML = `
    <div class="overlay-grid">
      <div>
        ${posterIsCover ? videoPosterHTML(w, 'is-cover') : `<img class="overlay-cover" src="${v(w.cover)}" alt="${w.title}">`}
        ${w.video && !posterIsCover ? videoPosterHTML(w) : ''}
        ${w.gallery.length ? `<div class="overlay-gallery${w.galleryGrid ? ' is-grid' : ''}${w.gallerySpans ? ' is-spans' : ''}">${w.gallery.map((src, i) => `<img src="${v(src)}" alt="${w.title} detail" loading="lazy"${w.gallerySpans ? ` style="grid-column: span ${w.gallerySpans[i]}"` : ''}>`).join('')}</div>` : ''}
      </div>
      <aside class="overlay-aside${toneClass}" ${aside}>
        <h2 class="overlay-title">${w.title}</h2>
        ${w.subtitle ? `<p class="overlay-sub">${w.subtitle}</p>` : ''}
        <p class="overlay-desc">${w.description}</p>
        <dl class="overlay-meta">
          <dt>Year</dt><dd>${w.year}</dd>
          <dt>Medium</dt><dd>${w.medium}</dd>
        </dl>
      </aside>
    </div>
    <div class="overlay-nav">
      <button class="overlay-nav-btn prev" type="button" data-id="${prev.id}">
        <img src="${v(prev.cover)}" alt="" loading="lazy">
        <span><span class="overlay-nav-label">← Previous</span><span class="overlay-nav-title">${prev.title}</span></span>
      </button>
      <button class="overlay-nav-btn next" type="button" data-id="${next.id}">
        <span><span class="overlay-nav-label">Next →</span><span class="overlay-nav-title">${next.title}</span></span>
        <img src="${v(next.cover)}" alt="" loading="lazy">
      </button>
    </div>
  `;
}

function openWork(id, push = true) {
  const w = works.find((x) => x.id === id);
  if (!w) return;
  renderWork(w);
  overlay.classList.add('is-open');
  overlay.scrollTop = 0;
  document.body.style.overflow = 'hidden';
  if (push && location.hash !== `#work-${id}`) history.pushState(null, '', `#work-${id}`);
  lastFocused = document.activeElement;
  $('overlayClose').focus();
}

function closeWork(fromHistory = false) {
  overlay.classList.remove('is-open');
  document.body.style.overflow = '';
  if (!fromHistory && location.hash.startsWith('#work-')) history.replaceState(null, '', location.pathname + location.search);
  if (lastFocused) lastFocused.focus();
}

grid.addEventListener('click', (e) => {
  const tile = e.target.closest('.work-tile');
  if (tile) openWork(tile.dataset.id);
});

overlayBody.addEventListener('click', (e) => {
  const navBtn = e.target.closest('.overlay-nav-btn');
  if (navBtn) { openWork(navBtn.dataset.id); return; }

  const poster = e.target.closest('.video-poster');
  if (poster) {
    const wrap = document.createElement('div');
    wrap.className = 'overlay-video' + (poster.classList.contains('is-cover') ? ' is-cover' : '');
    wrap.innerHTML = `<iframe src="https://player.vimeo.com/video/${poster.dataset.video}?title=0&byline=0&portrait=0&autoplay=1" frameborder="0" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen title="video"></iframe>`;
    poster.replaceWith(wrap);
  }
});

$('overlayClose').addEventListener('click', () => closeWork());
overlay.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeWork(); });
window.addEventListener('popstate', () => {
  const m = location.hash.match(/^#work-(.+)/);
  if (m) openWork(m[1], false); else closeWork(true);
});

const initial = location.hash.match(/^#work-(.+)/);
if (initial) openWork(initial[1], false);

// Scroll-reveal
const revealTargets = document.querySelectorAll('.section-head, .work-tile, .about-grid > div');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); io.unobserve(entry.target); }
    });
  }, { threshold: 0.12 });
  revealTargets.forEach((el) => { el.classList.add('reveal'); io.observe(el); });
}
