const ASSET_V = 8; // bump this whenever an image file is replaced, to bust browser cache
const v = (src) => `${src}?v=${ASSET_V}`;

const works = [
  {
    id: 'adaptive-sports-festival',
    title: 'The 1st Korean & American Adaptive Sports Festival',
    titleHtml: 'The <em class="title-soft">1st</em> Korean &amp; American Adaptive Sports Festival',
    subtitle: 'Kansas City 2020',
    year: '2019',
    medium: 'Logo, poster, booklet · medal design (Autodesk Fusion 360, Adobe Dimension)',
    story: {
      eyebrow: 'The Festival',
      heading: 'A first for Korean American adaptive sports',
      lead: 'The 1st K-Friends Adaptive Sports Festival brought athletes with disabilities from Korean American communities to the Kansas City area for two days of competition, ceremony, and celebration. Organized by the Korean Para Sports Association of U.S.A. and supported by the Korea Paralympic Committee, the Overseas Koreans Foundation, and the Seoul Sports Association for the Differently Abled, it was the first national gathering of its kind. First planned for the summer of 2020 and postponed by the pandemic, it finally opened on June 17, 2022.',
      facts: [
        ['June 17–18, 2022', 'Two days, with opening and closing ceremonies'],
        ['19 sports', '9 official, 5 demonstration, 5 family'],
        ['6 venues', 'Across Kansas and Missouri'],
        ['Ages 6 to 70+', 'Student, adult, and senior divisions'],
        ['5 disability groups', 'Physical, neurological, intellectual, visual, hearing']
      ],
      columns: [
        ['Open to everyone', 'Athletes competed across five groups: physical disabilities, cerebral palsy and brain injuries, intellectual disabilities including autism and Down syndrome, and visual and hearing impairments. Unified events paired an athlete with a disability and one without in doubles, relays, and team play, non-Korean athletes joined through team events, and family events let parents, siblings, and children compete side by side.'],
        ['Korean culture on the field', 'Next to swimming, taekwondo, golf, track, table tennis, bowling, tennis, and boccia, the official program included hangung, a Korean target game that draws on traditional archery and arrow throwing. The festival opened with a painting exhibition, a harmonica ensemble, a bibimbap tasting, a marching band, and a torch lighting, making it as much a cultural celebration as a competition.'],
        ['Why the identity mattered', 'A first edition has no look to inherit, so the identity had to introduce the festival itself. It needed to read at a glance in both Korean and English and to speak at once to athletes, families, volunteers, and sponsors. The logo, poster, bilingual booklet, stationery, and medals gave one clear, welcoming voice to an event spread over six venues and two days, and the medal became the piece each athlete carried home.']
      ],
      photosTitle: 'From the festival',
      photosCredit: 'Photographs by Wonjae Lee',
      photoDir: 'img/projects/asf-photos/asf-',
      photoGroups: [
        ['Arrival and check-in', 1, 3],
        ['Team entrance', 4, 15],
        ['Opening ceremony and torch lighting', 16, 26],
        ['Competition', 27, 32],
        ['Medal ceremonies', 33, 36]
      ],
      featured: [4, 11, 26, 30, 32, 34],
      source: 'Event details translated from the official guidelines, <em>Event Information, Registration, Regulations and Rules for the 1st K-Friends Adaptive Sports Festival</em>, Korean Para Sports Association of U.S.A., 2022.'
    },
    note: 'Parts of the identity system were designed but never produced: a revised budget narrowed the scope, and COVID-19 later disrupted manufacturing.',
    links: [
      {
        label: 'Online Booklet',
        items: [
          { text: 'English', url: 'https://indd.adobe.com/view/126da889-34e2-4478-a857-7d0b661272e0' },
          { text: 'Korean', url: 'https://indd.adobe.com/view/d3a9771a-7955-4ff0-aa33-2da817bea58b' }
        ]
      },
      {
        label: 'In the News',
        items: [
          { text: 'KSHB 41 News', url: 'https://www.kshb.com/news/local-news/korea-parasports-association-of-usa-hosts-inaugural-paralympic-games-in-kc-metro' }
        ]
      }
    ],
    cover: 'img/projects/adaptive-sports-festival-cover.jpg',
    gallery: ['img/projects/adaptive-sports-festival-1.jpg', 'img/projects/adaptive-sports-festival-2.jpg', 'img/projects/adaptive-sports-festival-3.jpg', 'img/projects/adaptive-sports-festival-4.jpg', 'img/projects/adaptive-sports-festival-5.jpg', 'img/projects/adaptive-sports-festival-6.jpg', 'img/projects/adaptive-sports-festival-7.jpg'],
    description: "A unified sports festival inviting athletes with and without disabilities, built to celebrate Korean culture and its traditional sports and arts while fostering exchange with other cultures across North and South America. I led the full visual identity — logo, poster, and booklet — and designed the award medal, modeled in Fusion 360 and rendered in Adobe Dimension."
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
    description: "A solar-powered sculpture built for <a class=\"desc-link\" href=\"https://gogreatlakesbay.blogspot.com/2013/09/fall-in-art-and-sol-celebration.html\" target=\"_blank\" rel=\"noopener\">Fall In… Art and Sol ↗</a>, a month-long arts festival in Michigan's Great Lakes Bay Region that installed twenty solar sculptures by international artists across the region. Solite takes its diagonals from the geometry of downtown Bay City's buildings and the canvas of its sail ships, charging by day and lighting its cut-outs by night."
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
        <h2 class="overlay-title">${w.titleHtml || w.title}</h2>
        ${w.subtitle ? `<p class="overlay-sub">${w.subtitle}</p>` : ''}
        <p class="overlay-desc">${w.description}</p>
        <dl class="overlay-meta">
          <dt>Year</dt><dd>${w.year}</dd>
          <dt>Medium</dt><dd>${w.medium}</dd>
          ${(w.links || []).map(g => `<dt>${g.label}</dt><dd class="overlay-meta-links">${g.items.map(l => `<a class="overlay-link" href="${l.url}" target="_blank" rel="noopener">${l.text} ↗</a>`).join('')}</dd>`).join('')}
        </dl>
        ${w.note ? `<p class="overlay-note"><strong>Note</strong> ${w.note}</p>` : ''}
      </aside>
    </div>
    ${w.story ? storyHTML(w) : ''}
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

function frontispieceHotspots() {
  const items = [
    { top: 6, left: 50, align: 'center', text: 'Job 41:24 (Vulgate) — “no power on earth compares to him”' },
    { top: 16, left: 47, align: 'center', text: 'Crown — sovereign authority' },
    { top: 28, left: 17, align: 'left', text: 'Sword — power to command and punish' },
    { top: 23, left: 78, align: 'right', text: 'Crozier — authority over the church' },
    { top: 20, left: 50, align: 'center', text: 'Hundreds of citizens, one body' },
    { top: 46, left: 50, align: 'center', text: 'The peace his power secures' },
    { top: 55, left: 10, align: 'left', text: 'Castle — fortress of civil power' },
    { top: 55, left: 90, align: 'right', text: 'Church — seat of spiritual power' },
    { top: 64, left: 10, align: 'left', text: 'Crown — civil rule' },
    { top: 64, left: 90, align: 'right', text: 'Mitre — church authority' },
    { top: 73, left: 10, align: 'left', text: 'Cannon — weapon of war' },
    { top: 73, left: 90, align: 'right', text: 'Thunderbolts — excommunication' },
    { top: 82, left: 10, align: 'left', text: 'Trophy of arms — civil combat' },
    { top: 82, left: 90, align: 'right', text: 'Dilemma & syllogism — the church’s arguments' },
    { top: 91, left: 10, align: 'left', text: 'Two armies clash — civil war' },
    { top: 91, left: 90, align: 'right', text: 'Church council — ecclesiastical court' }
  ];
  return items.map((it) => {
    const transform = it.align === 'left' ? 'translateY(-50%)'
      : it.align === 'right' ? 'translate(-100%, -50%)'
      : 'translate(-50%, -50%)';
    return `<span class="frontispiece-annot" data-x="${it.left}" data-y="${it.top}" data-tf="${transform}" style="top:${it.top}%; left:${it.left}%; transform:${transform};">${it.text}</span>`;
  }).join('');
}

const research = {
  'brown-mural': {
    tag: 'Augmented Reality',
    title: 'Brown v. Board of Education Mural',
    body1: "An augmented-reality layer built directly on top of a mural commemorating Brown v. Board of Education — anchored to its real-world location, so a visitor's own phone becomes a window onto context and motion the wall itself can't hold. Point a camera at the mural and the experience recognizes exactly where you're standing and what you're looking at, then brings the rest of the story forward.",
    historyHtml: `
      <p class="overlay-desc"><em>Brown v. Board of Education of Topeka</em>, 347 U.S. 483 (1954), was the U.S. Supreme Court case that struck down state laws establishing separate public schools for Black and white students, overturning the "separate but equal" doctrine of <em>Plessy v. Ferguson</em>. It consolidated five lawsuits from different states but carried the name of the Topeka plaintiffs — Oliver Brown and twelve other families, represented by the <a class="overlay-link" href="https://en.wikipedia.org/wiki/NAACP" target="_blank" rel="noopener">NAACP</a> with Thurgood Marshall arguing before the Court. The unanimous decision, delivered by Chief Justice Earl Warren on May 17, 1954, held that segregated schools were inherently unequal.</p>
      <p class="overlay-desc">Topeka has since built a public memory around that history: the former Monroe Elementary School — one of the city's segregated Black elementary schools, and a site named in the original case — now operates as the Brown v. Board of Education National Historical Park. In 2018, a team of nearly thirty artists led by Michael Toombs painted a large public mural, "Brown v. Board Mural Project: Legacy & Vision," near the historic site to mark the case's legacy. That mural is what this AR piece is built on top of.</p>
      <p class="overlay-desc">Using a public wall this way — as a deliberate vehicle for social and political commentary, aimed at everyone who passes by rather than a gallery audience — traces largely to the Mexican Muralism movement of the 1920s, a government-sponsored program born out of the Mexican Revolution. Diego Rivera, alongside David Alfaro Siqueiros and José Clemente Orozco, is credited as one of its founding figures, painting large-scale frescoes that put workers, Indigenous history, and political struggle on civic buildings for the public to see. That tradition of the mural as collective memory and civic statement is the direct ancestor of community mural projects like Topeka's.</p>
      <div class="reading-card">
        <span class="reading-tab">Further Reading</span>
        <div class="reading-card-body">
          <p class="reading-group-title">What is Brown v. Board of Education?</p>
          <ul class="overlay-links-list">
            <li><a class="overlay-link" href="https://en.wikipedia.org/wiki/Brown_v._Board_of_Education" target="_blank" rel="noopener">Brown v. Board of Education — Wikipedia</a></li>
            <li><a class="overlay-link" href="https://en.wikipedia.org/wiki/Brown_v._Board_of_Education_National_Historical_Park" target="_blank" rel="noopener">Brown v. Board of Education National Historical Park — Wikipedia</a></li>
            <li><a class="overlay-link" href="https://www.nps.gov/brvb/learn/news/mural.htm" target="_blank" rel="noopener">Brown v. Board Mural Project: Legacy &amp; Vision — National Park Service</a></li>
          </ul>
          <div class="reading-divider"></div>
          <p class="reading-group-title">Where does the mural come from?</p>
          <ul class="overlay-links-list">
            <li><a class="overlay-link" href="https://en.wikipedia.org/wiki/Mexican_muralism" target="_blank" rel="noopener">Mexican Muralism — Wikipedia</a></li>
            <li><a class="overlay-link" href="https://en.wikipedia.org/wiki/Diego_Rivera" target="_blank" rel="noopener">Diego Rivera — Wikipedia</a></li>
          </ul>
        </div>
      </div>
    `,
    heroImg: 'img/projects/brown-mural.jpg',
    heroImgAlt: 'The Brown v. Board Mural in Topeka, Kansas: a purple wall with large painted faces, a rainbow globe, the words WE and TOPEKA, and the case citation 347 U.S. 483 (1954)',
    heroCredit: 'Brown v. Board Mural Project: Legacy &amp; Vision (2018), Topeka, Kansas, led by Michael Toombs.',
    video: 'media/brown-mural-united-we-stand-geo.mp4',
    videoLabel: 'Brown v. Board mural AR piece — on-site geolocation screen recording',
    videoCaption: "Pinned to the mural's real-world location with Adobe Aero and Google's ARCore geospatial tracking, then screen-recorded on site.",
    images: [
      {
        src: 'img/projects/brown-mural-united-we-stand-detail.jpg',
        alt: 'A painted wooden cut-out of a figure in a U.S. Army uniform jacket and an American-flag skirt, with the words United We Stand across a rainbow hem, mounted on the blue mural wall',
        credit: 'Detail, Brown v. Board Mural Project: Legacy &amp; Vision (2018), Topeka, Kansas.'
      },
      {
        video: 'media/brown-mural-united-we-stand.mp4',
        alt: 'BvB United We Stand — animation of the United We Stand figure',
        credit: 'The illustration and animation were done with Adobe Fresco.'
      }
    ],
    body2: "The geolocation side of this project runs on Adobe Aero together with Google's ARCore kit, which handles the geolocation tracking that anchors the animation to its real-world location. Now that vibe coding has entered the picture, I'm using it to write and iterate on the interaction logic itself — prompting, testing, and refining the geolocation triggers and AR behavior conversationally instead of hand-coding every piece from scratch."
  },
  'faculty-colloquium': {
    tag: 'Research Talk',
    title: 'Faculty Colloquium',
    sections: [
      {
        heading: 'Overview',
        html: `
          <p class="overlay-desc">Washburn's Spring 2024 Faculty Colloquium built its semester around a single shared text, and asked each presenter to bring their own research into conversation with it. My talk paired two threads: a short augmented-reality piece built directly around the reading itself, covered here, and the AR conversion of the <a href="#research-brown-mural" class="research-inline-link" data-research-id="brown-mural"><span class="research-inline-text">Brown v. Board of Education mural in Topeka</span><span class="research-inline-circle" aria-hidden="true">→</span></a> that I was already developing.</p>
          <div class="research-media-pair">
            <img class="research-media" src="${v('img/projects/faculty-colloquium-tts-cover.jpg')}" alt="Talking to Strangers: Anxieties of Citizenship Since Brown v. Board of Education, by Danielle Allen">
            <div>
              <p class="overlay-desc"><em>Talking to Strangers: Anxieties of Citizenship Since Brown v. Board of Education</em>, by the political theorist Danielle Allen (2004) — the shared reading the colloquium built its semester around, and the direct thematic link to the Brown v. Board mural work.</p>
              <p class="image-credit">Cover image: University of Chicago Press, 2004. Used here for identification/commentary.</p>
            </div>
          </div>
        `
      },
      {
        heading: 'Theoretical Framing',
        html: `
          <p class="overlay-desc">The through-line of the talk was Thomas Hobbes: the state of nature, the "war of all against all," and the frontispiece of <em>Leviathan</em> — the engraving where a crowd of individual citizens composes the body of a single towering sovereign figure looking out over the land.</p>
          <p class="overlay-desc">That image became a literal template for the AR interaction design I'd go on to use: many individual figures resolving into one shared form, read as a single unified body only from one chosen vantage point.</p>
          <div class="research-media-row3">
            <figure><img src="${v('img/projects/faculty-colloquium-hobbes.jpg')}" alt="Portrait of Thomas Hobbes"><figcaption>Thomas Hobbes</figcaption></figure>
            <figure><img src="${v('img/projects/faculty-colloquium-leviathan-book.jpg')}" alt="Leviathan title page, 1651"><figcaption>Leviathan, 1651</figcaption></figure>
            <figure><img src="${v('img/projects/faculty-colloquium-leviathan-illustration.jpg')}" alt="Leviathan frontispiece illustration"><figcaption>Frontispiece detail</figcaption></figure>
          </div>
        `
      },
      {
        heading: 'Interpretation',
        html: `
          <p class="overlay-desc">For the reading-group piece, I redrew the Leviathan frontispiece itself — replacing its crown, sword, and sceptre with segregation-era signage and restraints — and used that redrawn page as the AR experience's own trackable image target.</p>
          <div class="frontispiece-wrap">
            <img class="research-media" src="${v('img/projects/faculty-colloquium-leviathan.jpg')}" alt="Frontispiece of Thomas Hobbes's Leviathan, 1651">
            ${frontispieceHotspots()}
          </div>
          <p class="overlay-hint">Hover the engraving to read its iconography.</p>
          <div class="magnify-wrap">
            <img class="research-media" src="${v('img/projects/faculty-colloquium-original-drawing.jpg')}" alt="My redrawn Leviathan frontispiece, used as the AR image target">
            <div class="magnify-lens"></div>
          </div>
          <p class="overlay-hint">Hover to zoom in on the drawing, illustrated with Adobe Fresco.</p>
        `
      },
      {
        heading: 'Technology',
        html: `
          <p class="overlay-desc">The toolchain for this piece ran on Adobe Aero together with Google's ARCore kit, which handles the geolocation tracking that anchors the animation to its real-world location. Looking ahead, vibe coding is what I'll use to build and deploy a standalone mobile app for a wider series of <em>Talking to Strangers</em> AR/VR/XR experiences, opening the work up to the public.</p>
          <p class="overlay-desc">To experience it, a visitor scans a QR code — or just follows a link — that opens the AR session right in the browser. It first asks to scan the surrounding space: Google's ARCore plugin uses that scan to identify exactly where you're standing, and once it has that fix, the AR animation itself starts to play.</p>
          <p class="overlay-desc">The AR display itself is roughly 20 meters wide and 10 meters tall — about 66 feet wide and 33 feet tall. In the AR recording below, comparing the animation's height against the building standing behind it gives a real sense of just how large the piece reads in person.</p>
          <div class="research-video-frame"><video src="${v('media/faculty-colloquium-tts-original.mp4')}" controls playsinline aria-label="Talking to Strangers — original recording"></video></div>
          <div class="research-video-frame"><video src="${v('media/faculty-colloquium-tts-ar-recording.mp4')}" controls playsinline aria-label="Talking to Strangers — AR recording"></video></div>
          <p class="overlay-hint">This is done with Adobe Aero, ARCore by Google, and height roughly 20 meters by 10 meters (about 66 by 33 feet).</p>
        `
      }
    ]
  }
};

function renderResearch(r, id) {
  const ids = Object.keys(research);
  const idx = ids.indexOf(id);
  const nextId = ids[(idx + 1) % ids.length];
  const next = research[nextId];
  overlayEyebrow.textContent = 'Artechumanity · Research';

  const body = r.sections ? r.sections.map((s) => `<h3 class="research-section-head">${s.heading}</h3>${s.html}`).join('') : r.placeholder ? `
      <p class="ph ph-line" style="width:95%"></p>
      <p class="ph ph-line" style="width:88%"></p>
      <p class="ph ph-line" style="width:60%"></p>
      <div class="ph research-hero-img" aria-label="Image coming soon" style="margin-top:20px;"></div>
  ` : `
      <p class="overlay-desc">${r.body1}</p>
      ${r.historyHtml || ''}
      ${r.heroImg ? `
        <div class="research-hero-img-wrap">
          <img class="research-hero-img" src="${v(r.heroImg)}" alt="${r.heroImgAlt || ''}">
          ${r.heroCredit ? `<p class="image-credit">${r.heroCredit}</p>` : ''}
        </div>
      ` : `<div class="ph research-hero-img" aria-label="Image coming soon"></div>`}
      <p class="overlay-desc">${r.body2}</p>
      <div class="research-image-row${r.images ? ' portrait' : ''}">
        ${[0, 1].map((i) => {
          const im = (r.images || [])[i];
          return im ? `
            <figure class="research-image-fig">
              ${im.video
                ? `<video class="research-image" src="${v(im.video)}" controls playsinline aria-label="${im.alt || ''}"></video>`
                : `<img class="research-image" src="${v(im.src)}" alt="${im.alt || ''}">`}
              ${im.credit ? `<p class="image-credit">${im.credit}</p>` : ''}
            </figure>
          ` : `<div class="ph research-image" aria-label="Image coming soon"></div>`;
        }).join('')}
      </div>
      ${r.video ? `
        <div class="research-video-frame"><video src="${v(r.video)}" controls playsinline aria-label="${r.videoLabel || ''}"></video></div>
        ${r.videoCaption ? `<p class="overlay-hint">${r.videoCaption}</p>` : ''}
      ` : `
        <div class="research-video-row">
          <div class="ph research-video" aria-label="Video coming soon">
            <span class="play-btn" aria-hidden="true"><svg viewBox="0 0 24 24" width="22" height="22"><path d="M8 5v14l11-7z" fill="currentColor"/></svg></span>
          </div>
          <div class="ph research-video" aria-label="Video coming soon">
            <span class="play-btn" aria-hidden="true"><svg viewBox="0 0 24 24" width="22" height="22"><path d="M8 5v14l11-7z" fill="currentColor"/></svg></span>
          </div>
        </div>
      `}
  `;

  const nav = `
    <nav class="research-nav" aria-label="Research projects">
      <p class="research-nav-head">Research</p>
      <ul>
        ${ids.map((rid) => `
          <li>
            <button class="research-nav-item${rid === id ? ' is-current' : ''}" type="button" data-research-id="${rid}"${rid === id ? ' aria-current="page"' : ''}>
              <span class="research-nav-tag">${research[rid].tag}</span>
              <span class="research-nav-title">${research[rid].title}</span>
            </button>
          </li>
        `).join('')}
      </ul>
    </nav>
  `;

  overlayBody.innerHTML = `
    <div class="research-layout">
    ${nav}
    <div class="research-body">
      <p class="research-kicker">${r.tag}</p>
      <h2 class="overlay-title research-title">${r.title}</h2>
      ${body}
      <button class="overlay-nav-btn next research-next" type="button" data-research-id="${nextId}">
        <span><span class="overlay-nav-label">Next →</span><span class="overlay-nav-title">${next.title}</span></span>
        <span class="ph research-next-thumb" aria-hidden="true"></span>
      </button>
    </div>
    </div>
  `;
}

function openResearch(id, push = true, fromNav = false) {
  const r = research[id];
  if (!r) return;
  const wasOpen = overlay.classList.contains('is-open');
  renderResearch(r, id);
  overlay.classList.add('is-open');
  overlay.scrollTop = 0;
  document.body.style.overflow = 'hidden';
  if (push && location.hash !== `#research-${id}`) history.pushState(null, '', `#research-${id}`);
  if (!wasOpen) lastFocused = document.activeElement;
  if (fromNav) overlayBody.querySelector('.research-nav-item.is-current').focus();
  else $('overlayClose').focus();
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
  if (!fromHistory && (location.hash.startsWith('#work-') || location.hash.startsWith('#research-'))) history.replaceState(null, '', location.pathname + location.search);
  if (lastFocused) lastFocused.focus();
}

grid.addEventListener('click', (e) => {
  const tile = e.target.closest('.work-tile');
  if (tile) openWork(tile.dataset.id);
});

overlayBody.addEventListener('click', (e) => {
  const storyPhoto = e.target.closest('.story-photo');
  if (storyPhoto) { openLightbox(+storyPhoto.dataset.photo, storyPhoto); return; }
  if (e.target.closest('.story-more')) { openPhotoSheet(); return; }

  const researchNavItem = e.target.closest('.research-nav-item');
  if (researchNavItem) {
    if (!researchNavItem.classList.contains('is-current')) openResearch(researchNavItem.dataset.researchId, true, true);
    return;
  }

  const navBtn = e.target.closest('.overlay-nav-btn');
  if (navBtn) {
    if (navBtn.dataset.researchId) openResearch(navBtn.dataset.researchId);
    else openWork(navBtn.dataset.id);
    return;
  }

  const inlineLink = e.target.closest('.research-inline-link');
  if (inlineLink && inlineLink.dataset.researchId) {
    e.preventDefault();
    openResearch(inlineLink.dataset.researchId);
    return;
  }

  const poster = e.target.closest('.video-poster');
  if (poster) {
    const wrap = document.createElement('div');
    wrap.className = 'overlay-video' + (poster.classList.contains('is-cover') ? ' is-cover' : '');
    wrap.innerHTML = `<iframe src="https://player.vimeo.com/video/${poster.dataset.video}?title=0&byline=0&portrait=0&autoplay=1" frameborder="0" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen title="video"></iframe>`;
    poster.replaceWith(wrap);
  }
});

$('researchBrownMural').addEventListener('click', () => openResearch('brown-mural'));
$('researchFacultyColloquium').addEventListener('click', () => openResearch('faculty-colloquium'));

let activeFrontispieceWrap = null;
document.addEventListener('mousemove', (e) => {
  const hovered = (e.target.closest && e.target.closest('.frontispiece-wrap')) || null;
  if (hovered !== activeFrontispieceWrap && activeFrontispieceWrap) {
    activeFrontispieceWrap.querySelectorAll('.frontispiece-annot').forEach((a) => {
      a.style.opacity = 0;
      a.style.transform = `${a.dataset.tf} scale(.82)`;
    });
  }
  activeFrontispieceWrap = hovered;
  if (!hovered) return;
  const rect = hovered.getBoundingClientRect();
  const px = ((e.clientX - rect.left) / rect.width) * 100;
  const py = ((e.clientY - rect.top) / rect.height) * 100;
  const radius = Math.max(150, rect.width * 0.26);
  const inner = radius * 0.45;
  hovered.querySelectorAll('.frontispiece-annot').forEach((a) => {
    const dx = ((px - parseFloat(a.dataset.x)) / 100) * rect.width;
    const dy = ((py - parseFloat(a.dataset.y)) / 100) * rect.height;
    const dist = Math.sqrt(dx * dx + dy * dy);
    const t = dist <= inner ? 1 : Math.max(0, Math.min(1, 1 - (dist - inner) / (radius - inner)));
    const eased = t * t * (3 - 2 * t);
    a.style.opacity = eased;
    a.style.transform = `${a.dataset.tf} scale(${(0.82 + 0.18 * eased).toFixed(3)})`;
  });
});

const MAGNIFY_ZOOM = 2.4;
document.addEventListener('mousemove', (e) => {
  const wrap = e.target.closest && e.target.closest('.magnify-wrap');
  if (!wrap) return;
  const lens = wrap.querySelector('.magnify-lens');
  const img = wrap.querySelector('img');
  if (!lens || !img) return;
  const rect = wrap.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  const size = lens.offsetWidth;
  lens.style.left = `${x - size / 2}px`;
  lens.style.top = `${y - size / 2}px`;
  lens.style.backgroundImage = `url(${img.currentSrc || img.src})`;
  lens.style.backgroundSize = `${rect.width * MAGNIFY_ZOOM}px ${rect.height * MAGNIFY_ZOOM}px`;
  lens.style.backgroundPosition = `${-(x * MAGNIFY_ZOOM - size / 2)}px ${-(y * MAGNIFY_ZOOM - size / 2)}px`;
});


function storyPhotos(w) {
  const st = w.story;
  const list = [];
  st.photoGroups.forEach(([group, from, to]) => {
    for (let n = from; n <= to; n++) {
      const id = String(n).padStart(2, '0');
      list.push({ n, group, src: `${st.photoDir}${id}.jpg`, thumb: `${st.photoDir}${id}-sm.jpg`, alt: `${group}, ${w.title}` });
    }
  });
  return list;
}

function storyHTML(w) {
  const st = w.story;
  const all = storyPhotos(w);
  storyState.photos = all;
  storyState.title = st.photosTitle;
  const tile = (p) => `<button class="story-photo" type="button" data-photo="${all.indexOf(p)}" aria-label="Open photo: ${p.group}"><img src="${v(p.thumb)}" alt="${p.alt}" loading="lazy"></button>`;
  const featured = st.featured.map((n) => all.find((p) => p.n === n)).filter(Boolean);
  return `
    <section class="story">
      <p class="story-eyebrow">${st.eyebrow}</p>
      <h3 class="story-heading">${st.heading}</h3>
      <p class="story-lead">${st.lead}</p>
      <dl class="story-facts">${st.facts.map(([big, small]) => `<div><dt>${big}</dt><dd>${small}</dd></div>`).join('')}</dl>
      <div class="story-cols">${st.columns.map(([h, t]) => `<div><h4>${h}</h4><p>${t}</p></div>`).join('')}</div>
      <div class="story-photos-head"><h4>${st.photosTitle}</h4><span>${st.photosCredit}</span></div>
      <div class="story-photos">${featured.map(tile).join('')}</div>
      <button class="story-more" type="button">See all ${all.length} photos <span aria-hidden="true">→</span></button>
      <p class="story-source">${st.source}</p>
    </section>`;
}

const storyState = { photos: [], title: '' };

/* "See all" photo sheet: every photo, grouped in event order */
const photoSheet = document.createElement('div');
photoSheet.className = 'photo-sheet';
photoSheet.setAttribute('role', 'dialog');
photoSheet.setAttribute('aria-modal', 'true');
photoSheet.setAttribute('aria-label', 'All photos');
document.body.appendChild(photoSheet);
function openPhotoSheet() {
  const groups = [];
  storyState.photos.forEach((p, i) => {
    let g = groups.find((x) => x.name === p.group);
    if (!g) groups.push(g = { name: p.group, items: [] });
    g.items.push({ p, i });
  });
  photoSheet.innerHTML = `
    <div class="photo-sheet-bar">
      <span class="photo-sheet-title">${storyState.title} · ${storyState.photos.length} photos</span>
      <button class="overlay-close photo-sheet-close" type="button" aria-label="Close">✕</button>
    </div>
    <div class="photo-sheet-body">
      ${groups.map((g) => `
        <div class="photo-sheet-group">
          <h4>${g.name}</h4>
          <div class="photo-sheet-grid">${g.items.map(({ p, i }) => `<button class="story-photo" type="button" data-photo="${i}" aria-label="Open photo ${i + 1}: ${p.group}"><img src="${v(p.thumb)}" alt="${p.alt}" loading="lazy"></button>`).join('')}</div>
        </div>`).join('')}
    </div>`;
  photoSheet.classList.add('is-open');
  photoSheet.scrollTop = 0;
  photoSheet.querySelector('.photo-sheet-close').focus();
}
function closePhotoSheet() {
  photoSheet.classList.remove('is-open');
  const more = overlayBody.querySelector('.story-more');
  if (more) more.focus();
}
photoSheet.addEventListener('click', (e) => {
  if (e.target.closest('.photo-sheet-close')) { closePhotoSheet(); return; }
  const btn = e.target.closest('.story-photo');
  if (btn) openLightbox(+btn.dataset.photo, btn);
});

/* Full-screen photo viewer for story photographs */
const lightbox = document.createElement('div');
lightbox.className = 'lightbox';
lightbox.setAttribute('role', 'dialog');
lightbox.setAttribute('aria-modal', 'true');
lightbox.setAttribute('aria-label', 'Photo viewer');
lightbox.innerHTML = `
  <button class="lightbox-close" type="button" aria-label="Close">×</button>
  <button class="lightbox-prev" type="button" aria-label="Previous photo">←</button>
  <figure class="lightbox-figure"><img alt=""><figcaption></figcaption></figure>
  <button class="lightbox-next" type="button" aria-label="Next photo">→</button>`;
document.body.appendChild(lightbox);
let lbIndex = 0;
let lbReturn = null;
function showLightbox(i) {
  const list = storyState.photos;
  lbIndex = (i + list.length) % list.length;
  const p = list[lbIndex];
  const img = lightbox.querySelector('img');
  img.src = v(p.src);
  img.alt = p.alt;
  lightbox.querySelector('figcaption').textContent = `${p.group} · ${lbIndex + 1} / ${list.length}`;
  [lbIndex - 1, lbIndex + 1].forEach((k) => { const q = list[(k + list.length) % list.length]; if (q) new Image().src = v(q.src); });
}
function openLightbox(i, from) {
  lbReturn = from || null;
  showLightbox(i);
  lightbox.classList.add('is-open');
  lightbox.querySelector('.lightbox-close').focus();
}
function closeLightbox() {
  lightbox.classList.remove('is-open');
  if (lbReturn) lbReturn.focus();
}
let lbTouchX = null;
lightbox.addEventListener('touchstart', (e) => { lbTouchX = e.touches[0].clientX; }, { passive: true });
lightbox.addEventListener('touchend', (e) => {
  if (lbTouchX === null) return;
  const dx = e.changedTouches[0].clientX - lbTouchX;
  lbTouchX = null;
  if (Math.abs(dx) > 40) showLightbox(lbIndex + (dx < 0 ? 1 : -1));
});
lightbox.addEventListener('click', (e) => {
  if (e.target.closest('.lightbox-prev')) showLightbox(lbIndex - 1);
  else if (e.target.closest('.lightbox-next')) showLightbox(lbIndex + 1);
  else if (e.target.closest('.lightbox-close') || !e.target.closest('.lightbox-figure img')) closeLightbox();
});
document.addEventListener('keydown', (e) => {
  if (!lightbox.classList.contains('is-open')) {
    if (photoSheet.classList.contains('is-open') && e.key === 'Escape') { e.stopPropagation(); closePhotoSheet(); }
    return;
  }
  if (e.key === 'Escape') { e.stopPropagation(); closeLightbox(); }
  else if (e.key === 'ArrowLeft') showLightbox(lbIndex - 1);
  else if (e.key === 'ArrowRight') showLightbox(lbIndex + 1);
}, true);

$('overlayClose').addEventListener('click', () => closeWork());
overlay.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeWork(); });
window.addEventListener('popstate', () => {
  const m = location.hash.match(/^#work-(.+)/);
  const rm = location.hash.match(/^#research-(.+)/);
  if (m) openWork(m[1], false);
  else if (rm) openResearch(rm[1], false);
  else closeWork(true);
});

const initial = location.hash.match(/^#work-(.+)/);
const initialResearch = location.hash.match(/^#research-(.+)/);
if (initial) openWork(initial[1], false);
else if (initialResearch) openResearch(initialResearch[1], false);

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
