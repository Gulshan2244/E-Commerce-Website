// // ====== Simple Slider Controller ======
// const slider = document.querySelector('.slider');
// const slidesTrack = document.querySelector('.slides');
// const slideEls = document.querySelectorAll('.slide');
// const prevBtn = document.querySelector('.prev');
// const nextBtn = document.querySelector('.next');

// if (slider && slidesTrack && slideEls.length) {
//   let index = 0;
//   const total = slideEls.length;
//   const AUTOPLAY_MS = 5000; // 5s

//   // (Optional) images me space ho to ensure load:
//   // slideEls.forEach(s => s.querySelector('img').setAttribute('loading','lazy'));

//   function goTo(i) {
//     index = (i + total) % total; // wrap-around
//     slidesTrack.style.transform = `translateX(-${index * 100}%)`;
//   }

//   // Buttons
//   if (prevBtn) prevBtn.addEventListener('click', () => { goTo(index - 1); reset(); });
//   if (nextBtn) nextBtn.addEventListener('click', () => { goTo(index + 1); reset(); });

//   // Autoplay
//   let timer = setInterval(() => goTo(index + 1), AUTOPLAY_MS);
//   function reset() {
//     clearInterval(timer);
//     timer = setInterval(() => goTo(index + 1), AUTOPLAY_MS);
//   }

//   // Pause on hover
//   slider.addEventListener('mouseenter', () => clearInterval(timer));
//   slider.addEventListener('mouseleave', reset);

//   // First position
//   goTo(0);
// }

// ========== Mobile Menu Toggle ==========
document.addEventListener('DOMContentLoaded', () => {
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('navLinks');
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });
  }

  renderUserArea(); // navbar user/login state
  initSlider();     // banner slider
});

// ========== Navbar: User/Login state from localStorage ==========
function renderUserArea() {
  const userArea = document.getElementById('userArea');
  if (!userArea) return;

  const logged = JSON.parse(localStorage.getItem('turtle_logged_in') || 'null');

  if (logged && logged.name) {
    userArea.innerHTML = `
      <div class="user-menu">
        <button class="user-btn">Hello, ${escapeHTML(logged.name)} ▾</button>
        <div class="dropdown">
          <a href="#">My Profile</a>
          <a href="#">Orders</a>
          <a href="#">Wishlist</a>
          <a href="#" id="logoutLink">Logout</a>
        </div>
      </div>
    `;
    // Logout handler
    const logout = document.getElementById('logoutLink');
    if (logout) {
      logout.addEventListener('click', (e) => {
        e.preventDefault();
        localStorage.removeItem('turtle_logged_in');
        location.reload();
      });
    }
  } else {
    userArea.innerHTML = `<a href="login.html" class="user-link">Login / Sign Up</a>`;
  }
}

// Avoid XSS in names
function escapeHTML(str){
  return String(str).replace(/[&<>"']/g, s => (
    { '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[s]
  ));
}

// ========== Slider ==========
function initSlider(){
  const slider = document.querySelector('.slider');
  if (!slider) return;

  const slidesWrap = slider.querySelector('.slides');
  const slideList  = slider.querySelectorAll('.slide');
  const prevBtn    = slider.querySelector('.prev');
  const nextBtn    = slider.querySelector('.next');

  let index = 0;
  const total = slideList.length;

  // blurred bg set (optional)
  slideList.forEach(slide => {
    const img = slide.querySelector('img');
    slide.style.position = 'relative';
    slide.insertAdjacentHTML('afterbegin', `
      <div class="blur-bg" style="
         position:absolute;inset:0;
         background-image:url('${img.src}');
         background-size:cover;background-position:center;
         filter: blur(20px) brightness(0.9);
         transform: scale(1.2);
         z-index:0;"></div>
    `);
    img.style.position = 'relative';
    img.style.zIndex = 1;
    img.style.maxWidth = '100%';
    img.style.maxHeight = '100%';
    img.style.objectFit = 'contain';
    img.style.borderRadius = '10px';
    slide.style.overflow = 'hidden';
    slide.style.display = 'flex';
    slide.style.alignItems = 'center';
    slide.style.justifyContent = 'center';
  });

  function goTo(i){
    index = (i + total) % total;
    slidesWrap.style.transform = `translateX(-${index * 100}%)`;
  }

  if (prevBtn) prevBtn.addEventListener('click', () => goTo(index - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => goTo(index + 1));

  // Auto-play
  let timer = setInterval(() => goTo(index + 1), 4000);

  // Pause on hover
  slider.addEventListener('mouseenter', () => clearInterval(timer));
  slider.addEventListener('mouseleave', () => {
    timer = setInterval(() => goTo(index + 1), 4000);
  });

  goTo(0);
}

