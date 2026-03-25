document.addEventListener('DOMContentLoaded', () => {
    // --------------------------------------------------------------------------
    //                                INITIALIZATION                           
    // --------------------------------------------------------------------------
    
    // Lucide Icons
    lucide.createIcons();

    // EmailJS Init
    emailjs.init("QqNQgTEGpWF14jQO6");

    // --------------------------------------------------------------------------
    //                            PARTICLE BACKGROUND                          
    // --------------------------------------------------------------------------
    tsParticles.load("tsparticles", {
        particles: {
            number: { value: 80, density: { enable: true, value_area: 800 } },
            color: { value: "#00d2ff" },
            shape: { type: "circle" },
            opacity: { value: 0.5, random: true, anim: { enable: true, speed: 1, opacity_min: 0.1, sync: false } },
            size: { value: 3, random: true, anim: { enable: false, speed: 40, size_min: 0.1, sync: false } },
            line_linked: { enable: true, distance: 150, color: "#00d2ff", opacity: 0.4, width: 1 },
            move: { enable: true, speed: 2, direction: "none", random: false, straight: false, out_mode: "out", bounce: false, 
                attract: { enable: false, rotateX: 600, rotateY: 1200 } }
        },
        interactivity: {
            detect_on: "canvas",
            events: {
                onhover: { enable: true, mode: "grab" },
                onclick: { enable: true, mode: "push" },
                resize: true
            },
            modes: {
                grab: { distance: 200, line_linked: { opacity: 1 } },
                push: { particles_nb: 4 }
            }
        },
        retina_detect: true
    });

    // --------------------------------------------------------------------------
    //                             TYPEWRITER EFFECT                           
    // --------------------------------------------------------------------------
    const typeTarget = document.getElementById('typewriter');
    const roles = ["🚀 Android Developer", "💡 IoT Enthusiast", "📊 Data Science Enthusiast", "🛠 Problem Solver"];
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typeSpeed = 100;

    function type() {
        const currentRole = roles[roleIndex];
        
        if (isDeleting) {
            typeTarget.textContent = currentRole.substring(0, charIndex--);
            typeSpeed = 50;
        } else {
            typeTarget.textContent = currentRole.substring(0, charIndex++);
            typeSpeed = 150;
        }

        if (!isDeleting && charIndex === currentRole.length + 1) {
            isDeleting = true;
            typeSpeed = 2000; // Pause at end
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            typeSpeed = 500;
        }

        setTimeout(type, typeSpeed);
    }
    type();

    // --------------------------------------------------------------------------
    //                            NAVBAR SCROLL EFFECT                         
    // --------------------------------------------------------------------------
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // --------------------------------------------------------------------------
    //                             GSAP ANIMATIONS                            
    // --------------------------------------------------------------------------
    gsap.registerPlugin(ScrollTrigger);

    // Hero Section Entrance
    gsap.from(".hero-content > *", {
        y: 50,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power3.out"
    });

    // Main Sections Reveal
    gsap.utils.toArray(".reveal").forEach((elem) => {
        gsap.to(elem, {
            scrollTrigger: {
                trigger: elem,
                start: "top 80%",
                toggleActions: "play none none none"
            },
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power3.out"
        });
    });

    // --------------------------------------------------------------------------
    //                            ACHIEVEMENT COUNTER                          
    // --------------------------------------------------------------------------
    const counters = document.querySelectorAll('.counter');
    counters.forEach(counter => {
        const updateCount = () => {
            const target = +counter.getAttribute('data-target');
            const count = +counter.innerText;
            const inc = target / 100;

            if (count < target) {
                counter.innerText = Math.ceil(count + inc);
                setTimeout(updateCount, 20);
            } else {
                counter.innerText = target;
            }
        };

        ScrollTrigger.create({
            trigger: counter,
            start: "top 95%",
            onEnter: updateCount
        });
    });

    // --------------------------------------------------------------------------
    //                            EMAILJS INTEGRATION                          
    // --------------------------------------------------------------------------
    const contactForm = document.getElementById('contact-form');
    const submitBtn = document.getElementById('submit-btn');
    const btnText = document.getElementById('btn-text');
    const loader = document.getElementById('loader');
    const formStatus = document.getElementById('form-status');

    contactForm.addEventListener('submit', function(event) {
        event.preventDefault();

        // UI Feedback
        submitBtn.disabled = true;
        btnText.classList.add('hidden');
        loader.classList.remove('hidden');
        formStatus.classList.add('hidden');

        // Prepare email parameters
        const templateParams = {
            from_name: document.getElementById('first_name').value + ' ' + document.getElementById('last_name').value,
            user_email: document.getElementById('email').value,
            user_phone: document.getElementById('phone').value,
            message: document.getElementById('message').value
        };

        // Send mapping to your EmailJS Service
        emailjs.send('service_1gc4s4z', 'template_q172ipq', templateParams)
            .then(function() {
                // Success
                formStatus.textContent = "Message sent successfully! 🚀";
                formStatus.className = "form-status success";
                formStatus.classList.remove('hidden');
                contactForm.reset();
            }, function(error) {
                // Error
                console.error("EmailJS Error:", error);
                formStatus.textContent = "Oops! Something went wrong. Please try again later.";
                formStatus.className = "form-status error";
                formStatus.classList.remove('hidden');
            })
            .finally(() => {
                submitBtn.disabled = false;
                btnText.classList.remove('hidden');
                loader.classList.add('hidden');
            });
    });

    // --------------------------------------------------------------------------
    //                              MOBILE MENU                                
    // --------------------------------------------------------------------------
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    menuToggle.addEventListener('click', () => {
        // Simple toggle for mobile view (styles would handle the display)
        navMenu.classList.toggle('active');
        if (navMenu.classList.contains('active')) {
            navMenu.style.display = 'flex';
            navMenu.style.flexDirection = 'column';
            navMenu.style.position = 'absolute';
            navMenu.style.top = '80px';
            navMenu.style.left = '0';
            navMenu.style.width = '100%';
            navMenu.style.background = 'rgba(5, 8, 22, 0.95)';
            navMenu.style.padding = '2rem';
        } else {
            navMenu.style.display = 'none';
        }
    });

    // Close menu on link click
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            if (window.innerWidth <= 992) {
                navMenu.style.display = 'none';
            }
        });
    });

    // --------------------------------------------------------------------------
    //                            CV DOWNLOAD HANDLER                          
    // --------------------------------------------------------------------------
    const cvButtons = document.querySelectorAll('.cv-btn');
    cvButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            const fileUrl = this.getAttribute('href');
            
            // Check if file exists
            fetch(fileUrl, { method: 'HEAD' })
                .then(response => {
                    if (!response.ok) {
                        e.preventDefault();
                        alert("CV not available");
                    }
                })
                .catch(() => {
                    e.preventDefault();
                    alert("CV not available");
                });
        });
    });
});
