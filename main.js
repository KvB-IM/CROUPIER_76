const PHOTOS = [
  ['10','water','Underway offshore'],
  ['26','water','Starboard profile at speed'],
  ['33','water','Running the shoreline'],
  ['15','water','Bow-on, cockpit crewed'],
  ['13','water','Port quarter profile'],

  ['24','cockpit','Teak cockpit and fighting chair'],
  ['29','cockpit','Mezzanine and cockpit from bridge'],
  ['28','cockpit','Cockpit looking aft'],
  ['12','cockpit','Mezzanine seating and tackle drawers'],
  ['22','cockpit','Foredeck and pulpit'],
  ['01','cockpit','Bow rail and anchor detail'],
  ['02','cockpit','Bridge and outrigger detail'],
  ['06','cockpit','Aft deck and covering boards'],
  ['09','cockpit','Transom and boarding gate'],
  ['31','cockpit','Side deck forward'],
  ['32','cockpit','Foredeck from the bridge'],

  ['19','bridge','Enclosed flybridge helm'],
  ['34','bridge','Helm electronics package'],
  ['35','bridge','Bridge ladder and companion seating'],
  ['14','bridge','Starboard side deck'],
  ['17','bridge','Walkaround side deck'],

  ['07','salon','Salon looking forward'],
  ['08','salon','Salon settee and joinery'],
  ['04','salon','Salon dinette and entertainment'],
  ['27','salon','Aft galley with bar seating'],
  ['20','salon','Galley island and range'],
  ['23','salon','Galley counter and sink'],
  ['30','salon','Varnished cabinetry detail'],
  ['36','salon','Table joinery detail'],
  ['03','salon','Handrail and woodwork detail'],
  ['18','salon','Drawer storage and joinery'],

  ['21','cabins','Master stateroom'],
  ['11','cabins','Guest stateroom'],
  ['25','cabins','Second guest stateroom'],
  ['05','cabins','Crew berths'],
  ['16','cabins','En-suite head']
];

const grid = document.getElementById('grid');
let visible = [];

function render(cat){
  grid.innerHTML = '';
  visible = PHOTOS.filter(p => cat === 'all' || p[1] === cat);
  visible.forEach((p, i) => {
    const b = document.createElement('button');
    b.className = 'tile';
    b.type = 'button';
    b.dataset.i = i;
    b.setAttribute('aria-label', 'Enlarge photo: ' + p[2]);
    b.innerHTML = `<img src="img/photo-${p[0]}-sm.webp" alt="${p[2]} aboard CROUPIER" loading="lazy">
      <figcaption>${p[2]}</figcaption>`;
    b.addEventListener('click', () => open(i));
    grid.appendChild(b);
  });
}

document.querySelectorAll('.chip').forEach(c => {
  c.addEventListener('click', () => {
    document.querySelectorAll('.chip').forEach(x => x.classList.remove('is-on'));
    c.classList.add('is-on');
    render(c.dataset.cat);
  });
});

/* lightbox */
const lb = document.getElementById('lb'),
      lbImg = document.getElementById('lbImg'),
      lbCap = document.getElementById('lbCap');
let idx = 0;

function open(i){
  idx = i; paint();
  lb.hidden = false;
  document.body.style.overflow = 'hidden';
  document.getElementById('lbX').focus();
}
function paint(){
  const p = visible[idx];
  lbImg.src = `img/photo-${p[0]}.webp`;
  lbImg.alt = p[2] + ' aboard CROUPIER';
  lbCap.textContent = `${p[2]}  ·  ${idx + 1} / ${visible.length}`;
}
function close(){ lb.hidden = true; document.body.style.overflow = ''; }
function step(d){ idx = (idx + d + visible.length) % visible.length; paint(); }

document.getElementById('lbX').addEventListener('click', close);
document.getElementById('lbP').addEventListener('click', () => step(-1));
document.getElementById('lbN').addEventListener('click', () => step(1));
lb.addEventListener('click', e => { if (e.target === lb || e.target.classList.contains('lb__fig')) close(); });
document.addEventListener('keydown', e => {
  if (lb.hidden) return;
  if (e.key === 'Escape') close();
  if (e.key === 'ArrowLeft') step(-1);
  if (e.key === 'ArrowRight') step(1);
});

/* nav state */
const nav = document.getElementById('nav');
const onScroll = () => nav.classList.toggle('is-stuck', window.scrollY > 60);
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

/* reveal on scroll */
const io = new IntersectionObserver((es) => {
  es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
}, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

render('all');
document.querySelectorAll('.reveal').forEach((el, i) => {
  el.style.transitionDelay = (i % 4) * 70 + 'ms';
  io.observe(el);
});
