/* ===== DATA: edit bagian ini saja ===== */
const tools = ['HTML','CSS','JavaScript','PHP','Java','SQL (Oracle APEX)','Godot','Git & GitHub','VS Code'];
// progress 0-100. link: URL repo/demo, boleh kosong.
const projects = [
  { title:'Operation Ancient Seal', tags:'Game Godot', progress:40, link:'' },
  { title:'Oracle Baseball League', tags:'Basis data, JOIN di Oracle APEX', progress:100, link:'' },
  { title:'Latihan Web PHP', tags:'Array asosiatif dan CSS media query', progress:70, link:'' }
];
// Tambah sertifikat: taruh gambar di folder "sertifikat/", lalu isi baris seperti contoh.
const certificates = [
  { title:'Database Foundations (English)', issuer:'Oracle Academy, SMKN 4 Bandung, 30 Nov 2026', file:'sertifikat/oracle-database-foundations.jpg' },
  // { title:'Nama Sertifikat', issuer:'Penerbit, 2026', file:'sertifikat/nama-file.jpg' },
];
const MIN_CERT_SLOTS = 3;

/* ===== Render ===== */
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const mk = (t, cls, html) => { const n = document.createElement(t); if (cls) n.className = cls; if (html) n.innerHTML = html; return n; };

tools.forEach((t) => $('tools').append(mk('span', '', esc(t))));
$('sProj').textContent = projects.length; $('sTool').textContent = tools.length; $('sCert').textContent = certificates.length;

const bars = [];
projects.forEach((p) => {
  const done = p.progress >= 100;
  const c = mk('article', 'card',
    `<span class="badge ${done ? 'done' : ''}">${done ? 'Selesai' : 'Dalam proses'}</span>
     <h3>${esc(p.title)}</h3><p class="tag">${esc(p.tags)}</p>
     <div class="pct"><span>Progres</span><span>${p.progress}%</span></div>
     <div class="bar" role="progressbar" aria-valuenow="${p.progress}" aria-valuemin="0" aria-valuemax="100"><span></span></div>` +
    (p.link ? `<a href="${esc(p.link)}" target="_blank" rel="noreferrer"><b>Lihat proyek</b></a>` : ''));
  bars.push([c.querySelector('.bar span'), p.progress, c]);
  $('projects').append(c);
});

const lb = $('lightbox');
certificates.forEach((c) => {
  const b = mk('button', 'cert filled', `<img src="${esc(c.file)}" alt="${esc(c.title)}"><span class="cap">${esc(c.title)}<br>${esc(c.issuer || '')}</span>`);
  b.addEventListener('click', () => { lb.querySelector('img').src = c.file; lb.hidden = false; });
  $('certs').append(b);
});
for (let i = certificates.length; i < MIN_CERT_SLOTS; i++) {
  $('certs').append(mk('div', 'cert', '<strong>Coming soon</strong><span>Sertifikat akan ditambahkan di sini</span>'));
}
lb.addEventListener('click', () => (lb.hidden = true));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') lb.hidden = true; });

const fill = (b) => (b[0].style.width = b[1] + '%');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) { fill(bars.find((b) => b[2] === e.target)); io.unobserve(e.target); }
  }), { threshold: 0.4 });
  bars.forEach((b) => io.observe(b[2]));
} else bars.forEach(fill);

const links = [...document.querySelectorAll('nav a')];
const spy = new IntersectionObserver((es) => es.forEach((e) => {
  if (e.isIntersecting) links.forEach((a) => a.classList.toggle('on', a.hash === '#' + e.target.id));
}), { rootMargin: '-45% 0px -50% 0px' });
['home', 'alat', 'proyek', 'sertifikat', 'kontak'].forEach((id) => spy.observe($(id)));
$('year').textContent = new Date().getFullYear();

/* ===== Latar 3D: bentuk wireframe + partikel, mengikuti kursor ===== */
(function () {
  if (!window.THREE) return;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const cv = $('gl');
  const r = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true });
  r.setPixelRatio(Math.min(devicePixelRatio, 2));
  const scene = new THREE.Scene();
  const cam = new THREE.PerspectiveCamera(55, 1, 0.1, 100);
  cam.position.z = 7;
  /* Tumpukan lapisan aplikasi (UI, logika, data) + tag bahasa/tools yang mengorbit */
  const knot = new THREE.Group();
  [0x5ef2ff, 0x8a5cff, 0x5ef2ff].forEach((c, i) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.28, 3.2, 4, 1, 4),
      new THREE.MeshBasicMaterial({ color: c, wireframe: true, transparent: true, opacity: 0.5 }));
    m.position.y = (i - 1) * 0.95;
    knot.add(m);
  });
  ['</>', '{ }', 'JS', 'SQL', 'PHP', 'Git', 'Java', '( )'].forEach((txt, i, arr) => {
    const tc = document.createElement('canvas'); tc.width = 256; tc.height = 128;
    const x = tc.getContext('2d');
    x.fillStyle = 'rgba(138,92,255,.28)'; x.fillRect(8, 8, 240, 112);
    x.strokeStyle = '#5ef2ff'; x.lineWidth = 4; x.strokeRect(8, 8, 240, 112);
    x.fillStyle = '#eceefb'; x.font = '700 56px Sora, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(txt, 128, 66);
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(tc), transparent: true }));
    const a = (i / arr.length) * Math.PI * 2;
    s.scale.set(1.1, 0.55, 1);
    s.position.set(Math.cos(a) * 2.6, Math.sin(i * 1.7) * 1.4, Math.sin(a) * 2.6);
    knot.add(s);
  });
  knot.rotation.x = 0.35;
  scene.add(knot);
  const n = 700, pos = new Float32Array(n * 3);
  for (let i = 0; i < n * 3; i++) pos[i] = (Math.random() - 0.5) * 22;
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const pts = new THREE.Points(g, new THREE.PointsMaterial({ color: 0x5ef2ff, size: 0.04, transparent: true, opacity: 0.8 }));
  scene.add(pts);
  let mx = 0, my = 0;
  addEventListener('pointermove', (e) => { mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5; });
  function size() {
    r.setSize(innerWidth, innerHeight, false);
    cam.aspect = innerWidth / innerHeight; cam.updateProjectionMatrix();
    knot.position.x = innerWidth > 860 ? 3.2 : 0;
  }
  addEventListener('resize', size); size();
  (function loop(t) {
    if (!still) { knot.rotation.x = 0.35 + my * 0.4; knot.rotation.y = t * 0.0002 + mx; pts.rotation.y = t * 0.00002 + mx * 0.3; }
    knot.position.y = -scrollY * 0.0012;
    r.render(scene, cam);
    requestAnimationFrame(loop);
  })(0);
})();
