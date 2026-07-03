/**
 * Desh Gym & Fitness - Premium Interactive Logic
 * Handles navigation, mobile menu, scroll animations, active link highlight,
 * video card controls, and gallery fullscreen lightbox with mobile touch swipe support.
 */

document.addEventListener('DOMContentLoaded', () => {
  initNavbarScroll();
  initMobileMenu();
  initScrollAnimations();
  initActiveLinkHighlight();
  initVideoCardPlay();
  initGalleryLightbox();
});

/**
 * Adds backdrop blur and borders to the navigation bar when scrolled.
 */
function initNavbarScroll() {
  const header = document.getElementById('site-header');
  
  const handleScroll = () => {
    if (window.scrollY > 30) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };

  handleScroll();
  window.addEventListener('scroll', handleScroll, { passive: true });
}

/**
 * Handles the mobile sidebar navigation panel toggle behavior.
 */
function initMobileMenu() {
  const menuToggle = document.getElementById('menu-toggle-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileLinks = mobileMenu.querySelectorAll('a');

  const toggleMenu = () => {
    const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', !isExpanded);
    menuToggle.classList.toggle('open');
    mobileMenu.classList.toggle('open');

    // Prevent body scrolling while menu is open
    document.body.style.overflow = isExpanded ? '' : 'hidden';
  };

  const closeMenu = () => {
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.classList.remove('open');
    mobileMenu.classList.remove('open');
    document.body.style.overflow = '';
  };

  menuToggle.addEventListener('click', toggleMenu);
  
  mobileLinks.forEach(link => {
    link.addEventListener('click', closeMenu);
  });
}

/**
 * Handles scroll trigger animations using modern high-performance IntersectionObserver.
 */
function initScrollAnimations() {
  const animationElements = document.querySelectorAll(
    '.fade-in, .fade-in-up, .scroll-reveal-up, .scroll-reveal-left, .scroll-reveal-right'
  );

  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -8% 0px',
    threshold: 0.1
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  animationElements.forEach(element => {
    observer.observe(element);
  });
}

/**
 * Dynamically highlights the current active section in the desktop header nav.
 */
function initActiveLinkHighlight() {
  const sections = document.querySelectorAll('section, header');
  const navLinks = document.querySelectorAll('.desktop-nav .nav-links a');

  const handleActiveHighlight = () => {
    let scrollPosition = window.scrollY + 200;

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
  };

  window.addEventListener('scroll', handleActiveHighlight, { passive: true });
}

/**
 * Handles the custom play/pause overlay for the video card.
 */
function initVideoCardPlay() {
  const videoCard = document.getElementById('video-card-container');
  if (!videoCard) return;

  const video = document.getElementById('gym-walkthrough-video');
  const playOverlay = document.getElementById('video-control-overlay');

  const togglePlay = () => {
    if (video.paused) {
      video.play();
      videoCard.classList.add('playing');
    } else {
      video.pause();
      videoCard.classList.remove('playing');
    }
  };

  playOverlay.addEventListener('click', togglePlay);
  video.addEventListener('click', togglePlay);

  // If user plays using browser native overlay elements, ensure class syncs
  video.addEventListener('play', () => {
    videoCard.classList.add('playing');
  });
  video.addEventListener('pause', () => {
    videoCard.classList.remove('playing');
  });
}

/**
 * Fullscreen Gallery Lightbox with keyboard triggers & mobile swipe gestures.
 */
function initGalleryLightbox() {
  const lightbox = document.getElementById('lightbox');
  if (!lightbox) return;

  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  
  const closeBtn = document.getElementById('lightbox-close-btn');
  const prevBtn = document.getElementById('lightbox-prev-btn');
  const nextBtn = document.getElementById('lightbox-next-btn');
  
  const galleryItems = document.querySelectorAll('.gallery-item');
  const imagesArray = [];
  let currentIndex = 0;

  // Build array of image references
  galleryItems.forEach((item, index) => {
    const img = item.querySelector('.gallery-img');
    const captionText = item.getAttribute('data-caption') || '';
    imagesArray.push({
      src: img.getAttribute('src'),
      caption: captionText
    });

    item.addEventListener('click', () => {
      currentIndex = index;
      openLightbox();
    });
  });

  const openLightbox = () => {
    updateLightboxContent();
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden'; // Lock background scroll
  };

  const closeLightbox = () => {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  const updateLightboxContent = () => {
    const currentImg = imagesArray[currentIndex];
    lightboxImg.setAttribute('src', currentImg.src);
    lightboxCaption.textContent = currentImg.caption;
  };

  const showNext = () => {
    currentIndex = (currentIndex + 1) % imagesArray.length;
    updateLightboxContent();
  };

  const showPrev = () => {
    currentIndex = (currentIndex - 1 + imagesArray.length) % imagesArray.length;
    updateLightboxContent();
  };

  // Event Listeners
  closeBtn.addEventListener('click', closeLightbox);
  nextBtn.addEventListener('click', showNext);
  prevBtn.addEventListener('click', showPrev);

  // Close when clicking empty space
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox || e.target === lightbox.querySelector('.lightbox-content')) {
      closeLightbox();
    }
  });

  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('open')) return;

    if (e.key === 'Escape') {
      closeLightbox();
    } else if (e.key === 'ArrowRight') {
      showNext();
    } else if (e.key === 'ArrowLeft') {
      showPrev();
    }
  });

  // Touch Swipe Gesture Events
  let touchStartX = 0;
  let touchEndX = 0;

  lightbox.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  lightbox.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipeGesture();
  }, { passive: true });

  const handleSwipeGesture = () => {
    const swipeThreshold = 50; // min distance in px
    const diff = touchStartX - touchEndX;

    if (Math.abs(diff) > swipeThreshold) {
      if (diff > 0) {
        // Swiped Left -> Show Next
        showNext();
      } else {
        // Swiped Right -> Show Prev
        showPrev();
      }
    }
  };
}
