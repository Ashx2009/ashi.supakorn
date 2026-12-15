
/* ---------- Spotify Player ---------- */

const SPOTIFY_TRACKS = [
  '6ZU1dpg0dPWQPcHDpPiGBi', // 1 The Snow Is Falling
  '4iQCTZmnfJmFIs4BNhZ9xB', // 2 A Moment
  '0V2KJo0WibMprCsD0AnbhR', // 3 Time
  '32xI8WVaFf8Cug35dbpnrr', // 4 Seasons Change
  '1oqYzqko9UiEFf590LbMRa', // 5 You're My Whole World
  '3Fx9MQpwZ1mhCu20EOvQYU', // 6 May
  '0SmPATtB1jeYoU8mt2wghu', // 7 Day Dream
  '7c7gnMq1X5vUBuw56B6vpB'  // 8 October
];

/* ปิด Player ทุกเพลง */
function closeAll() {
  document.querySelectorAll('.song').forEach(function(song) {
    song.classList.remove('is-open');

    const box = song.querySelector('.player');

    if (box) {
      box.innerHTML = '';
      box.hidden = true;
    }

    const button = song.querySelector('.play');

    if (button) {
      button.setAttribute('aria-expanded', 'false');
    }
  });
}

/* กดปุ่ม Play */
document.querySelectorAll('.song .play').forEach(function(btn) {

  btn.addEventListener('click', function() {

    const song = btn.closest('.song');
    const box = song.querySelector('.player');

    const wasOpen = !box.hidden;

    closeAll();

    /* กดซ้ำเพื่อปิด */
    if (wasOpen) return;

    const track = Number(song.dataset.track || 1);
    const trackId = SPOTIFY_TRACKS[track - 1];

    if (!trackId) {
      box.textContent = 'ไม่พบข้อมูลเพลง';
      box.hidden = false;
      return;
    }

    /* สร้าง Spotify Player */
    const iframe = document.createElement('iframe');

    iframe.src =
      'https://open.spotify.com/embed/track/' +
      encodeURIComponent(trackId) +
      '?utm_source=generator&theme=0';

    iframe.title = 'Spotify Player';

    iframe.width = '100%';
    iframe.height = '152';

    iframe.setAttribute('frameborder', '0');

    iframe.allow =
      'autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture';

    iframe.loading = 'lazy';

    box.appendChild(iframe);

    box.hidden = false;

    song.classList.add('is-open');

    btn.setAttribute('aria-expanded', 'true');

  });

});


/* ---------- เมนูบาร์ ---------- */

const topbar = document.querySelector('.topbar');
const menuBtn = document.querySelector('.menu-btn');

if (topbar && menuBtn) {

  menuBtn.addEventListener('click', function() {

    const open = topbar.classList.toggle('open');

    menuBtn.setAttribute('aria-expanded', String(open));

    menuBtn.setAttribute(
      'aria-label',
      open ? 'ปิดเมนู' : 'เปิดเมนู'
    );

  });

  document.querySelectorAll('.menu a').forEach(function(a) {

    a.addEventListener('click', function() {

      topbar.classList.remove('open');

      menuBtn.setAttribute('aria-expanded', 'false');

      menuBtn.setAttribute('aria-label', 'เปิดเมนู');

    });

  });

}


/* ---------- ไฮไลต์เมนูตามส่วนที่กำลังดู ---------- */

const links = document.querySelectorAll('.menu a');

if ('IntersectionObserver' in window) {

  const observer = new IntersectionObserver(function(entries) {

    entries.forEach(function(entry) {

      if (!entry.isIntersecting) return;

      links.forEach(function(a) {

        if (a.getAttribute('href') === '#' + entry.target.id) {
          a.setAttribute('aria-current', 'true');
        } else {
          a.removeAttribute('aria-current');
        }

      });

    });

  }, { rootMargin: '-40% 0px -55% 0px' });

  ['home', 'profile', 'biography', 'contact', 'gallery'].forEach(function(id) {

    const el = document.getElementById(id);

    if (el) observer.observe(el);

  });

}
