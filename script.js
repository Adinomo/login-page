// Create floating particles
function createParticles() {
    const particlesContainer = document.querySelector('.particles');
    for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.width = particle.style.height = (Math.random() * 6 + 2) + 'px';
        particle.style.animationDelay = Math.random() * 6 + 's';
        particle.style.animationDuration = (Math.random() * 3 + 4) + 's';
        particlesContainer.appendChild(particle);
    }
}

// Toggle password
function togglePassword() {
    const passwordInput = document.getElementById('password');
    const toggleIcon = document.querySelector('.toggle-password');
    
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        toggleIcon.textContent = '🙈';
        toggleIcon.style.transform = 'scale(1.1)';
    } else {
        passwordInput.type = 'password';
        toggleIcon.textContent = '👁️';
        toggleIcon.style.transform = 'scale(1)';
    }
}

// Form submission
document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const loginBtn = document.querySelector('.login-btn');
    const spinner = document.querySelector('.spinner');
    const btnText = loginBtn.querySelector('span');
    
    if (!email || !password) {
        showNotification('Lengkapi semua field!', 'error');
        return;
    }
    
    if (!email.includes('@') || !email.includes('.')) {
        showNotification('Format email tidak valid!', 'error');
        return;
    }
    
    // Loading state
    loginBtn.classList.add('loading');
    btnText.style.opacity = '0';
    
    setTimeout(() => {
        // Demo login
        if (email === 'demo@test.com' && password === '123456') {
            showNotification('Login berhasil! 🎉', 'success');
            setTimeout(() => {
                // Simulate redirect
                document.body.innerHTML = '<div style="display:flex;align-items:center;justify-content:center;height:100vh;font-size:24px;color:#4CAF50;">Selamat datang di Dashboard! 🚀</div>';
            }, 2000);
        } else {
            showNotification('Email atau password salah!', 'error');
        }
        
        loginBtn.classList.remove('loading');
        btnText.style.opacity = '1';
    }, 2500);
});

// Notification system
function showNotification(message, type) {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    notification.style.cssText = `
        position: fixed;
        top: 30px;
        right: 30px;
        padding: 20px 25px;
        border-radius: 15px;
        color: white;
        font-weight: 600;
        font-size: 15px;
        z-index: 10000;
        backdrop-filter: blur(10px);
        animation: slideInRight 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
        box-shadow: 0 15px 35px rgba(0,0,0,0.2);
        background: ${type === 'success' ? 'linear-gradient(45deg, #4CAF50, #45a049)' : 'linear-gradient(45deg, #f44336, #d32f2f)'};
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
        setTimeout(() => notification.remove(), 400);
    }, 4000);
}

// Add notification animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOutRight {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
    @font-face {
        font-family: 'Poppins';
        src: url('data:application/font-woff2;charset=utf-8;base64,...') format('woff2');
    }
`;
document.head.appendChild(style);

// Initialize
createParticles();
document.fonts.ready.then(() => {
    document.body.classList.add('loaded');
});

// Social login demo
document.querySelectorAll('.social-btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
        e.preventDefault();
        showNotification('Fitur sosial login dalam pengembangan 🚀', 'info');
    });
});
