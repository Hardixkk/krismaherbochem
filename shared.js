/* ═══════════════════════════════════════════════════════
   shared.js — Krismaherbochem
   Single source of truth for ALL pages
   DB key: krisma_v5
═══════════════════════════════════════════════════════ */

const DB_KEY = 'krisma_v5';
const DEF_IDS = ['m1','m2','m3','m4','m5','m6'];
const CAT_STYLE = {
  syrup:  { icon:'🍃', color:'#e8f5ec' },
  cough:  { icon:'🌿', color:'#dff0e3' },
  liver:  { icon:'🌱', color:'#f1f8e9' },
  enzyme: { icon:'🌾', color:'#f3e5f5' },
  oil:    { icon:'🫙', color:'#fff8e1' },
  tablet: { icon:'💊', color:'#e3f2fd' },
  other:  { icon:'🌻', color:'#fff3e0' },
};

/* ── Default medicines — always seeded on every page ── */
const DEFAULT_MEDICINES = [
  {
    id:'m1', name:'KRIMIN Syrup', category:'syrup',
    description:'Powerful herbal deworming syrup that eliminates intestinal worms and parasites safely.',
    uses:'Intestinal worm infestations,Roundworms and tapeworms,Hookworm infections,Poor appetite due to worms,Preventive deworming',
    benefits:'Kills & expels intestinal worms,Safe for children from 2 years,Improves appetite and weight,Boosts post-deworming immunity,No harsh chemicals',
    ingredients:'Vidanga,Palash Beej,Tulsi,Ajwain,Neem Patra,Haldi',
    dosage:'Adults: 15ml twice daily|Children 5–12yr: 10ml twice daily|Children 2–5yr: 5ml twice daily',
    images:[], price:'₹90 / 200ml', icon:'🍃', color:'#e8f5ec',
    tags:['Deworming','Children Safe','Herbal']
  },
  {
    id:'m2', name:'KRIDIN Cough Syrup', category:'cough',
    description:'Herbal expectorant for dry and wet cough, throat irritation, and respiratory congestion.',
    uses:'Dry and productive cough,Throat irritation and soreness,Bronchitis and congestion,Seasonal cough and cold,Allergic cough',
    benefits:'Soothes throat immediately,Expels phlegm effectively,No drowsiness — safe daytime use,Antibacterial protection,Safe for children above 2 years',
    ingredients:'Vasaka,Tulsi,Mulethi,Adrak,Pipali,Honey,Kantakari',
    dosage:'Adults: 15ml 3× daily|Children 5–12yr: 10ml 3× daily|Children 2–5yr: 5ml 3× daily',
    images:[], price:'₹85 / 200ml', icon:'🌿', color:'#dff0e3',
    tags:['Expectorant','Throat Relief','No Drowsiness']
  },
  {
    id:'m3', name:'KRILIVE Liver Syrup', category:'liver',
    description:'Hepatoprotective liver tonic for complete liver detox, protection, and regeneration.',
    uses:'Fatty liver disease,Elevated SGOT and SGPT,Jaundice recovery,Viral hepatitis adjunct,General liver detox',
    benefits:'Reduces elevated liver enzymes,Promotes hepatocyte regeneration,Detoxifies liver naturally,Anti-inflammatory liver protection,Improves bile secretion',
    ingredients:'Kutki,Bhumi Amla,Punarnava,Kalmegh,Triphala,Rohitaka,Kasni',
    dosage:'Adults: 15–20ml twice daily|Children 5–12yr: 10ml twice daily',
    images:[], price:'₹120 / 200ml', icon:'🌱', color:'#f1f8e9',
    tags:['Liver Tonic','Detox','Hepatic']
  },
  {
    id:'m4', name:'KRIDEX Syrup', category:'syrup',
    description:'Digestive enzyme syrup for better appetite, less bloating, and enhanced nutrient absorption.',
    uses:'Loss of appetite,Indigestion and dyspepsia,Abdominal bloating and gas,Constipation,Post-illness recovery',
    benefits:'Stimulates digestive enzymes,Improves appetite quickly,Reduces bloating and gas,Enhances nutrient absorption,Gentle constipation relief',
    ingredients:'Ajwain,Saunf,Jeera,Haritaki,Shatavari,Dhania,Pippali',
    dosage:'Adults: 15–20ml twice daily|Children 5–12yr: 10ml twice daily',
    images:[], price:'₹95 / 200ml', icon:'🪴', color:'#e0f2f1',
    tags:['Digestion','Appetite','Enzyme']
  },
  {
    id:'m5', name:'KRIZYME Syrup', category:'enzyme',
    description:'Advanced enzyme and probiotic formula for optimal gut health and digestive comfort.',
    uses:'Indigestion and acidity,IBS symptoms,Post-antibiotic gut restoration,Malabsorption syndromes,Leaky gut support',
    benefits:'Natural enzyme supplementation,Restores gut microbiome,Reduces GERD symptoms,Anti-inflammatory intestinal action,Supports gut-immune axis',
    ingredients:'Papain,Bromelain,Triphala,Yashtimadhu,Shatavari,Amla,Baheda',
    dosage:'Adults: 15–20ml twice daily|Children 5–12yr: 10ml twice daily',
    images:[], price:'₹130 / 200ml', icon:'🌾', color:'#f3e5f5',
    tags:['Probiotic','Gut Health','Enzyme']
  },
  {
    id:'m6', name:'KRITOL Oil', category:'oil',
    description:'Ayurvedic pain relief oil for joints, muscles, arthritis, and sports injuries.',
    uses:'Rheumatoid and osteoarthritis,Joint pain — knee hip shoulder,Muscle pain and sports injuries,Back and neck pain,Sciatica',
    benefits:'Fast-penetrating deep relief,Reduces joint swelling,Warming improves circulation,Reduces morning stiffness,Safe for daily massage',
    ingredients:'Nirgundi,Mahanarayan Tail,Camphor,Eucalyptus Oil,Sesame Oil,Shallaki,Ashwagandha',
    dosage:'Apply and massage 5–10 min twice daily|External use only',
    images:[], price:'₹140 / 100ml', icon:'🫙', color:'#fff8e1',
    tags:['Pain Relief','Joint Care','Topical']
  },
];

/* ═══════════════════════════════════════════════════════
   DATABASE HELPERS
═══════════════════════════════════════════════════════ */

function dbGet() {
  try { return JSON.parse(localStorage.getItem(DB_KEY)) || []; } catch(e) { return []; }
}

function dbSet(data) {
  try { localStorage.setItem(DB_KEY, JSON.stringify(data)); } catch(e) {}
}

function dbSeed() {
  /* Clear ALL old keys from previous versions */
  ['krisma_med_v1','krisma_med_v2','krisma_med_v3','krisma_med_v4',
   'krisma_v4','krismaherbochem_medicines'].forEach(k => {
    try { localStorage.removeItem(k); } catch(e) {}
  });

  const current    = dbGet();
  const currentIds = current.map(m => m.id);

  /* Keep any admin-added medicines */
  const adminAdded     = current.filter(m => !DEF_IDS.includes(m.id));
  const missingDefault = DEFAULT_MEDICINES.filter(m => !currentIds.includes(m.id));

  if (missingDefault.length > 0 || current.length === 0) {
    /* Put defaults first, admin-added after */
    dbSet([...DEFAULT_MEDICINES, ...adminAdded]);
  }
}

/* ═══════════════════════════════════════════════════════
   UTILITY HELPERS  (used by every page)
═══════════════════════════════════════════════════════ */

function getCatStyle(m) {
  if (!m) return { icon:'🌿', color:'#e8f5ec', tags:['ayurvedic'] };
  const c = CAT_STYLE[m.category] || CAT_STYLE.other;
  return {
    icon:  m.icon  || c.icon,
    color: m.color || c.color,
    tags:  (m.tags && m.tags.length) ? m.tags : [m.category || 'other'],
  };
}

function getImages(m) {
  try {
    return (m.images && m.images.length) ? m.images : (m.image ? [{ src: m.image }] : []);
  } catch(e) { return []; }
}

function escHtml(s) {
  return String(s || '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');
}

function splitCsv(s) {
  return (s || '').split(',').map(x => x.trim()).filter(Boolean);
}

/* ═══════════════════════════════════════════════════════
   CARD SLIDER  (used on index.html and products.html)
═══════════════════════════════════════════════════════ */

const _SL = {};

function sliderInit(sid) {
  const track = document.getElementById(sid + '-track');
  if (!track) return;
  _SL[sid] = { idx: 0, total: track.children.length };
  const wrap = document.getElementById(sid + '-wrap');
  if (wrap && !wrap.dataset.sw) {
    wrap.dataset.sw = '1';
    let sx = 0;
    wrap.addEventListener('touchstart', e => { sx = e.touches[0].clientX; }, { passive: true });
    wrap.addEventListener('touchend',   e => {
      const dx = e.changedTouches[0].clientX - sx;
      if (Math.abs(dx) > 28) sliderMove(sid, dx < 0 ? 1 : -1);
    }, { passive: true });
  }
}

function sliderMove(sid, dir) {
  const s = _SL[sid]; if (!s || s.total <= 1) return;
  s.idx = (s.idx + dir + s.total) % s.total;
  sliderApply(sid);
}

function sliderGoto(sid, i) {
  const s = _SL[sid]; if (!s) return;
  s.idx = i; sliderApply(sid);
}

function sliderApply(sid) {
  const s = _SL[sid]; if (!s) return;
  const track = document.getElementById(sid + '-track');
  if (track) track.style.transform = `translateX(-${s.idx * 100}%)`;
  const dots = document.getElementById(sid + '-dots');
  if (dots) dots.querySelectorAll('.sl-dot').forEach((d, i) => d.classList.toggle('on', i === s.idx));
}

function initAllSliders(container) {
  if (!container) return;
  container.querySelectorAll('.slider-wrap[id]').forEach(wrap => {
    sliderInit(wrap.id.replace('-wrap', ''));
  });
}

/* Make slider functions global for inline onclick */
window.sliderMove = sliderMove;
window.sliderGoto = sliderGoto;

/* ═══════════════════════════════════════════════════════
   PRODUCT CARD BUILDER
═══════════════════════════════════════════════════════ */

function buildProductCard(m, onClickFn) {
  const s    = getCatStyle(m);
  const sid  = 'c' + m.id.replace(/[^a-z0-9]/gi, '');
  const imgs = getImages(m);
  const isNew = !DEF_IDS.includes(m.id);

  const slides = imgs.length
    ? imgs.map(im =>
        `<div class="slider-slide">
          <img src="${escHtml(im.src)}" alt="${escHtml(m.name)}" loading="lazy"
               onerror="this.parentNode.innerHTML='<span style=font-size:3.5rem;line-height:1>${s.icon}</span>'"/>
        </div>`).join('')
    : `<div class="slider-slide" style="background:${s.color};font-size:clamp(3rem,6vw,4.5rem);">${s.icon}</div>`;

  const controls = imgs.length > 1
    ? `<button class="sl-btn sl-prev" onclick="sliderMove('${sid}',-1);event.stopPropagation()">&#8249;</button>
       <button class="sl-btn sl-next" onclick="sliderMove('${sid}',1);event.stopPropagation()">&#8250;</button>
       <div class="sl-dots" id="${sid}-dots">
         ${imgs.map((_,i) => `<button class="sl-dot ${i===0?'on':''}" onclick="sliderGoto('${sid}',${i});event.stopPropagation()"></button>`).join('')}
       </div>`
    : '';

  const onclick = onClickFn ? `onclick="${onClickFn}('${escHtml(m.id)}')"` : '';
  const href    = onClickFn ? '' : `href="product-detail.html?id=${m.id}"`;
  const tag     = onClickFn ? 'div' : 'a';

  return `<${tag} class="product-card" ${href} ${onclick} style="cursor:pointer;text-decoration:none;color:inherit;">
    <div class="slider-wrap" id="${sid}-wrap" style="background:${s.color};">
      <div class="slider-track" id="${sid}-track">${slides}</div>
      ${controls}
    </div>
    <div class="product-card-body">
      <div style="display:flex;align-items:center;gap:5px;flex-wrap:wrap;margin-bottom:7px;">
        <span class="badge" style="margin:0;">${escHtml(m.category)}</span>
        ${isNew ? '<span class="new-pill">New</span>' : ''}
      </div>
      <h3>${escHtml(m.name)}</h3>
      <p>${escHtml((m.description||m.uses||'').substring(0,100))}</p>
      <div class="product-tags">
        ${s.tags.map(t => `<span class="product-tag">${escHtml(t)}</span>`).join('')}
      </div>
      <span class="view-link">View Full Details →</span>
    </div>
  </${tag}>`;
}

/* ═══════════════════════════════════════════════════════
   RENDER GRIDS  (called by index.html and products.html)
═══════════════════════════════════════════════════════ */

function renderProductGrid(gridId, filter, onClickFn) {
  const grid = document.getElementById(gridId);
  if (!grid) return;

  const meds = dbGet().filter(m => !filter || filter === 'all' || m.category === filter);

  if (!meds.length) {
    grid.innerHTML = `<div style="text-align:center;padding:52px 20px;grid-column:1/-1;">
      <span style="font-size:2.8rem;display:block;margin-bottom:12px;">🌿</span>
      <h3 style="color:#1a3c2b;margin-bottom:8px;">No products found</h3>
      <p style="color:#999;">Try a different filter or check back soon.</p>
    </div>`;
    return;
  }

  grid.innerHTML = meds.map(m => buildProductCard(m, onClickFn)).join('');
  setTimeout(() => initAllSliders(grid), 60);
}

/* ═══════════════════════════════════════════════════════
   SEARCH  (shared across pages)
═══════════════════════════════════════════════════════ */

function handleSearch(query, resultsId, linkFn) {
  const container = document.getElementById(resultsId);
  if (!container) return;

  if (!query.trim()) { container.classList.remove('active'); return; }

  const matches = dbGet().filter(m =>
    m.name.toLowerCase().includes(query.toLowerCase()) ||
    (m.category || '').toLowerCase().includes(query.toLowerCase()) ||
    (m.description || m.uses || '').toLowerCase().includes(query.toLowerCase())
  );

  if (!matches.length) { container.classList.remove('active'); return; }

  container.innerHTML = matches.map(m => {
    const s    = getCatStyle(m);
    const href = linkFn ? linkFn(m) : `product-detail.html?id=${m.id}`;
    return `<a class="search-result-item" href="${href}">
      <span class="sri-icon">${s.icon}</span>
      <span class="sri-text">
        <strong>${escHtml(m.name)}</strong>
        <span>${escHtml(m.category)}</span>
      </span>
    </a>`;
  }).join('');

  container.classList.add('active');
}

/* ═══════════════════════════════════════════════════════
   FOOTER PRODUCT LIST
═══════════════════════════════════════════════════════ */

function renderFooterList(listId, linkFn) {
  const el = document.getElementById(listId);
  if (!el) return;
  const SLUGS = { m1:'krimin.html', m2:'kridin.html', m3:'krilive.html', m4:'kridex.html', m5:'krizyme.html', m6:'kritol.html' };
  el.innerHTML = dbGet().slice(0, 6).map(m => {
    const href = linkFn ? linkFn(m) : (SLUGS[m.id] || `product-detail.html?id=${m.id}`);
    return `<li><a href="${href}">${escHtml(m.name)}</a></li>`;
  }).join('');
}

/* ═══════════════════════════════════════════════════════
   NAV — hamburger toggle (shared)
═══════════════════════════════════════════════════════ */

function initNavHamburger() {
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.querySelector('.nav-links');
  if (!hamburger || !navLinks) return;

  hamburger.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    hamburger.classList.toggle('open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  });

  document.addEventListener('click', e => {
    if (!e.target.closest('header') && !e.target.closest('.mobile-search-bar')) {
      navLinks.classList.remove('open');
      hamburger.classList.remove('open');
      document.body.style.overflow = '';
    }
  });
}

/* ═══════════════════════════════════════════════════════
   AUTO-INIT  — runs on every page that includes this file
═══════════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {
  dbSeed();          // Always ensure default medicines exist
  initNavHamburger();
});
