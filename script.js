/*
 * Pulse Gym Mowa - Interactive JavaScript Controller
 * Handles animations, responsive navigation, filter states, and instant WhatsApp integration pathways.
 */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize Lucide icons
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }

  // DOM Elements
  const header = document.getElementById('nav-header');
  const menuToggle = document.getElementById('menu-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');
  const galleryFilterBtns = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');
  const enquiryForm = document.getElementById('enquiry-form');

  // WhatsApp core configurations
  const gymWhatsAppNumber = "919302972999"; // International format for wa.me link

  /* 1. Mobile Menu Toggle Controller */
  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.contains('open');
      if (isOpen) {
        navMenu.classList.remove('open');
        menuToggle.classList.remove('open');
      } else {
        navMenu.classList.add('open');
        menuToggle.classList.add('open');
      }
    });

    // Close menu when clicking a link
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        menuToggle.classList.remove('open');
      });
    });
  }

  /* 2. Sticky Scroll Header Transformation */
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  /* 3. Intersection Observer for Active Link Coloring */
  const sectionObserverOptions = {
    root: null,
    threshold: 0.25, // Activate when 25% of section is visible
    rootMargin: "-80px 0px 0px 0px" // Subtract navbar height
  };

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  }, sectionObserverOptions);

  // Bind sections to observer
  const sections = document.querySelectorAll('section[id]');
  sections.forEach(sec => sectionObserver.observe(sec));

  /* 4. Scroll-Reveal Viewport Animation triggers */
  const revealObserverOptions = {
    root: null,
    threshold: 0.1, // Trigger when 10% of element is in view
    rootMargin: "0px 0px -50px 0px"
  };

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        
        // If it features numeric stats, trigger counter animation
        if (entry.target.querySelector('[data-count]') || entry.target.hasAttribute('data-count')) {
          triggerCardCounters(entry.target);
        }
        
        // Elements only need to be revealed once
        revealObserver.unobserve(entry.target);
      }
    });
  }, revealObserverOptions);

  const revealElements = document.querySelectorAll('.reveal-fade, .reveal-slide-up');
  revealElements.forEach(el => revealObserver.observe(el));


  /* 5. Numeric Stats Counting Animation */
  function triggerCardCounters(parentElement) {
    const counters = parentElement.querySelectorAll('[data-count]');
    const selfCounter = parentElement.hasAttribute('data-count') ? [parentElement] : [];
    const allCounters = [...counters, ...selfCounter];

    allCounters.forEach(counter => {
      const target = parseInt(counter.getAttribute('data-count'), 10);
      if (isNaN(target)) return;

      let current = 0;
      const duration = 1200; // Total run length in ms
      const stepTime = Math.max(Math.floor(duration / target), 15);
      
      const timer = setInterval(() => {
        current += 1;
        if (current >= target) {
          counter.textContent = target + "+";
          clearInterval(timer);
        } else {
          counter.textContent = current;
        }
      }, stepTime);
    });
  }


  /* 6. Gallery Category Filtering Engine */
  if (galleryFilterBtns.length > 0 && galleryItems.length > 0) {
    galleryFilterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        // Toggle active design class
        galleryFilterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filterValue = btn.getAttribute('data-filter');

        galleryItems.forEach(item => {
          const category = item.getAttribute('data-category');
          
          if (filterValue === 'all' || category === filterValue) {
            item.classList.remove('hide');
            // Adding a small visual fade-in transition
            item.style.opacity = '0';
            setTimeout(() => {
              item.style.opacity = '1';
              item.style.transition = 'opacity var(--transition-smooth)';
            }, 50);
          } else {
            item.classList.add('hide');
          }
        });
      });
    });
  }


  /* 7. Membership Pricing Plan WhatsApp Link Prepopulation */
  const planButtons = document.querySelectorAll('.plan-enquire-btn');
  planButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const planName = btn.getAttribute('data-plan');
      const textMessage = `Hi, I am interested in joining Pulse Gym Mowa on the ${planName} plan. Please share the membership duration options and pricing details.`;
      const encodedMsg = encodeURIComponent(textMessage);
      const waLink = `https://wa.me/${gymWhatsAppNumber}?text=${encodedMsg}`;
      window.open(waLink, '_blank');
    });
  });


  /* 8. Active Offers WhatsApp Link Prepopulation */
  const offerButtons = document.querySelectorAll('.offer-btn');
  offerButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const offerName = btn.getAttribute('data-offer');
      const textMessage = `Hi! I saw the active promotional offer "${offerName}" on your Pulse Gym Mowa website. Can you please share details on how I can claim this?`;
      const encodedMsg = encodeURIComponent(textMessage);
      const waLink = `https://wa.me/${gymWhatsAppNumber}?text=${encodedMsg}`;
      window.open(waLink, '_blank');
    });
  });


  /* 9. Interactive Contact Form Submission WhatsApp Link Prepopulation */
  if (enquiryForm) {
    enquiryForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const name = document.getElementById('usr-name').value.trim();
      const phone = document.getElementById('usr-phone').value.trim();
      const goal = document.getElementById('usr-goal').value;
      const additionalMsg = document.getElementById('usr-msg').value.trim();

      // Simple construction of high-energy structured WhatsApp message
      let messageBody = `*Pulse Gym Mowa - Website Enquiry*\n\n`;
      messageBody += `*Name:* ${name}\n`;
      messageBody += `*Contact Number:* ${phone}\n`;
      messageBody += `*Selected Target/Goal:* ${goal}\n`;
      
      if (additionalMsg) {
        messageBody += `*Guideline / Questions:* ${additionalMsg}\n`;
      }
      
      messageBody += `\n_Please share active timings, enrollment procedures, and rates._`;

      const encodedMsg = encodeURIComponent(messageBody);
      const waURL = `https://wa.me/${gymWhatsAppNumber}?text=${encodedMsg}`;
      
      // Open in a new tab
      window.open(waURL, '_blank');
    });
  }
});
