// Simple JavaScript for Web Scraping Developer Website

// Mobile Navigation Toggle
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            hamburger.classList.toggle('active');
        });
        
        // Close menu when clicking on nav links
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                hamburger.classList.remove('active');
            });
        });
    }
});

// Smooth Scrolling for Navigation Links
document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const navHeight = document.querySelector('.navbar')?.offsetHeight || 80;
                const targetPosition = targetSection.offsetTop - navHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
});

// Add hover effect to magnetic links
document.addEventListener('DOMContentLoaded', function() {
    const magneticLinks = document.querySelectorAll('.magnetic-link');
    
    magneticLinks.forEach(link => {
        link.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px) scale(1.05)';
        });
        
        link.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
});

// Handle image loading and fallbacks
document.addEventListener('DOMContentLoaded', function() {
    // Handle profile picture
    const profileImg = document.getElementById('profilePicture');
    const profilePlaceholder = document.querySelector('.profile-placeholder');
    
    if (profileImg) {
        profileImg.addEventListener('load', function() {
            if (this.naturalWidth > 0) {
                profilePlaceholder.style.display = 'none';
            }
        });
        
        profileImg.addEventListener('error', function() {
            profilePlaceholder.style.display = 'flex';
        });
        
        // Check if image is already loaded
        if (profileImg.complete && profileImg.naturalWidth > 0) {
            profilePlaceholder.style.display = 'none';
        }
    }
    
    // Handle project images
    const projectImages = document.querySelectorAll('.project-img');
    
    projectImages.forEach(img => {
        const placeholder = img.nextElementSibling;
        
        img.addEventListener('load', function() {
            if (this.naturalWidth > 0) {
                placeholder.style.display = 'none';
            }
        });
        
        img.addEventListener('error', function() {
            placeholder.style.display = 'flex';
        });
        
        // Check if image is already loaded
        if (img.complete && img.naturalWidth > 0) {
            placeholder.style.display = 'none';
        }
    });
});

// Active Navigation Highlight on Scroll
document.addEventListener('DOMContentLoaded', function() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    function updateActiveNav() {
        const scrollPosition = window.scrollY + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }
    
    window.addEventListener('scroll', updateActiveNav);
});

// Navbar Background on Scroll
document.addEventListener('DOMContentLoaded', function() {
    const navbar = document.querySelector('.navbar');
    
    function handleScroll() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }
    
    window.addEventListener('scroll', handleScroll);
});

// Simple Fade-in Animation for Elements
document.addEventListener('DOMContentLoaded', function() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, observerOptions);
    
    // Observe service cards and portfolio items
    const animatedElements = document.querySelectorAll('.service-card, .portfolio-item');
    animatedElements.forEach(el => {
        observer.observe(el);
    });
});