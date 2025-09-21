// Global variables
let currentUser = null;

// Authentication Functions
function switchTab(tab) {
    // Remove active class from all tabs and forms
    document.querySelectorAll('.tab-button').forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('.auth-form').forEach(form => form.classList.remove('active'));
    
    // Add active class to clicked tab
    event.target.classList.add('active');
    
    // Show corresponding form
    document.getElementById(tab + '-form').classList.add('active');
}

function socialLogin(provider) {
    // Simulate social login
    const userData = {
        name: `${provider} User`,
        email: `user@${provider}.com`,
        joinDate: new Date().toISOString().split('T')[0],
        avatar: `https://ui-avatars.com/api/?name=${provider}+User&background=667eea&color=fff&size=120`
    };
    
    setTimeout(() => {
        redirectToProfile(userData);
    }, 500);
}

function showForgotPassword() {
    alert('Forgot password functionality would be implemented here');
}

function redirectToProfile(userData) {
    // Store user data temporarily
    currentUser = userData;
    
    // Hide auth container and show profile
    document.querySelector('.auth-container').style.display = 'none';
    showProfilePage();
}

// Profile Page Functions
function showProfilePage() {
    document.getElementById('profile-page').style.display = 'block';
    document.body.style.background = 'none';
    
    if (currentUser) {
        document.getElementById('profile-avatar').src = currentUser.avatar;
        document.getElementById('profile-name').textContent = currentUser.name;
        document.getElementById('profile-email').textContent = currentUser.email;
        document.getElementById('info-name').textContent = currentUser.name;
        document.getElementById('info-email').textContent = currentUser.email;
        
        // Format join date
        const joinDate = new Date(currentUser.joinDate);
        const monthNames = ["January", "February", "March", "April", "May", "June",
            "July", "August", "September", "October", "November", "December"];
        document.getElementById('info-join-date').textContent = 
            `${monthNames[joinDate.getMonth()]} ${joinDate.getFullYear()}`;
    }
}

function logout() {
    if (confirm('Are you sure you want to sign out?')) {
        currentUser = null;
        document.getElementById('profile-page').style.display = 'none';
        document.querySelector('.auth-container').style.display = 'block';
        document.body.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
        
        // Reset forms
        document.getElementById('login-form').reset();
        document.getElementById('signup-form').reset();
    }
}

function showSettings() {
    alert('Settings page would be implemented here');
}

function changeAvatar() {
    const newName = prompt('Enter a new name for avatar generation:', currentUser.name);
    if (newName) {
        const newAvatar = `https://ui-avatars.com/api/?name=${newName}&background=667eea&color=fff&size=120`;
        document.getElementById('profile-avatar').src = newAvatar;
        currentUser.avatar = newAvatar;
    }
}

function editInfo(field) {
    if (field === 'name') {
        const newName = prompt('Enter new name:', currentUser.name);
        if (newName && newName.trim()) {
            currentUser.name = newName.trim();
            document.getElementById('profile-name').textContent = newName.trim();
            document.getElementById('info-name').textContent = newName.trim();
        }
    } else if (field === 'email') {
        const newEmail = prompt('Enter new email:', currentUser.email);
        if (newEmail && newEmail.includes('@')) {
            currentUser.email = newEmail;
            document.getElementById('profile-email').textContent = newEmail;
            document.getElementById('info-email').textContent = newEmail;
        }
    }
}

function changePassword() {
    alert('Change password functionality would be implemented here');
}

function createNewProject() {
    alert('Create new project functionality would be implemented here');
}

// Form Submission Event Listeners
document.addEventListener('DOMContentLoaded', function() {
    // Login form submission
    document.getElementById('login-form').addEventListener('submit', function(e) {
        e.preventDefault();
        const email = document.getElementById('login-email').value;
        const password = document.getElementById('login-password').value;
        
        if (email && password) {
            // Simulate successful login
            const userData = {
                name: email.split('@')[0], // Extract name from email
                email: email,
                joinDate: '2024-01-15',
                avatar: `https://ui-avatars.com/api/?name=${email.split('@')[0]}&background=667eea&color=fff&size=120`
            };
            
            setTimeout(() => {
                redirectToProfile(userData);
            }, 500);
        }
    });

    // Signup form submission
    document.getElementById('signup-form').addEventListener('submit', function(e) {
        e.preventDefault();
        const name = document.getElementById('signup-name').value;
        const email = document.getElementById('signup-email').value;
        const password = document.getElementById('signup-password').value;
        const confirmPassword = document.getElementById('signup-confirm').value;
        
        if (password !== confirmPassword) {
            alert('Passwords do not match!');
            return;
        }
        
        if (name && email && password) {
            // Simulate successful signup
            const userData = {
                name: name,
                email: email,
                joinDate: new Date().toISOString().split('T')[0],
                avatar: `https://ui-avatars.com/api/?name=${name}&background=667eea&color=fff&size=120`
            };
            
            setTimeout(() => {
                redirectToProfile(userData);
            }, 500);
        }
    });

    // Add interactive feedback to inputs
    document.querySelectorAll('input').forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.style.transform = 'scale(1.02)';
        });
        
        input.addEventListener('blur', function() {
            this.parentElement.style.transform = 'scale(1)';
        });
    });
});