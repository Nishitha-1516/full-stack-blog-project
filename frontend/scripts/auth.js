const API_URL = 'http://localhost:5000/api/users';

// --- Form Toggle Elements ---
const loginForm = document.getElementById('login-form');
const registerForm = document.getElementById('register-form');
const formContainer = document.getElementById('form-group-container');
const slider = document.getElementById('btn-slider');
const loginToggleBtn = document.getElementById('login-toggle-btn');
const registerToggleBtn = document.getElementById('register-toggle-btn');

// Redirect if already logged in
if (localStorage.getItem('userInfo')) {
    window.location.href = 'dashboard.html';
}

// --- Toggle Event Listeners ---
loginToggleBtn.addEventListener('click', () => {
    formContainer.style.left = '0';
    slider.style.left = '0';
    // Add active class to the correct button
    loginToggleBtn.classList.add('active');
    registerToggleBtn.classList.remove('active');
});

registerToggleBtn.addEventListener('click', () => {
    formContainer.style.left = '-100%';
    slider.style.left = '110px';
    // Add active class to the correct button
    registerToggleBtn.classList.add('active');
    loginToggleBtn.classList.remove('active');
});

// Set the initial active state when the page loads
window.addEventListener('DOMContentLoaded', () => {
    loginToggleBtn.classList.add('active');
});


// --- Form Submission Logic ---
loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;

    try {
        const res = await fetch(`${API_URL}/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password }),
        });
        const data = await res.json();
        if (!res.ok) {
            throw new Error(data.message);
        }
        localStorage.setItem('userInfo', JSON.stringify(data));
        window.location.href = 'dashboard.html';
    } catch (error) {
        alert(`Login failed: ${error.message}`);
    }
});

registerForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('register-name').value;
    const email = document.getElementById('register-email').value;
    const password = document.getElementById('register-password').value;

    try {
        const res = await fetch(`${API_URL}/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, email, password }),
        });
        const data = await res.json();
        if (!res.ok) {
            throw new Error(data.message);
        }
        localStorage.setItem('userInfo', JSON.stringify(data));
        window.location.href = 'dashboard.html';
    } catch (error) {
        alert(`Registration failed: ${error.message}`);
    }
});