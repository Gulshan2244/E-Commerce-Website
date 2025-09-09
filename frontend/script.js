// ====== Slider Controller ======
document.addEventListener('DOMContentLoaded', function() {
  const slider = document.querySelector('.slider');
  const slidesTrack = document.querySelector('.slides');
  const slideEls = document.querySelectorAll('.slide');
  const prevBtn = document.querySelector('.prev');
  const nextBtn = document.querySelector('.next');
  
  if (slider && slidesTrack && slideEls.length) {
    let index = 0;
    const total = slideEls.length;
    const AUTOPLAY_MS = 5000; // 5s
    
    function goTo(i) {
      index = (i + total) % total; // wrap-around
      slidesTrack.style.transform = `translateX(-${index * 100}%)`;
    }
    
    // Buttons
    if (prevBtn) prevBtn.addEventListener('click', () => { 
      goTo(index - 1); 
      resetAutoplay(); 
    });
    
    if (nextBtn) nextBtn.addEventListener('click', () => { 
      goTo(index + 1); 
      resetAutoplay(); 
    });
    
    // Autoplay
    let timer = setInterval(() => goTo(index + 1), AUTOPLAY_MS);
    
    function resetAutoplay() {
      clearInterval(timer);
      timer = setInterval(() => goTo(index + 1), AUTOPLAY_MS);
    }
    
    // Pause on hover
    slider.addEventListener('mouseenter', () => clearInterval(timer));
    slider.addEventListener('mouseleave', resetAutoplay);
    
    // First position
    goTo(0);
  }
  
  // ----- Mobile menu toggle -----
  const menuBtn = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');
  
  if (menuBtn && navLinks) {
    menuBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      navLinks.classList.toggle('open');
    });
    
    // Close when clicking outside
    document.addEventListener('click', (e) => {
      if (!navLinks.contains(e.target) && !menuBtn.contains(e.target)) {
        navLinks.classList.remove('open');
      }
    });
  }
  
  // ----- Auth status on navbar + dropdown toggle -----
  const saved = JSON.parse(localStorage.getItem('turtle_user') || 'null');
  const userBtn = document.getElementById('userBtn');
  const userMenu = document.getElementById('userMenu');
  const dropdown = document.getElementById('userDropdown');
  const logoutLink = document.querySelector('.dropdown .logout');
  
  // Logged-in name show
  if (saved && saved.name && userBtn) {
    userBtn.textContent = saved.name + ' ▾';
    userBtn.removeAttribute('href');
  }
  
  // Click to toggle dropdown
  if (userBtn && dropdown && userMenu) {
    userBtn.addEventListener('click', (e) => {
      if (userBtn.getAttribute('href')) return; // Allow normal link behavior for login
      e.preventDefault();
      e.stopPropagation();
      dropdown.style.display = (dropdown.style.display === 'block') ? 'none' : 'block';
    });
    
    // Close when clicking outside
    document.addEventListener('click', (e) => {
      if (!userMenu.contains(e.target)) {
        dropdown.style.display = 'none';
      }
    });
  }
  
  // Logout
  if (logoutLink) {
    logoutLink.addEventListener('click', (e) => {
      e.preventDefault();
      localStorage.removeItem('turtle_user');
      location.reload();
    });
  }
  
  // Update cart count on page load
  updateCartCount();
});

// Cart functions
function updateCartCount() {
  const cart = JSON.parse(localStorage.getItem('turtle_cart') || '[]');
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  const cartCountEl = document.getElementById('cartCount');
  
  if (cartCountEl) {
    cartCountEl.textContent = totalItems;
  }
}

function addToCart(productId) {
  let cart = JSON.parse(localStorage.getItem('turtle_cart') || '[]');
  const existingItem = cart.find(item => item.id === productId);
  
  if (existingItem) {
    existingItem.qty += 1;
  } else {
    cart.push({ id: productId, qty: 1 });
  }
  
  localStorage.setItem('turtle_cart', JSON.stringify(cart));
  updateCartCount();
  
  // Show feedback
  const addButton = document.querySelector(`[data-add="${productId}"]`);
  if (addButton) {
    const originalText = addButton.innerHTML;
    addButton.innerHTML = '<i class="fa-solid fa-check"></i> Added';
    
    setTimeout(() => {
      addButton.innerHTML = originalText;
    }, 1000);
  }
}