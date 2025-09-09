// Auth functionality
document.addEventListener('DOMContentLoaded', function() {
  // Toggle password visibility
  document.querySelectorAll('.toggle-pwd').forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-target');
      const input = document.getElementById(targetId);
      
      if (!input) return;
      
      const isPassword = input.type === 'password';
      input.type = isPassword ? 'text' : 'password';
      
      btn.innerHTML = isPassword 
        ? '<i class="fa-regular fa-eye-slash"></i>' 
        : '<i class="fa-regular fa-eye"></i>';
    });
  });
  
  // Signup form handling
  const signupForm = document.getElementById('signupForm');
  if (signupForm) {
    signupForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      const name = document.getElementById('signupName').value.trim();
      const email = document.getElementById('signupEmail').value.trim().toLowerCase();
      const password = document.getElementById('signupPassword').value;
      const confirmPassword = document.getElementById('signupConfirm').value;
      const agreeTerms = document.getElementById('signupTerms').checked;
      const messageEl = document.getElementById('signupMsg');
      
      // Validation
      if (!name) {
        messageEl.textContent = 'Please enter your name.';
        messageEl.className = 'msg err';
        return;
      }
      
      if (!validateEmail(email)) {
        messageEl.textContent = 'Please enter a valid email address.';
        messageEl.className = 'msg err';
        return;
      }
      
      if (password.length < 6) {
        messageEl.textContent = 'Password must be at least 6 characters.';
        messageEl.className = 'msg err';
        return;
      }
      
      if (password !== confirmPassword) {
        messageEl.textContent = 'Passwords do not match.';
        messageEl.className = 'msg err';
        return;
      }
      
      if (!agreeTerms) {
        messageEl.textContent = 'Please accept the Terms & Privacy.';
        messageEl.className = 'msg err';
        return;
      }
      
      // Save user (in a real app, this would be sent to a server)
      const user = {
        name: name,
        email: email,
        password: password // In a real app, this would be hashed
      };
      
      localStorage.setItem('turtle_user', JSON.stringify(user));
      
      // Success message
      messageEl.textContent = 'Account created successfully! Redirecting...';
      messageEl.className = 'msg ok';
      
      // Redirect to home page
      setTimeout(() => {
        window.location.href = 'index.html';
      }, 1500);
    });
  }
  
  // Login form handling
  const loginForm = document.getElementById('loginForm');
  if (loginForm) {
    loginForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      const email = document.getElementById('loginEmail').value.trim().toLowerCase();
      const password = document.getElementById('loginPassword').value;
      const messageEl = document.getElementById('loginMsg');
      
      // Get stored user
      const storedUser = JSON.parse(localStorage.getItem('turtle_user') || 'null');
      
      if (!storedUser) {
        messageEl.textContent = 'No account found. Please sign up first.';
        messageEl.className = 'msg err';
        return;
      }
      
      // Check credentials
      if (email !== storedUser.email || password !== storedUser.password) {
        messageEl.textContent = 'Invalid email or password.';
        messageEl.className = 'msg err';
        return;
      }
      
      // Success
      messageEl.textContent = 'Login successful! Redirecting...';
      messageEl.className = 'msg ok';
      
      // Redirect to home page
      setTimeout(() => {
        window.location.href = 'index.html';
      }, 1500);
    });
  }
});

// Email validation helper
function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}