/* ---------- ตั้งค่า ----------
   ไฟล์เสียงของแต่ละเพลง เรียงตามลำดับเพลง 1-8 (path เริ่มจากโฟลเดอร์ที่มี index.html)
   วางไฟล์ไว้ในโฟลเดอร์ song/ แล้วแก้ชื่อไฟล์ให้ตรงกับของจริง */
const AUDIO_FILES = [
  'song/thesnowisfalling.wav',   /* 1 The Snow Is Falling */
  'song/amoment.wav',            /* 2 A Moment */
  'song/time.wav',               /* 3 Time */
  'song/seasonchange.wav',       /* 4 Seasons Change */
  'song/youremywholeworld.wav',  /* 5 You’re My Whole World */
  'song/justadream.wav',         /* 6 May */
  'song/daydream.wav',           /* 7 Day Dream */
  'song/october.wav'             /* 8 October */
];

/* สำรอง: ถ้าเพลงไหนไม่มีไฟล์เสียง (ใส่ '' ไว้) จะเปิด playlist YouTube แทน */
const PLAYLIST_ID = 'OLAK5uy_nmIPJ46zJYVNSYK1-nJu_dhlCeISfBEjw';

/* ฟังตัวอย่าง: สร้างเครื่องเล่นตอนกดปุ่มเท่านั้น เล่นได้ทีละเพลง กดซ้ำเพื่อปิด */
function closeAll() {
  document.querySelectorAll('.song').forEach(function (song) {
    song.classList.remove('is-open');
    const box = song.querySelector('.player');
    const audio = box.querySelector('audio');
    if (audio) audio.pause();
    box.hidden = true;
    box.textContent = '';           /* ลบเครื่องเล่น = หยุดเสียง */
    song.querySelector('.play').setAttribute('aria-expanded', 'false');
  });
}

document.querySelectorAll('.play').forEach(function (btn) {
  btn.addEventListener('click', function () {
    const song = btn.closest('.song');
    const box = song.querySelector('.player');
    const wasOpen = !box.hidden;
    closeAll();
    if (wasOpen) return;

    /* data-track เริ่มนับที่ 1 */
    const track = Math.max(1, Number(song.dataset.track || 1));
    const file = AUDIO_FILES[track - 1];

    if (file) {
      /* เล่นไฟล์เสียงจากโฟลเดอร์ song/ */
      const a = document.createElement('audio');
      a.controls = true;
      a.autoplay = true;
      a.preload = 'none';
      a.src = file;
      a.addEventListener('error', function () {
        box.textContent = '';
        const p = document.createElement('p');
        p.textContent = 'หาไฟล์เสียงไม่เจอ: ' + file + ' — เช็กว่าไฟล์อยู่ในโฟลเดอร์ song และชื่อตรงกับใน script.js';
        box.appendChild(p);
      });
      box.appendChild(a);
    } else {
      /* สำรอง: YouTube playlist (ต้องเปิดผ่านเซิร์ฟเวอร์ ไม่ใช่ file://) */
      if (location.protocol === 'file:') {
        const p = document.createElement('p');
        p.textContent = 'เพลงนี้ยังไม่มีไฟล์เสียง ใส่ชื่อไฟล์ใน AUDIO_FILES ของ script.js ก่อนนะ';
        box.appendChild(p);
      } else {
        const f = document.createElement('iframe');
        f.src = 'https://www.youtube.com/embed/videoseries?list=' + encodeURIComponent(PLAYLIST_ID) +
                '&index=' + (track - 1) + '&autoplay=1&rel=0';
        f.title = 'ตัวอย่างเพลง ' + song.querySelector('h3').textContent;
        f.allow = 'autoplay; encrypted-media; picture-in-picture; web-share';
        f.referrerPolicy = 'strict-origin-when-cross-origin';
        f.allowFullscreen = true;
        box.appendChild(f);
      }
    }

    box.hidden = false;
    song.classList.add('is-open');
    btn.setAttribute('aria-expanded', 'true');
  });
});

/* ---------- เมนูบาร์ ---------- */
const topbar = document.querySelector('.topbar');
const menuBtn = document.querySelector('.menu-btn');

/* มือถือ: กดปุ่มสามขีดเพื่อเปิด/ปิดเมนู กดเลือกเมนูแล้วปิดเอง */
menuBtn.addEventListener('click', function () {
  const open = topbar.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', String(open));
  menuBtn.setAttribute('aria-label', open ? 'ปิดเมนู' : 'เปิดเมนู');
});
document.querySelectorAll('.menu a').forEach(function (a) {
  a.addEventListener('click', function () {
    topbar.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
    menuBtn.setAttribute('aria-label', 'เปิดเมนู');
  });
});

/* ไฮไลต์เมนูตามส่วนที่กำลังดูอยู่ */
const links = document.querySelectorAll('.menu a');
const observer = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (!entry.isIntersecting) return;
    links.forEach(function (a) {
      if (a.getAttribute('href') === '#' + entry.target.id) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
  });
}, { rootMargin: '-40% 0px -55% 0px' });
['home', 'profile', 'biography', 'contact', 'gallery'].forEach(function (id) {
  const el = document.getElementById(id);
  if (el) observer.observe(el);
});
