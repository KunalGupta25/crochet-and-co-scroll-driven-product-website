const products = {
  'ribbon-bouquet': {photo:'assets/studio/ribbon-bouquet.webp', name:'The Garden Bouquet', category:'Flower bouquets', description:'A golden sunflower sits beside a cream lily, pink tulips, lavender sprigs and little white daisies. A dusty-pink ribbon ties the kraft-paper wrap.'},
  'tulip-trio': {photo:'assets/studio/tulip-trio.webp', name:'Tulip Trio', category:'Flower bouquets', description:'Three crochet tulips in cream, blush and rose rise above green leaves. Tissue, kraft paper and a satin bow finish the bunch.'},
  'keychain-collection': {photo:'assets/studio/keychain-collection.webp', name:'Pocket Charms', category:'Keychains', description:'A sunflower, a bunny with a bow, a bright strawberry and a pink flower. Each crochet charm hangs from a gold-toned clip.'},
  'bunny-charm': {photo:'assets/studio/bunny-charm.webp', name:'Bunny Charm', category:'Bag charms', description:'Cream yarn, pink ears and a tiny pink nose, finished with a matching bow. A gold-toned clasp clips this bunny onto a bag.'},
  meadow: {name:'The Meadow Bouquet', category:'Flower bouquets', description:'Golden sunflowers, cinnamon roses and ivory daisies gather in a kraft-paper wrap. Look closely at the spirals in the roses and the tiny bells between the leaves.', position:'81% 50%'},
  daisy: {name:'Daisy Keychain', category:'Keychains', description:'A soft ring of ivory petals frames a golden yarn centre. The warm brass-coloured clasp lets this little daisy travel on a bag or a set of keys.'},
  posy: {name:'The Garden Posy', category:'Flower bouquets', description:'A blush rose, a rust-coloured tulip and little ivory daisies sit among sage leaves. The small kraft-paper wrap brings the stems together into a hand-held posy.'},
  bunny: {photo:'assets/studio/clover-bunny.webp', name:'Clover Bunny', category:'Amigurumi', description:'Long floppy ears, a round little nose and softly stitched paws give this cream crochet bunny its character. A small companion for a favourite shelf.'}
};
const viewer = document.querySelector('#viewer');
const body = document.querySelector('#dialog-body');
const count = document.querySelector('#saved-count');
const notice = document.querySelector('#notice');
let saved = new Set();
try {
  const ids = JSON.parse(localStorage.getItem('crochet-co-saved') || '[]');
  if (Array.isArray(ids)) saved = new Set(ids.filter(id => Object.hasOwn(products, id)));
} catch {}
let opener;
function show() {
  if (!viewer.open) {
    opener = document.activeElement;
    viewer.showModal();
  }
  viewer.scrollTop = 0;
  viewer.querySelector('.close').focus();
}
function showPiece(id) {
  const p = products[id];
  body.innerHTML = `<article class="detail"><img src="${p.photo || `assets/${id}.webp`}" alt="${p.name}" style="object-position:${p.position || 'center'}"><div class="detail-copy"><small>${p.category}</small><h2 id="dialog-title">${p.name}</h2><p>${p.description}</p><button class="primary" data-save="${id}" aria-pressed="${saved.has(id)}">${saved.has(id) ? 'Remove from saved' : 'Save piece'}</button></div></article>`;
  show();
}
function showSaved() {
  const rows = Array.from(saved, id => {
    const p = products[id];
    return `<div class="saved-item"><img alt="" src="${p.photo || `assets/${id}.webp`}"><button class="item-title" data-piece="${id}"><small>${p.category}</small>${p.name}</button><button class="remove" data-remove="${id}" aria-label="Remove ${p.name}">Remove</button></div>`;
  }).join('');
  body.innerHTML = `<section class="saved-panel"><h2 id="dialog-title">Saved pieces</h2>${rows || '<p>Your lookbook is empty. Open a piece in the collection and select “Save piece” to keep it here.</p><button class="primary" id="browse">Explore collections</button>'}</section>`;
  show();
}
function sync() {
  count.hidden = saved.size === 0;
  count.textContent = saved.size ? String(saved.size) : '';
  try { localStorage.setItem('crochet-co-saved', JSON.stringify([...saved])); } catch {}
}
viewer.setAttribute('aria-labelledby','dialog-title');
document.addEventListener('click', event => {
  const target = event.target.closest('button');
  if (!target) return;
  const {piece,save,remove} = target.dataset;
  if (piece) return showPiece(piece);
  if (save) {
    if (saved.has(save)) saved.delete(save); else saved.add(save);
    sync();
    target.setAttribute('aria-pressed', String(saved.has(save)));
    target.textContent = saved.has(save) ? 'Remove from saved' : 'Save piece';
    notice.textContent = products[save].name + (saved.has(save) ? ' saved.' : ' removed.');
  } else if (remove) {
    saved.delete(remove); sync(); showSaved();
  } else if (target.id === 'saved-open') showSaved();
  else if (target.matches('.close')) viewer.close();
  else if (target.id === 'browse') { viewer.close(); location.hash = 'collections'; }
});
viewer.addEventListener('close', () => opener?.focus({preventScroll:true}));
viewer.addEventListener('click', e => {
  if (e.target !== viewer) return;
  const r = viewer.getBoundingClientRect();
  if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) viewer.close();
});
sync();
const opening = document.querySelector('.opening');
const stage = document.querySelector('.opening-stage');
const hero = document.querySelector('.hero');
const landing = document.querySelector('.landing-copy');
const book = document.querySelector('.lookbook');
const galleryStage = document.querySelector('.look-stage');
const slides = [...document.querySelectorAll('.look-slide')];
const tabs = [...document.querySelectorAll('.look-tabs a')];
const craft = document.querySelector('.craft');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const finePointer = matchMedia('(hover:hover) and (pointer:fine)');
const clamp = n => Math.max(0, Math.min(1,n));
const smooth = n => n*n*(3-2*n);
let introEffects = [];
let active = -1;
let queued = false;
function setScene(index) {
  if (index === active) return;
  active = index;
  slides.forEach((slide,i) => {
    slide.inert = i !== index;
    tabs[i].setAttribute('aria-current',String(i === index));
  });
}
function paint() {
  queued = false;
  const rect = opening.getBoundingClientRect();
  if (rect.top < -35 && introEffects.length) stopIntro();
  const p = smooth(clamp(-rect.top / Math.max(1,rect.height - stage.clientHeight)));
  opening.style.setProperty('--p',p);
  opening.style.setProperty('--fade',1 - clamp(p * 2.8));
  opening.style.setProperty('--reveal',smooth(clamp((p - .26) / .62)));
  opening.style.setProperty('--trace',1 - clamp((p - .30) / .70));
  hero.inert = p > .43;
  landing.inert = p < .75;
  const bookRect = book.getBoundingClientRect();
  const spread = clamp(-bookRect.top / Math.max(1,bookRect.height-galleryStage.clientHeight)) * (slides.length-1);
  const base = Math.floor(spread);
  const progress = base + smooth(clamp((spread-base-.19)/.62));
  book.style.setProperty('--travel',(-progress*100)+'%');
  setScene(Math.round(progress));
  const frame = craft.getBoundingClientRect();
  if(frame.top < innerHeight && frame.bottom > 0) craft.style.setProperty('--zoom',1+clamp((innerHeight-frame.top)/(innerHeight+frame.height))*.43);
}
function queuePaint() {
  if(queued) return;
  queued = true;
  requestAnimationFrame(paint);
}
function goToSlide(index, instant = false) {
  const box = book.getBoundingClientRect();
  let scroller = book.parentElement;
  while(scroller && scroller !== document.scrollingElement) {
    if (/(auto|scroll|overlay)/.test(getComputedStyle(scroller).overflowY) && scroller.scrollHeight > scroller.clientHeight) break;
    scroller = scroller.parentElement;
  }
  const nested = scroller && scroller !== document.scrollingElement;
  const offset = nested ? scroller.scrollTop - scroller.getBoundingClientRect().top - scroller.clientTop : window.scrollY;
  const top = offset + box.top + index/(slides.length-1)*(box.height-galleryStage.clientHeight);
  (nested ? scroller : window).scrollTo({top,behavior: instant || reduced.matches ? 'instant' : 'smooth'});
}
tabs.forEach((link,i) => link.addEventListener('click',e => {
  if(e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
  e.preventDefault();
  goToSlide(i);
}));
function alignFragment() {
  const index = slides.findIndex(slide => '#'+slide.id === location.hash);
  if(index >= 0) goToSlide(index,true);
}
addEventListener('hashchange',alignFragment);
document.addEventListener('scroll',queuePaint,{capture:true,passive:true});
window.addEventListener('scroll',queuePaint,{passive:true});
window.addEventListener('pageshow',queuePaint);
addEventListener('resize',queuePaint);
document.documentElement.classList.add('motion');
paint();
alignFragment();
const portrait = stage.querySelector('.bouquet-portrait');
portrait.addEventListener('pointermove', event => {
  if (reduced.matches || !finePointer.matches || event.pointerType === 'touch') return;
  const box = portrait.getBoundingClientRect();
  const x = clamp((event.clientX - box.left) / box.width) * 2 - 1;
  const y = clamp((event.clientY - box.top) / box.height) * 2 - 1;
  portrait.style.setProperty('--tilt-x', (-y * 3.5) + 'deg');
  portrait.style.setProperty('--tilt-y', (x * 6) + 'deg');
  portrait.style.setProperty('--drift-x', (x * 8) + 'px');
  portrait.style.setProperty('--drift-y', (y * 4) + 'px');
});
function centreBouquet() {
  for (const name of ['--tilt-x','--tilt-y','--drift-x','--drift-y']) portrait.style.removeProperty(name);
}
portrait.addEventListener('pointerleave', centreBouquet);
portrait.addEventListener('pointercancel', centreBouquet);
reduced.addEventListener('change', centreBouquet);
for(const frame of document.querySelectorAll('.look-image')) {
  frame.addEventListener('pointermove',e => {
    if(reduced.matches || !finePointer.matches) return;
    const box = frame.getBoundingClientRect();
    frame.style.setProperty('--rx',(5*(.5-(e.clientY-box.top)/box.height))+'deg');
    frame.style.setProperty('--ry',(6*((e.clientX-box.left)/box.width-.5))+'deg');
  });
  frame.addEventListener('pointerleave',() => {
    frame.style.removeProperty('--rx');frame.style.removeProperty('--ry');
  });
}

// Start the opening on the first visible painted frame with its image ready.
const photo = portrait.querySelector('.hero-photo');
const introLines = hero.querySelectorAll('.mask-line > *');
let imageReady = false;
let introSeen = false;
let launchFrame = 0;

function stopIntro() {
  for (const effect of introEffects) effect.cancel();
  introEffects = [];
}
function startIntro() {
  stopIntro();
  introSeen = true;
  const timing = {duration: 3900, easing:'cubic-bezier(.2,.65,.25,1)', fill:'backwards'};
  introEffects.push(photo.animate([
    {scale:'1.17',translate:'-1% 1.5%'},
    {scale:'1',translate:'0% 0%'}
  ], timing));
  introLines.forEach((line,i) => {
    introEffects.push(line.animate([
      {transform:'translateY(110%) rotate(3deg)'},
      {transform:'translateY(0) rotate(0deg)'}
    ],{...timing, duration:1150, delay:140 + i*240}));
  });
  const camera = introEffects[0];
  camera.onfinish = () => { if(introEffects[0] === camera) stopIntro(); };
}
function maybeStartIntro() {
  if (!imageReady || introSeen || document.hidden || reduced.matches || scrollY > 8 || launchFrame) return;
  // Waiting for a frame also handles tabs opened behind another window.
  launchFrame = requestAnimationFrame(() => {
    launchFrame = 0;
    if (!document.hidden && !introSeen && !reduced.matches && scrollY <= 8) startIntro();
  });
}
if (typeof photo.animate === 'function') {
  document.addEventListener('visibilitychange', () => {
    for (const effect of introEffects) {
      if (document.hidden) effect.pause(); else effect.play();
    }
    maybeStartIntro();
  });
  addEventListener('scroll',() => {
    if (scrollY > 35 && introEffects.length) stopIntro();
    else maybeStartIntro();
  },{passive:true});
  reduced.addEventListener('change', () => {
    if(reduced.matches) stopIntro(); else maybeStartIntro();
  });
  photo.decode().catch(() => {}).then(() => { imageReady = true; maybeStartIntro(); });
}
