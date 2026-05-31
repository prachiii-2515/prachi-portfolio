document.addEventListener('DOMContentLoaded', () => {
    // ---------------------------------------------------------
    // THEME SWITCHER
    // ---------------------------------------------------------
    const themeBtn = document.getElementById('theme-btn');
    const body = document.body;
    
    // Load stored theme or default to dark-theme
    const currentTheme = localStorage.getItem('theme') || 'dark';
    if (currentTheme === 'dark') {
        body.classList.add('dark-theme');
    } else {
        body.classList.remove('dark-theme');
    }
    
    themeBtn.addEventListener('click', () => {
        body.classList.toggle('dark-theme');
        const theme = body.classList.contains('dark-theme') ? 'dark' : 'light';
        localStorage.setItem('theme', theme);
    });

    // ---------------------------------------------------------
    // STICKY HEADER & NAV ACTIVE LINKS
    // ---------------------------------------------------------
    const header = document.getElementById('main-header');
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    window.addEventListener('scroll', () => {
        // Sticky Header
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        // Active Link Highlighting
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= (sectionTop - 150)) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').slice(1) === current) {
                link.classList.add('active');
            }
        });
    });

    // ---------------------------------------------------------
    // MOBILE NAV MENU TOGGLE
    // ---------------------------------------------------------
    const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
    const navMenu = document.getElementById('nav-menu');
    
    mobileMenuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        const icon = mobileMenuToggle.querySelector('i');
        if (navMenu.classList.contains('active')) {
            icon.classList.remove('fa-bars-staggered');
            icon.classList.add('fa-xmark');
        } else {
            icon.classList.remove('fa-xmark');
            icon.classList.add('fa-bars-staggered');
        }
    });

    // Close mobile menu on link click
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            const icon = mobileMenuToggle.querySelector('i');
            icon.classList.remove('fa-xmark');
            icon.classList.add('fa-bars-staggered');
        });
    });

    // ---------------------------------------------------------
    // HERO TYPEWRITER ANIMATION
    // ---------------------------------------------------------
    const typewriter = document.getElementById('typewriter');
    const roles = [
        'Aspiring Software Engineer',
        'MCA Student @ Panjab University',
        'Java & Python Developer',
        'Full-Stack Developer'
    ];
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typeDelay = 100;
    
    function typeEffect() {
        const currentRole = roles[roleIndex];
        
        if (isDeleting) {
            typewriter.textContent = currentRole.substring(0, charIndex - 1);
            charIndex--;
            typeDelay = 50;
        } else {
            typewriter.textContent = currentRole.substring(0, charIndex + 1);
            charIndex++;
            typeDelay = 150;
        }
        
        if (!isDeleting && charIndex === currentRole.length) {
            isDeleting = true;
            typeDelay = 2000; // Pause at full word
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            typeDelay = 500; // Pause before next word
        }
        
        setTimeout(typeEffect, typeDelay);
    }
    
    // Start animation
    typeEffect();

    // ---------------------------------------------------------
    // PROJECTS SECTION FILTER
    // ---------------------------------------------------------
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Set active button style
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            const filterValue = button.getAttribute('data-filter');
            
            projectCards.forEach(card => {
                const category = card.getAttribute('data-category');
                
                if (filterValue === 'all' || category === filterValue) {
                    card.style.display = 'flex';
                    // Trigger a tiny animation refresh
                    card.style.opacity = '0';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transition = 'opacity 0.4s ease';
                    }, 50);
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    // ---------------------------------------------------------
    // CONTACT FORM HANDLING
    // ---------------------------------------------------------
    const contactForm = document.getElementById('portfolio-contact-form');
    const formFeedback = document.getElementById('form-feedback');
    
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalBtnText = submitBtn.textContent;
        
        // Disable and show sending state
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Sending...';
        
        // Simulate email API roundtrip
        setTimeout(() => {
            contactForm.reset();
            submitBtn.disabled = false;
            submitBtn.textContent = originalBtnText;
            
            // Show Feedback
            formFeedback.classList.remove('hidden');
            setTimeout(() => {
                formFeedback.classList.add('hidden');
            }, 6000);
        }, 1500);
    });

    // ---------------------------------------------------------
    // INTERACTIVE PROJECT CONCEPT MODAL
    // ---------------------------------------------------------
    const modal = document.getElementById('concept-modal');
    const modalTitle = document.getElementById('modal-title');
    const modalContent = document.getElementById('modal-content');
    const modalCloseBtn = document.getElementById('modal-close-btn');
    const modalOverlay = document.getElementById('modal-overlay');
    const demoTriggers = document.querySelectorAll('.demo-trigger');
    
    // Project specifications for visual concepts
    const projectConcepts = {
        'Chat Server': {
            title: 'Chat Server Architecture',
            content: `
                <div class="modal-item-title">System Architecture:</div>
                <p>Designed on a client-server socket framework. The central controller handles port binding and launches distinct client connection handles on separate subprocess execution threads.</p>
                <div class="modal-item-title">Multithreaded Connection Handling:</div>
                <p>Ensures that socket block inputs from client <b>A</b> do not latency block delivery to client <b>B</b>. Uses concurrent safe streams for user rosters.</p>
                <div class="modal-item-title">Socket Protocol Pipeline:</div>
                <pre style="background: var(--bg-tertiary); padding: 12px; border-radius: var(--border-radius-sm); font-size: 0.8rem; overflow-x: auto; margin-bottom: 16px;">
Client Send -> TCP Handshake -> Port Listen -> Thread Spawn -> Message Broadcast</pre>
            `
        },
        'Job Portal': {
            title: 'Job Portal Data Architecture',
            content: `
                <div class="modal-item-title">Relational Database Schemas:</div>
                <p>SQLite models matching Applicants to active Job Openings through transactional Application bridges. Built-in security layers prevent concurrent form manipulation.</p>
                <div class="modal-item-title">User Role Access Control:</div>
                <p>Custom decorators restrict recruiter editing endpoints while keeping general job searches public to unauthenticated web requests.</p>
                <div class="modal-item-title">API Response Schema:</div>
                <pre style="background: var(--bg-tertiary); padding: 12px; border-radius: var(--border-radius-sm); font-size: 0.8rem; overflow-x: auto; margin-bottom: 16px;">
GET /api/jobs/ -> Database Query -> Serialize -> JSON Stream -> Client List View</pre>
            `
        },
        'Online Shopping System': {
            title: 'E-Commerce MVC Framework',
            content: `
                <div class="modal-item-title">JSP & Servlets MVC:</div>
                <p>Servlets handle controller queries, routing incoming cart updates to Java Beans, while JSP handles visual page generation. Data states are verified against Microsoft SQL Server database locks.</p>
                <div class="modal-item-title">Transaction Handling:</div>
                <p>Implemented ACID-compliant SQL statements preventing stock deduction anomalies during peak checkout requests.</p>
                <div class="modal-item-title">Controller Flow:</div>
                <pre style="background: var(--bg-tertiary); padding: 12px; border-radius: var(--border-radius-sm); font-size: 0.8rem; overflow-x: auto; margin-bottom: 16px;">
Add to Cart -> ShoppingServlet (POST) -> Session Update -> SQL Deduct -> JSP Redirect</pre>
            `
        },
        'Social Networking Website': {
            title: 'Social Portal Routing',
            content: `
                <div class="modal-item-title">PHP Controllers & Session Handlers:</div>
                <p>Custom authentication checks verifying user login states on every post submission. Prevents Cross-Site Scripting (XSS) through sanitized database insert binds.</p>
                <div class="modal-item-title">Interactive Friend Connections:</div>
                <p>Relational table structure tracking bidirectional link requests (Pending, Accepted, Blocked) to dynamically filter active post feeds.</p>
                <div class="modal-item-title">AJAX Feeds:</div>
                <pre style="background: var(--bg-tertiary); padding: 12px; border-radius: var(--border-radius-sm); font-size: 0.8rem; overflow-x: auto; margin-bottom: 16px;">
Post Submit -> AJAX -> MySQL Insert -> Fetch Feed -> Append Element (No Reload)</pre>
            `
        }
    };
    
    function openModal(projectName) {
        const concept = projectConcepts[projectName];
        if (concept) {
            modalTitle.textContent = concept.title;
            modalContent.innerHTML = concept.content;
            modal.classList.add('open');
            body.style.overflow = 'hidden'; // Lock scroll
        }
    }
    
    function closeModal() {
        modal.classList.remove('open');
        body.style.overflow = 'auto'; // Unlock scroll
    }
    
    demoTriggers.forEach(trigger => {
        trigger.addEventListener('click', (e) => {
            e.preventDefault();
            // Find closest project title
            const card = trigger.closest('.project-card');
            const title = card.querySelector('h3').textContent;
            openModal(title);
        });
    });
    
    modalCloseBtn.addEventListener('click', closeModal);
    modalOverlay.addEventListener('click', closeModal);
    
    // Close modal on ESC key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('open')) {
            closeModal();
        }
    });

    // ---------------------------------------------------------
    // SCROLL REVEAL ANIMATIONS
    // ---------------------------------------------------------
    const revealElements = document.querySelectorAll('.reveal');
    
    const revealOnScroll = () => {
        const triggerBottom = (window.innerHeight / 5) * 4;
        
        revealElements.forEach(el => {
            const elTop = el.getBoundingClientRect().top;
            
            if (elTop < triggerBottom) {
                el.classList.add('active');
            }
        });
    };
    
    // Initial run in case elements are already visible
    revealOnScroll();
    window.addEventListener('scroll', revealOnScroll);
});
