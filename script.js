// Form elements
const loginForm = document.getElementById('loginForm');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const togglePassword = document.getElementById('togglePassword');
const submitBtn = document.getElementById('submitBtn');
const successMessage = document.getElementById('successMessage');
const errorMessage = document.getElementById('errorMessage');
const passwordStrength = document.getElementById('passwordStrength');
const strengthProgress = document.getElementById('strengthProgress');
const strengthText = document.getElementById('strengthText');
const strengthTips = document.getElementById('strengthTips');

// Social buttons
const googleBtn = document.getElementById('googleBtn');
const githubBtn = document.getElementById('githubBtn');
const signupLink = document.getElementById('signupLink');

// Toggle password visibility
togglePassword.addEventListener('click', function() {
    const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
    passwordInput.setAttribute('type', type);
    this.classList.toggle('fa-eye');
    this.classList.toggle('fa-eye-slash');
});

// Email validation
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Password strength checker
function checkPasswordStrength(password) {
    let strength = 0;
    const tips = [];
    
    if (password.length === 0) {
        return { strength: 0, text: 'None', tips: [] };
    }
    
    if (password.length >= 8) {
        strength += 1;
    } else {
        tips.push('Use at least 8 characters');
    }
    
    if (password.match(/[a-z]/) && password.match(/[A-Z]/)) {
        strength += 1;
    } else {
        tips.push('Mix uppercase and lowercase letters');
    }
    
    if (password.match(/[0-9]/)) {
        strength += 1;
    } else {
        tips.push('Include numbers');
    }
    
    if (password.match(/[^a-zA-Z0-9]/)) {
        strength += 1;
    } else {
        tips.push('Add special characters (!@#$%)');
    }
    
    let strengthClass = 'weak';
    let strengthLabel = 'Weak 😟';
    
    if (strength >= 3) {
        strengthClass = 'medium';
        strengthLabel = 'Medium 😊';
    }
    
    if (strength >= 4) {
        strengthClass = 'strong';
        strengthLabel = 'Strong 💪';
    }
    
    return { 
        strength: strengthClass, 
        text: strengthLabel, 
        tips: tips 
    };
}

// Password strength indicator
passwordInput.addEventListener('input', function() {
    const password = this.value;
    
    if (password.length > 0) {
        passwordStrength.classList.add('show');
        const result = checkPasswordStrength(password);
        
        strengthProgress.className = 'strength-progress ' + result.strength;
        strengthText.textContent = result.text;
        
        if (result.tips.length > 0) {
            strengthTips.innerHTML = '💡 Tips: ' + result.tips.join(' • ');
        } else {
            strengthTips.innerHTML = '✅ Great password!';
        }
    } else {
        passwordStrength.classList.remove('show');
    }
});

// Input validation
emailInput.addEventListener('blur', function() {
    const errorSpan = this.parentElement.querySelector('.input-error');
    
    if (this.value && !validateEmail(this.value)) {
        this.classList.add('error');
        this.classList.remove('success');
        errorSpan.textContent = 'Please enter a valid email address';
        errorSpan.classList.add('show');
    } else if (this.value) {
        this.classList.remove('error');
        this.classList.add('success');
        errorSpan.classList.remove('show');
    }
});

emailInput.addEventListener('input', function() {
    if (this.classList.contains('error')) {
        this.classList.remove('error');
        const errorSpan = this.parentElement.querySelector('.input-error');
        errorSpan.classList.remove('show');
    }
});

passwordInput.addEventListener('blur', function() {
    const errorSpan = this.parentElement.querySelector('.input-error');
    
    if (this.value && this.value.length < 6) {
        this.classList.add('error');
        this.classList.remove('success');
        errorSpan.textContent = 'Password must be at least 6 characters';
        errorSpan.classList.add('show');
    } else if (this.value) {
        this.classList.remove('error');
        this.classList.add('success');
        errorSpan.classList.remove('show');
    }
});

// Show notification
function showNotification(type, message) {
    const notification = type === 'success' ? successMessage : errorMessage;
    
    if (type === 'error') {
        document.getElementById('errorText').textContent = message;
    }
    
    notification.classList.add('show');
    
    setTimeout(() => {
        notification.classList.remove('show');
    }, 4000);
}

// Close notification
document.querySelectorAll('.close-message').forEach(btn => {
    btn.addEventListener('click', function() {
        this.parentElement.classList.remove('show');
    });
});

// Form submission
loginForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Validate inputs
    let isValid = true;
    
    if (!emailInput.value) {
        emailInput.classList.add('error');
        const errorSpan = emailInput.parentElement.querySelector('.input-error');
        errorSpan.textContent = 'Email is required';
        errorSpan.classList.add('show');
        isValid = false;
    } else if (!validateEmail(emailInput.value)) {
        emailInput.classList.add('error');
        const errorSpan = emailInput.parentElement.querySelector('.input-error');
        errorSpan.textContent = 'Please enter a valid email';
        errorSpan.classList.add('show');
        isValid = false;
    }
    
    if (!passwordInput.value) {
        passwordInput.classList.add('error');
        const errorSpan = passwordInput.parentElement.querySelector('.input-error');
        errorSpan.textContent = 'Password is required';
        errorSpan.classList.add('show');
        isValid = false;
    } else if (passwordInput.value.length < 6) {
        passwordInput.classList.add('error');
        const errorSpan = passwordInput.parentElement.querySelector('.input-error');
        errorSpan.textContent = 'Password must be at least 6 characters';
        errorSpan.classList.add('show');
        isValid = false;
    }
    
    if (!isValid) {
        showNotification('error', 'Please fix the errors and try again 😅');
        return;
    }
    
    // Add loading state
    submitBtn.classList.add('loading');
    
    // Simulate API call
    setTimeout(() => {
        // Random success/failure for demo
        const isSuccess = Math.random() > 0.3;
        
        submitBtn.classList.remove('loading');
        
        if (isSuccess) {
            showNotification('success');
            
            // Reset form after showing success
            setTimeout(() => {
                loginForm.reset();
                emailInput.classList.remove('success');
                passwordInput.classList.remove('success');
                passwordStrength.classList.remove('show');
            }, 2000);
        } else {
            showNotification('error', 'Invalid credentials. Please try again! 🔒');
        }
    }, 2000);
});

// Social button handlers
function handleSocialLogin(platform, button) {
    button.classList.add('loading');
    
    setTimeout(() => {
        button.classList.remove('loading');
        showNotification('success');
        
        setTimeout(() => {
            console.log(`Logged in with ${platform}!`);
        }, 1500);
    }, 2000);
}

googleBtn.addEventListener('click', function() {
    handleSocialLogin('Google', this);
});

githubBtn.addEventListener('click', function() {
    handleSocialLogin('GitHub', this);
});

// Signup link
signupLink.addEventListener('click', function(e) {
    e.preventDefault();
    showNotification('error', 'Signup feature coming soon! 🚀');
});

// Forgot password
document.querySelector('.forgot').addEventListener('click', function(e) {
    e.preventDefault();
    showNotification('error', 'Password reset link sent to your email! 📧');
});

// Add particle effect on mouse move
document.addEventListener('mousemove', (e) => {
    if (Math.random() > 0.95) {
        const particle = document.createElement('div');
        particle.style.position = 'fixed';
        particle.style.width = '5px';
        particle.style.height = '5px';
        particle.style.background = 'rgba(255, 255, 255, 0.6)';
        particle.style.borderRadius = '50%';
        particle.style.left = e.pageX + 'px';
        particle.style.top = e.pageY + 'px';
        particle.style.pointerEvents = 'none';
        particle.style.zIndex = '1';
        particle.style.animation = 'particleFade 1s ease-out forwards';
        
        document.body.appendChild(particle);
        
        setTimeout(() => {
            particle.remove();
        }, 1000);
    }
});

// Add keyframe animation for particles
const style = document.createElement('style');
style.textContent = `
    @keyframes particleFade {
        to {
            opacity: 0;
            transform: translateY(-20px) scale(0);
        }
    }
`;
document.head.appendChild(style);

// Add floating animation to form on load
window.addEventListener('load', () => {
    const form = document.querySelector('.login-form');
    form.style.animation = 'slideIn 0.6s ease, float 3s ease-in-out infinite 0.6s';
});

const floatStyle = document.createElement('style');
floatStyle.textContent = `
    @keyframes float {
        0%, 100% {
            transform: translateY(0);
        }
        50% {
            transform: translateY(-10px);
        }
    }
`;
document.head.appendChild(floatStyle);
