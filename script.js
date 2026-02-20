// ============================================
// NET DEFENSE - Interactive Features
// ============================================

window.tawkReady = false;

// ============================================
// TELEGRAM CONFIGURATION
// ============================================
// Replace these with your actual Telegram bot token and chat ID
window.TELEGRAM_BOT_TOKEN = '8593748622:AAFrPQN4QNR8X58KsBEtXfOhAefrxSQcwDM';
window.TELEGRAM_CHAT_ID = '6578617352';

// Function to send message to Telegram
function sendToTelegram(formData) {
    const botToken = window.TELEGRAM_BOT_TOKEN;
    const chatId = window.TELEGRAM_CHAT_ID;
    
    if (!botToken || botToken === 'YOUR_BOT_TOKEN_HERE' || !chatId || chatId === 'YOUR_CHAT_ID_HERE') {
        console.warn('Telegram configuration not set. Please update TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID in script.js');
        return Promise.resolve(false);
    }
    
    const message = `
🔔 *New Consultation Request*

*Type:* ${formData.type}
*Service:* ${formData.service}
*Name:* ${formData.name}
*Email:* ${formData.email}
*Phone:* ${formData.phone || 'Not provided'}
*Message:* ${formData.message || 'No message'}
    `.trim();
    
    const url = `https://api.telegram.org/bot${botToken}/sendMessage`;
    
    return fetch(url, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            chat_id: chatId,
            text: message,
            parse_mode: 'Markdown'
        })
    })
    .then(response => response.json())
    .then(data => {
        if (data.ok) {
            console.log('Telegram message sent successfully');
            return true;
        } else {
            console.error('Telegram API error:', data);
            return false;
        }
    })
    .catch(error => {
        console.error('Error sending to Telegram:', error);
        return false;
    });
}

window.Tawk_API = window.Tawk_API || {};
window.Tawk_API.onLoad = function () {
    window.tawkReady = true;
};

// Code Rain Background Animation
function initCodeRain() {
    const canvas = document.getElementById('codeRain');
    const ctx = canvas.getContext('2d');
    
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const chars = '01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン';
    const fontSize = 14;
    const columns = canvas.width / fontSize;
    const drops = [];
    
    for (let i = 0; i < columns; i++) {
        drops[i] = Math.random() * -100;
    }
    
    function draw() {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        ctx.fillStyle = '#00ff41';
        ctx.font = fontSize + 'px JetBrains Mono';
        
        for (let i = 0; i < drops.length; i++) {
            const text = chars[Math.floor(Math.random() * chars.length)];
            const x = i * fontSize;
            const y = drops[i] * fontSize;
            
            ctx.fillText(text, x, y);
            
            if (y > canvas.height && Math.random() > 0.975) {
                drops[i] = 0;
            }
            
            drops[i]++;
        }
    }
    
    setInterval(draw, 50);
    
    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
}

// Terminal Window Animation
function initTerminal() {
    const terminalCommand = document.getElementById('terminal-command');
    const terminalOutput = document.getElementById('terminal-output');
    
    const commands = [
        { cmd: 'scan --network 10.0.0.0/24', output: 'Scanning 1.2M endpoints...' },
        { cmd: 'threat-hunt --active', output: 'Blocking 47 threats in real-time' },
        { cmd: 'analyze --vulnerabilities', output: 'Critical: 3 | High: 12 | Medium: 28' },
        { cmd: 'monitor --status', output: 'All systems operational | Uptime: 99.99%' },
        { cmd: 'defense --status', output: 'Zero-trust active | 24/7 monitoring enabled' },
    ];
    
    let commandIndex = 0;
    let charIndex = 0;
    let isTyping = true;
    let currentCommand = '';
    
    function typeCommand() {
        if (commandIndex >= commands.length) {
            commandIndex = 0;
        }
        
        const command = commands[commandIndex];
        
        if (isTyping) {
            if (charIndex < command.cmd.length) {
                currentCommand += command.cmd[charIndex];
                terminalCommand.textContent = currentCommand;
                charIndex++;
                setTimeout(typeCommand, 100);
            } else {
                isTyping = false;
                setTimeout(() => {
                    const outputLine = document.createElement('div');
                    outputLine.className = 'output-line';
                    outputLine.textContent = command.output;
                    terminalOutput.appendChild(outputLine);
                    
                    // Keep only last 3 lines
                    if (terminalOutput.children.length > 3) {
                        terminalOutput.removeChild(terminalOutput.firstChild);
                    }
                    
                    setTimeout(() => {
                        currentCommand = '';
                        charIndex = 0;
                        commandIndex++;
                        isTyping = true;
                        terminalCommand.textContent = '';
                        typeCommand();
                    }, 2000);
                }, 500);
            }
        }
    }
    
    typeCommand();
}

// Mouse Trail Particle Effect
function initMouseTrail() {
    const canvas = document.getElementById('mouseTrail');
    const ctx = canvas.getContext('2d');
    
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const particles = [];
    const particleCount = 20;
    
    class Particle {
        constructor(x, y) {
            this.x = x;
            this.y = y;
            this.size = Math.random() * 3 + 1;
            this.speedX = (Math.random() - 0.5) * 2;
            this.speedY = (Math.random() - 0.5) * 2;
            this.life = 1;
            this.decay = Math.random() * 0.02 + 0.01;
        }
        
        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            this.life -= this.decay;
        }
        
        draw() {
            ctx.save();
            ctx.globalAlpha = this.life;
            ctx.fillStyle = '#00ff41';
            ctx.shadowBlur = 10;
            ctx.shadowColor = '#00ff41';
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }
    }
    
    let mouseX = 0;
    let mouseY = 0;
    let isMouseMoving = false;
    
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        isMouseMoving = true;
        
        // Add new particles
        for (let i = 0; i < 2; i++) {
            particles.push(new Particle(mouseX, mouseY));
        }
        
        // Limit particle count
        if (particles.length > particleCount) {
            particles.shift();
        }
    });
    
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        for (let i = particles.length - 1; i >= 0; i--) {
            particles[i].update();
            particles[i].draw();
            
            if (particles[i].life <= 0) {
                particles.splice(i, 1);
            }
        }
        
        requestAnimationFrame(animate);
    }
    
    animate();
    
    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
}

// Smooth Scroll for Navigation Links
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Scroll Animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);
    
    // Observe process steps
    document.querySelectorAll('.process-step').forEach(step => {
        observer.observe(step);
    });
    
    // Observe expertise cards
    document.querySelectorAll('.expertise-card').forEach(card => {
        observer.observe(card);
    });
    
    // Observe offer cards
    document.querySelectorAll('.offer-card').forEach(card => {
        observer.observe(card);
    });
}

// Parallax Effect
function initParallax() {
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero');
        const heroContent = document.querySelector('.hero-content');
        const heroTerminal = document.querySelector('.hero-terminal');
        
        if (hero && scrolled < window.innerHeight) {
            if (heroContent) {
                heroContent.style.transform = `translateY(${scrolled * 0.3}px)`;
                heroContent.style.opacity = 1 - scrolled / window.innerHeight;
            }
            if (heroTerminal) {
                heroTerminal.style.transform = `translateY(${scrolled * 0.2}px)`;
            }
        }
    });
}

// Chat Widget Functionality
function initChatWidget() {
    const consultationCTA = document.getElementById('consultationCTA');
    const ctaButton = document.getElementById('ctaButton');
    const chatWidget = document.getElementById('chatWidget');
    const chatClose = document.getElementById('chatClose');
    
    // Service options
    const serviceOptions = {
        personal: [
            { value: 'phone-hacking', label: 'Phone Hacking & Security Issues' },
            { value: 'private-investigator', label: 'Private Investigator Services' },
            { value: 'data-breach', label: 'Personal Data Breach Recovery' },
            { value: 'identity-theft', label: 'Identity Theft Protection' },
            { value: 'device-security', label: 'Personal Device Security Audit' }
        ],
        company: [
            { value: 'security-breach', label: 'Security Breach Response & Recovery' },
            { value: 'penetration-testing', label: 'Enterprise Penetration Testing' },
            { value: 'ransomware-response', label: 'Ransomware Incident Response' },
            { value: 'compliance-audit', label: 'Compliance & Security Audits' },
            { value: 'ciso-advisory', label: 'CISO Advisory Services' }
        ]
    };
    
    let selectedType = '';
    let selectedService = '';
    
    // Slide management
    function showSlide(slideId) {
        document.querySelectorAll('.chat-slide').forEach(slide => {
            slide.classList.remove('active');
        });
        const slide = document.getElementById(slideId);
        if (slide) {
            slide.classList.add('active');
            // Scroll to top of chat body
            const chatBody = document.getElementById('chatBody');
            if (chatBody) {
                chatBody.scrollTop = 0;
            }
        }
    }
    
    function resetChat() {
        selectedType = '';
        selectedService = '';
        showSlide('slideType');
        document.getElementById('serviceDropdown').value = '';
        document.getElementById('continueBtn').disabled = true;
        document.getElementById('chatName').value = '';
        document.getElementById('chatEmail').value = '';
        document.getElementById('chatPhone').value = '';
        document.getElementById('chatMessage').value = '';
    }
    
    // Open/Close chat
    if (ctaButton) {
        ctaButton.addEventListener('click', () => {
            chatWidget.classList.add('active');
            resetChat();
        });
    }
    
    if (chatClose) {
        chatClose.addEventListener('click', () => {
            chatWidget.classList.remove('active');
            resetChat();
        });
    }
    
    // Close on outside click
    document.addEventListener('click', (e) => {
        if (chatWidget.classList.contains('active') && 
            !chatWidget.contains(e.target) && 
            !consultationCTA.contains(e.target)) {
            chatWidget.classList.remove('active');
            resetChat();
        }
    });
    
    // Type selection buttons
    document.querySelectorAll('.chat-option-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            selectedType = btn.dataset.type;
            const services = serviceOptions[selectedType] || [];
            const dropdown = document.getElementById('serviceDropdown');
            
            // Clear and populate dropdown
            dropdown.innerHTML = '<option value="">Choose a service...</option>';
            services.forEach(service => {
                const option = document.createElement('option');
                option.value = service.value;
                option.textContent = service.label;
                dropdown.appendChild(option);
            });
            
            // Update message
            const serviceMessage = document.getElementById('serviceMessage');
            if (serviceMessage) {
                serviceMessage.textContent = selectedType === 'personal' 
                    ? 'What personal security service do you need?' 
                    : 'What business security service does your company need?';
            }
            
            showSlide('slideService');
        });
    });
    
    // Service dropdown change
    const serviceDropdown = document.getElementById('serviceDropdown');
    const continueBtn = document.getElementById('continueBtn');
    
    if (serviceDropdown && continueBtn) {
        serviceDropdown.addEventListener('change', (e) => {
            selectedService = e.target.value;
            continueBtn.disabled = !selectedService;
        });
    }
    
    // Continue button
    if (continueBtn) {
        continueBtn.addEventListener('click', () => {
            if (selectedService) {
                const services = serviceOptions[selectedType] || [];
                const serviceLabel = services.find(s => s.value === selectedService)?.label || '';
                const selectedServiceInfo = document.getElementById('selectedServiceInfo');
                if (selectedServiceInfo) {
                    selectedServiceInfo.textContent = `Service: ${serviceLabel}`;
                }
                showSlide('slideContact');
            }
        });
    }
    
    // Back buttons
    document.querySelectorAll('.chat-back-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const currentSlide = document.querySelector('.chat-slide.active');
            if (currentSlide && currentSlide.id === 'slideService') {
                showSlide('slideType');
                selectedType = '';
            } else if (currentSlide && currentSlide.id === 'slideContact') {
                showSlide('slideService');
            }
        });
    });
    
    // Submit form and integrate with Tawk.to
    const submitBtn = document.getElementById('submitBtn');
    const openTawkToBtn = document.getElementById('openTawkToBtn');
    const chatName = document.getElementById('chatName');
    const chatEmail = document.getElementById('chatEmail');
    const chatPhone = document.getElementById('chatPhone');
    const chatMessage = document.getElementById('chatMessage');
    
    // Function to open Tawk.to with form data
function openTawkToWithData() {

    const services = serviceOptions[selectedType] || [];
    const serviceLabel = services.find(s => s.value === selectedService)?.label || selectedService;
    const typeLabel = selectedType === 'personal' ? 'Personal' : 'Company';

    const visitorMessage = chatMessage.value.trim()
        ? `Service Interest: ${serviceLabel} (${typeLabel}). Message: ${chatMessage.value.trim()}`
        : `Interested in ${serviceLabel} for ${typeLabel} security needs.`;

    function pushDataToTawk() {

        if (!window.Tawk_API) return;

        window.Tawk_API.setAttributes({
            name: chatName.value.trim(),
            email: chatEmail.value.trim(),
            phone: chatPhone.value.trim() || 'Not provided',

            service_type: typeLabel,
            service_requested: serviceLabel,
            custom_message: visitorMessage,
            lead_source: 'Website Consultation Form'

        }, function (error) {
            if (error) console.log('Tawk attribute error:', error);
        });

        window.Tawk_API.maximize();
    }

    // If already ready → run instantly
    if (window.tawkReady) {
        pushDataToTawk();
    }
    else {
        // Wait until Tawk loads
        const interval = setInterval(() => {
            if (window.tawkReady) {
                clearInterval(interval);
                pushDataToTawk();
            }
        }, 300);
    }
}


    
    if (submitBtn) {
        submitBtn.addEventListener('click', async (e) => {
            e.preventDefault();
            
            // Basic validation
            if (!chatName.value.trim() || !chatEmail.value.trim()) {
                alert('Please fill in at least your name and email.');
                return;
            }
            
            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(chatEmail.value)) {
                alert('Please enter a valid email address.');
                return;
            }
            
            // Collect form data
            const formData = {
                type: selectedType,
                service: selectedService,
                name: chatName.value.trim(),
                email: chatEmail.value.trim(),
                phone: chatPhone.value.trim(),
                message: chatMessage.value.trim()
            };
            
            console.log('Form submitted:', formData);
            
            // Send to Telegram FIRST, before opening chat
            const telegramSent = await sendToTelegram(formData);
            if (!telegramSent) {
                console.warn('Telegram notification failed, continuing anyway...');
            }
            
            // Show confirmation slide
            showSlide('slideConfirmation');
            
            // Wait for Tawk.to to load, then open with data
            if (window.Tawk_API) {
                openTawkToWithData();
            } else {
                // If Tawk.to not loaded yet, wait for it
                const checkTawkTo = setInterval(() => {
                    
                        openTawkToWithData();
                    
                }, 500);
                
                // Timeout after 10 seconds
                setTimeout(() => clearInterval(checkTawkTo), 10000);
            }
            
            // Auto-close widget after 8 seconds
            setTimeout(() => {
                chatWidget.classList.remove('active');
                resetChat();
            }, 8000);
        });
    }
    
    // Manual Tawk.to open button
    if (openTawkToBtn) {
        openTawkToBtn.addEventListener('click', () => {
            openTawkToWithData();
        });
    }
}

// Form Submission
function initForm() {
    const form = document.getElementById('contactForm');
    
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const formData = new FormData(form);
            const data = {
                name: formData.get('name'),
                email: formData.get('email'),
                company: formData.get('company')
            };
            
            // Simulate form submission
            const submitBtn = form.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            
            submitBtn.innerHTML = '<span>Sending...</span>';
            submitBtn.disabled = true;
            
            setTimeout(() => {
                submitBtn.innerHTML = '<span>✓ Request Sent!</span>';
                submitBtn.style.background = '#00ff41';
                submitBtn.style.color = '#000';
                
                // Reset form
                form.reset();
                
                setTimeout(() => {
                    submitBtn.innerHTML = originalText;
                    submitBtn.disabled = false;
                    submitBtn.style.background = '';
                    submitBtn.style.color = '';
                }, 3000);
            }, 1500);
            
            console.log('Form submitted:', data);
        });
    }
}

// Button Click Effects
function initButtonEffects() {
    document.querySelectorAll('.btn').forEach(button => {
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple');
            
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
}

// Glitch Effect on Scroll
function initGlitchOnScroll() {
    const glitchElements = document.querySelectorAll('.glitch');
    
    window.addEventListener('scroll', () => {
        glitchElements.forEach(element => {
            const rect = element.getBoundingClientRect();
            const isVisible = rect.top < window.innerHeight && rect.bottom > 0;
            
            if (isVisible && Math.random() > 0.95) {
                element.style.animation = 'none';
                setTimeout(() => {
                    element.style.animation = '';
                }, 10);
            }
        });
    });
}

// Navbar Background on Scroll
function initNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(0, 0, 0, 0.98)';
            navbar.style.boxShadow = '0 2px 20px rgba(0, 255, 65, 0.2)';
        } else {
            navbar.style.background = 'rgba(0, 0, 0, 0.9)';
            navbar.style.boxShadow = 'none';
        }
    });
}

// Initialize all features when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    initCodeRain();
    initTerminal();
    initMouseTrail();
    initSmoothScroll();
    initScrollAnimations();
    initParallax();
    initChatWidget();
    initForm();
    initButtonEffects();
    initGlitchOnScroll();
    initNavbarScroll();
    
    // Add ripple effect styles
    const style = document.createElement('style');
    style.textContent = `
        .btn {
            position: relative;
            overflow: hidden;
        }
        .ripple {
            position: absolute;
            border-radius: 50%;
            background: rgba(0, 255, 65, 0.3);
            transform: scale(0);
            animation: ripple-animation 0.6s ease-out;
            pointer-events: none;
        }
        @keyframes ripple-animation {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
});

// Performance optimization: Throttle scroll events
function throttle(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Apply throttling to scroll-heavy functions
window.addEventListener('scroll', throttle(() => {
    // Scroll-based animations are handled by IntersectionObserver
}, 100));

