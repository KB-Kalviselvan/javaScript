// Login and Register
const loginForm = document.getElementById('loginForm');
const registerForm = document.getElementById('registerForm');
const toSignup = document.getElementById('toSignup');
const toLogin = document.getElementById('toLogin');

toSignup.addEventListener('click', () => {
    loginForm.style.display = 'none';
    registerForm.style.display = 'block';
});

toLogin.addEventListener('click', () => {
    registerForm.style.display = 'none';
    loginForm.style.display = 'block';
});

// Password Show/Hide 
function setupToggle(buttonId, inputId) {
    const toggleBtn = document.getElementById(buttonId);
    const passInput = document.getElementById(inputId);

    toggleBtn.addEventListener('click', () => {
        const type = passInput.getAttribute('type') === 'password' ? 'text' : 'password';
        passInput.setAttribute('type', type);
        toggleBtn.classList.toggle('fa-eye-slash');
    });
}

setupToggle('toggleLogin', 'loginPass');
setupToggle('toggleReg', 'regPass');