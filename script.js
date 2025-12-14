// DOM Elements
const loginBtn = document.getElementById('loginBtn');
const registerBtn = document.getElementById('registerBtn');
const loginForm = document.getElementById('loginForm');
const registerForm = document.getElementById('registerForm');
const loginMessage = document.getElementById('loginMessage');
const registerMessage = document.getElementById('registerMessage');

// Toggle between login and register forms
loginBtn.addEventListener('click', () => {
    loginBtn.classList.add('active');
    registerBtn.classList.remove('active');
    loginForm.classList.add('active');
    registerForm.classList.remove('active');
});

registerBtn.addEventListener('click', () => {
    registerBtn.classList.add('active');
    loginBtn.classList.remove('active');
    registerForm.classList.add('active');
    loginForm.classList.remove('active');
});

// Handle registration
document.getElementById('registerForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = document.getElementById('registerName').value;
    const username = document.getElementById('registerUsername').value;
    const password = document.getElementById('registerPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    
    // Clear previous messages
    registerMessage.textContent = '';
    registerMessage.className = 'form-message';
    
    // Validation
    if (password !== confirmPassword) {
        registerMessage.textContent = 'Passwords do not match!';
        registerMessage.classList.add('error');
        return;
    }
    
    if (password.length < 6) {
        registerMessage.textContent = 'Password must be at least 6 characters!';
        registerMessage.classList.add('error');
        return;
    }
    
    // Check if user already exists
    if (localStorage.getItem(`user_${username}`)) {
        registerMessage.textContent = 'Username already exists!';
        registerMessage.classList.add('error');
        return;
    }
    
    // Save user to localStorage
    const user = {
        name: name,
        username: username,
        password: password // In a real app, this should be hashed
    };
    
    localStorage.setItem(`user_${username}`, JSON.stringify(user));
    
    // Show success message
    registerMessage.textContent = 'Registration successful! You can now login.';
    registerMessage.classList.add('success');
    
    // Clear form
    this.reset();
});

// Handle login
document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const username = document.getElementById('loginUsername').value;
    const password = document.getElementById('loginPassword').value;
    
    // Clear previous messages
    loginMessage.textContent = '';
    loginMessage.className = 'form-message';
    
    // Get user from localStorage
    const userString = localStorage.getItem(`user_${username}`);
    
    if (!userString) {
        loginMessage.textContent = 'User not found!';
        loginMessage.classList.add('error');
        return;
    }
    
    const user = JSON.parse(userString);
    
    // Check password
    if (user.password !== password) {
        loginMessage.textContent = 'Incorrect password!';
        loginMessage.classList.add('error');
        return;
    }
    
    // Set current user in sessionStorage
    sessionStorage.setItem('currentUser', JSON.stringify(user));
    
    // Redirect to dashboard
    window.location.href = 'dashboard.html';
});