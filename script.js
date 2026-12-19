const skills = [
  "HTML",
  "CSS",
  "JavaScript",
  "PHP",
  "Java",
  "SQL (Oracle APEX)",
  "Godot",
  "Git & GitHub",
  "VS Code",
];

// progress: 0-100
const inProgress = [
  {
    title: "Operation Ancient Seal",
    tags: "Game Godot",
    progress: 40,
    status: "Coming soon",
    link: "",
  },
  {
    title: "Oracle Baseball League",
    tags: "Basis data, JOIN di Oracle APEX",
    progress: 100,
    link: "",
  },
  { title: "Latihan Web PHP", tags: "Array asosiatif dan CSS media query", progress: 70, link: "" },
];

const certificates = [
  {
    title: "Database Foundations (English)",
    issuer: "Oracle Academy, SMKN 4 Bandung, 30 Nov 2026",
    file: "oracle-database-foundations.jpg",
  },
];

const works = [];
const MIN_WORK_SLOTS = 1;

const byId = (id) => document.getElementById(id);

const createEl = (tag, className, html) => {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (html) el.innerHTML = html;
  return el;
};

const escapeHtml = (text) =>
  String(text).replace(
    /[&<>"]/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c],
  );

skills.forEach((skill) => byId("tools").append(createEl("span", "", escapeHtml(skill))));

byId("sWork").textContent = works.length;
byId("sProj").textContent = inProgress.length;
byId("sTool").textContent = skills.length;
byId("sCert").textContent = certificates.length;

const progressBars = [];

inProgress.forEach((project) => {
  const done = project.progress >= 100;
  const card = createEl(
    "article",
    "card",
    `<span class="badge ${done ? "done" : ""}">${project.status || (done ? "Selesai" : "Dalam proses")}</span>
     <h3>${escapeHtml(project.title)}</h3>
     <p class="tag">${escapeHtml(project.tags)}</p>
     <div class="pct"><span>Progres</span><span>${project.progress}%</span></div>
     <div class="bar" role="progressbar" aria-valuenow="${project.progress}" aria-valuemin="0" aria-valuemax="100"><span></span></div>` +
      (project.link
        ? `<a href="${escapeHtml(project.link)}" target="_blank" rel="noreferrer"><b>Lihat proyek</b></a>`
        : ""),
  );
  progressBars.push({ fill: card.querySelector(".bar span"), value: project.progress, card });
  byId("progress").append(card);
});

works.forEach((work) => {
  const card = createEl(
    "article",
    "card",
    `<h3>${escapeHtml(work.title)}</h3>
     <p class="tag">${escapeHtml(work.tags)}</p>` +
      (work.link
        ? `<a href="${escapeHtml(work.link)}" target="_blank" rel="noreferrer"><b>Lihat proyek</b></a>`
        : ""),
  );
  byId("works").append(card);
});

for (let i = works.length; i < MIN_WORK_SLOTS; i++) {
  byId("works").append(
    createEl(
      "div",
      "card empty",
      "<strong>Coming soon</strong><span>Proyek akan ditambahkan di sini</span>",
    ),
  );
}

const lightbox = byId("lightbox");

certificates.forEach((cert) => {
  const button = createEl(
    "button",
    "cert filled",
    `<img src="${escapeHtml(cert.file)}" alt="${escapeHtml(cert.title)}">
     <span class="cap">${escapeHtml(cert.title)}<br>${escapeHtml(cert.issuer || "")}</span>`,
  );
  button.addEventListener("click", () => {
    lightbox.querySelector("img").src = cert.file;
    lightbox.hidden = false;
  });
  byId("certs").append(button);
});

lightbox.addEventListener("click", () => (lightbox.hidden = true));
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") lightbox.hidden = true;
});

const fillBar = (bar) => (bar.fill.style.width = bar.value + "%");

if ("IntersectionObserver" in window) {
  const barObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        fillBar(progressBars.find((bar) => bar.card === entry.target));
        barObserver.unobserve(entry.target);
      });
    },
    { threshold: 0.4 },
  );
  progressBars.forEach((bar) => barObserver.observe(bar.card));
} else {
  progressBars.forEach(fillBar);
}

const navLinks = [...document.querySelectorAll("nav a")];

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) => link.classList.toggle("on", link.hash === "#" + entry.target.id));
    });
  },
  { rootMargin: "-45% 0px -50% 0px" },
);

["home", "alat", "dikerjakan", "proyek", "sertifikat", "kontak"].forEach((id) =>
  sectionObserver.observe(byId(id)),
);

(function initScene() {
  if (!window.THREE) return;

  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const renderer = new THREE.WebGLRenderer({ canvas: byId("gl"), antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 100);
  camera.position.z = 7;

  const stack = new THREE.Group();

  [0x5ef2ff, 0x8a5cff, 0x5ef2ff].forEach((color, i) => {
    const layer = new THREE.Mesh(
      new THREE.BoxGeometry(3.2, 0.28, 3.2, 4, 1, 4),
      new THREE.MeshBasicMaterial({ color, wireframe: true, transparent: true, opacity: 0.5 }),
    );
    layer.position.y = (i - 1) * 0.95;
    stack.add(layer);
  });

  const labels = ["</>", "{ }", "JS", "SQL", "PHP", "Git", "Java", "( )"];

  labels.forEach((text, i) => {
    const tagCanvas = document.createElement("canvas");
    tagCanvas.width = 256;
    tagCanvas.height = 128;

    const ctx = tagCanvas.getContext("2d");
    ctx.fillStyle = "rgba(138, 92, 255, 0.28)";
    ctx.fillRect(8, 8, 240, 112);
    ctx.strokeStyle = "#5ef2ff";
    ctx.lineWidth = 4;
    ctx.strokeRect(8, 8, 240, 112);
    ctx.fillStyle = "#eceefb";
    ctx.font = "700 56px Sora, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(text, 128, 66);

    const tag = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(tagCanvas), transparent: true }),
    );
    const angle = (i / labels.length) * Math.PI * 2;
    tag.scale.set(1.1, 0.55, 1);
    tag.position.set(Math.cos(angle) * 2.6, Math.sin(i * 1.7) * 1.4, Math.sin(angle) * 2.6);
    stack.add(tag);
  });

  stack.rotation.x = 0.35;
  scene.add(stack);

  const dotCount = 700;
  const positions = new Float32Array(dotCount * 3);
  for (let i = 0; i < positions.length; i++) positions[i] = (Math.random() - 0.5) * 22;

  const dotGeometry = new THREE.BufferGeometry();
  dotGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));

  const dots = new THREE.Points(
    dotGeometry,
    new THREE.PointsMaterial({ color: 0x5ef2ff, size: 0.04, transparent: true, opacity: 0.8 }),
  );
  scene.add(dots);

  let mouseX = 0;
  let mouseY = 0;

  addEventListener("pointermove", (e) => {
    mouseX = e.clientX / innerWidth - 0.5;
    mouseY = e.clientY / innerHeight - 0.5;
  });

  function resize() {
    renderer.setSize(innerWidth, innerHeight, false);
    camera.aspect = innerWidth / innerHeight;
    camera.updateProjectionMatrix();
    stack.position.x = innerWidth > 860 ? 3.2 : 0;
  }

  addEventListener("resize", resize);
  resize();

  function animate(time) {
    if (!reduceMotion) {
      stack.rotation.x = 0.35 + mouseY * 0.4;
      stack.rotation.y = time * 0.0002 + mouseX;
      dots.rotation.y = time * 0.00002 + mouseX * 0.3;
    }
    stack.position.y = -scrollY * 0.0012;
    renderer.render(scene, camera);
    requestAnimationFrame(animate);
  }

  animate(0);
})();
