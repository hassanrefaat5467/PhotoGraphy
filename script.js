(function(){
  // ============================================
  // SLIDER FUNCTIONALITY
  // ============================================
  const track = document.getElementById('track');
  const slides = Array.from(track.children);
  const prev = document.getElementById('prev');
  const next = document.getElementById('next');
  const dotsWrap = document.getElementById('dots');
  let current = 0;
  const total = slides.length;
  let autoplayInterval = null;
  const AUTOPLAY_MS = 2000; // 2 seconds per slide

  function goTo(index){
    // Remove active class from current slide
    if (slides[current]) {
      slides[current].classList.remove('active');
    }
    
    current = (index + total) % total;
    track.style.transform = `translateX(-${current * 100}%)`;
    
    // Add active class to new current slide
    if (slides[current]) {
      slides[current].classList.add('active');
    }
    updateDots();
    
    // Debug log
    console.log(`Moving to slide ${current + 1} of ${total}`);
  }

  function prevSlide(){ goTo(current - 1); }
  function nextSlide(){ goTo(current + 1); }

  // Build dots
  for(let i=0;i<total;i++){
    const btn = document.createElement('button');
    btn.type='button';
    btn.setAttribute('role','tab');
    btn.setAttribute('aria-selected', i===0 ? 'true' : 'false');
    btn.setAttribute('aria-label', `Go to slide ${i + 1}`);
    btn.addEventListener('click',()=>{ goTo(i); resetAutoplay(); });
    dotsWrap.appendChild(btn);
  }

  function updateDots(){
    Array.from(dotsWrap.children).forEach((b,idx)=>b.setAttribute('aria-selected', idx===current?'true':'false'));
  }

  prev.addEventListener('click', ()=>{ prevSlide(); resetAutoplay(); });
  next.addEventListener('click', ()=>{ nextSlide(); resetAutoplay(); });

  // Keyboard support
  document.addEventListener('keydown',(e)=>{
    if(e.key === 'ArrowLeft') { prevSlide(); resetAutoplay(); }
    if(e.key === 'ArrowRight') { nextSlide(); resetAutoplay(); }
  });

  // Autoplay
  function startAutoplay(){ autoplayInterval = setInterval(()=> nextSlide(), AUTOPLAY_MS); }
  function resetAutoplay(){ clearInterval(autoplayInterval); startAutoplay(); }

  // Touch swipe for mobile
  let startX = null;
  let startY = null;
  
  track.addEventListener('touchstart', e=>{ 
    startX = e.touches[0].clientX;
    startY = e.touches[0].clientY;
  });
  
  track.addEventListener('touchmove', e=>{ 
    if(!startX || !startY) return;
    const dx = e.touches[0].clientX - startX;
    const dy = e.touches[0].clientY - startY;
    
    // Only trigger horizontal swipe if movement is primarily horizontal
    if(Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 50){
      if(dx > 0) prevSlide();
      else nextSlide();
      startX = null;
      startY = null;
      resetAutoplay();
    }
  });

  // Initialize
  slides[0].classList.add('active');
  goTo(0);
  
  // Preload next 2 images for smoother transitions
  function preloadNextImages() {
    const nextIndex = (current + 1) % total;
    const nextNextIndex = (current + 2) % total;
    
    if (slides[nextIndex]) {
      const nextImg = slides[nextIndex].querySelector('img');
      if (nextImg && nextImg.loading === 'lazy') {
        nextImg.loading = 'eager';
      }
    }
    
    if (slides[nextNextIndex]) {
      const nextNextImg = slides[nextNextIndex].querySelector('img');
      if (nextNextImg && nextNextImg.loading === 'lazy') {
        nextNextImg.loading = 'eager';
      }
    }
  }
  
  // Preload on init and after each slide change
  preloadNextImages();
  
  // Add event listener to preload on slide change
  const originalGoTo = goTo;
  goTo = function(index) {
    originalGoTo(index);
    setTimeout(preloadNextImages, 100);
  };
  
  startAutoplay();

  // Pause autoplay when slider is not visible
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        startAutoplay();
      } else {
        clearInterval(autoplayInterval);
      }
    });
  });
  observer.observe(document.getElementById('slider'));

  // ============================================
  // SMOOTH SCROLL FOR NAVIGATION LINKS
  // ============================================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if(target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });

  // ============================================
  // INTERSECTION OBSERVER FOR FADE-IN ANIMATIONS
  // ============================================
  const fadeInObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        fadeInObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  document.querySelectorAll('.fade-in').forEach(el => {
    fadeInObserver.observe(el);
  });

  // ============================================
  // NAVBAR SCROLL EFFECT
  // ============================================
  let lastScroll = 0;
  const navbar = document.querySelector('.navbar');
  
  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
      navbar.style.boxShadow = '0 10px 40px rgba(0, 0, 0, 0.4)';
    } else {
      navbar.style.boxShadow = '0 8px 32px rgba(0, 0, 0, 0.2)';
    }
    
    lastScroll = currentScroll;
  });

  // ============================================
  // BOOTSTRAP TOOLTIPS INITIALIZATION
  // ============================================
  const tooltipTriggerList = document.querySelectorAll('[data-bs-toggle="tooltip"]');
  const tooltipList = [...tooltipTriggerList].map(tooltipTriggerEl => new bootstrap.Tooltip(tooltipTriggerEl));

  // ============================================
  // PRELOAD IMAGES FOR SMOOTHER EXPERIENCE
  // ============================================
  slides.forEach(slide => {
    const img = slide.querySelector('img');
    if(img && img.dataset.src) {
      img.src = img.dataset.src;
    }
  });

  // ============================================
  // ADD CURSOR EFFECT TO SLIDER (OPTIONAL)
  // ============================================
  const slider = document.getElementById('slider');
  slider.style.cursor = 'grab';
  
  slider.addEventListener('mousedown', () => {
    slider.style.cursor = 'grabbing';
  });
  
  slider.addEventListener('mouseup', () => {
    slider.style.cursor = 'grab';
  });

  // ============================================
  // PERFORMANCE: REDUCE ANIMATIONS ON MOBILE
  // ============================================
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.querySelectorAll('*').forEach(el => {
      el.style.animation = 'none';
      el.style.transition = 'none';
    });
  }

  console.log('🎨 Powerful photographer landing page loaded successfully!');
})();