const loginSection = document.getElementById('login-section');

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            // Add the class to trigger the CSS animations
            loginSection.classList.add('active');
        }
    });
}, { threshold: 0.5 }); // Trigger when 50% of the section is visible

observer.observe(loginSection);