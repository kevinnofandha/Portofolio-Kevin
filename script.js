<!doctype html>
<html lang="id">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
    <meta
      name="description"
      content="Portofolio Muhammad Kevin Nofandha, siswa RPL dan junior web developer dari Bandung."
    />
    <meta name="theme-color" content="#050510" />
    <title>Kevin Nofandha | Portofolio</title>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Sora:wght@500;700;800&family=Figtree:wght@400;600&display=swap"
      rel="stylesheet"
    />
    <link rel="stylesheet" href="style.css" />
  </head>
  <body>
    <canvas id="gl" aria-hidden="true"></canvas>
    <nav aria-label="Navigasi">
      <a href="#home" class="on">Beranda</a><a href="#alat">Skill</a><a href="#proyek">Proyek</a
      ><a href="#sertifikat">Sertifikat</a><a href="#kontak">Kontak</a>
    </nav>
    <div class="wrap">
      <header class="hero" id="home">
        <p class="hi">Halo, saya</p>
        <h1>Muhammad Kevin Nofandha</h1>
        <p class="role">Junior web developer dan siswa RPL</p>
        <p>
          Siswa XI RPL 3 dari Bandung. Saya belajar membuat website yang cepat, responsif, dan
          nyaman dipakai.
        </p>
        <div class="btns">
          <a class="btn" href="#proyek">Lihat proyek</a
          ><a class="btn alt" href="#kontak">Hubungi saya</a>
        </div>
        <div class="stats">
          <div><b id="sProj">0</b><span>Proyek</span></div>
          <div><b id="sTool">0</b><span>Skill &amp; teknologi</span></div>
          <div><b id="sCert">0</b><span>Sertifikat</span></div>
        </div>
      </header>

      <section id="alat">
        <h2>Skill &amp; teknologi</h2>
        <p class="sub">Yang sedang dipelajari dan dipakai di proyek.</p>
        <div class="chips" id="tools"></div>
      </section>
      <section id="proyek">
        <h2>Proyek</h2>
        <p class="sub">Progres tiap proyek diperbarui di <code>script.js</code>.</p>
        <div class="grid" id="projects"></div>
      </section>
      <section id="sertifikat">
        <h2>Sertifikat</h2>
        <p class="sub">Klik sertifikat untuk memperbesar.</p>
        <div class="grid" id="certs"></div>
      </section>

      <div class="contact" id="kontak">
        <h2>Yuk, bikin sesuatu bareng.</h2>
        <p>Terbuka untuk belajar bareng, kolaborasi, dan proyek website sederhana.</p>
        <div class="btns">
          <a class="btn" href="mailto:emailkamu@example.com">Kirim email</a>
          <a
            class="btn alt"
            href="https://github.com/kevinnofandha"
            target="_blank"
            rel="noreferrer"
            >GitHub</a
          >
          <a
            class="btn alt"
            href="https://www.instagram.com/kevvyn.wzll/"
            target="_blank"
            rel="noreferrer"
            >Instagram</a
          >
        </div>
      </div>
      <footer>
        <span>&copy; <span id="year"></span> Muhammad Kevin Nofandha</span
        ><a href="#home">Ke atas</a>
      </footer>
    </div>
    <div class="lightbox" id="lightbox" hidden>
      <button aria-label="Tutup">&times;</button><img alt="" />
    </div>

    <script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>
    <script src="script.js"></script>
  </body>
</html>
