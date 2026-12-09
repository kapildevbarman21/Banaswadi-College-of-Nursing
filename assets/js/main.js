/**
 * Banaswadi College of Nursing - Main JavaScript
 * Interactive Features inspired by Kristu Jayanti University Portal
 */

document.addEventListener('DOMContentLoaded', () => {
  initStickyHeader();
  initHeroCarousel();
  initHeroTextRotator();
  initStatsCounters();
  initProgramFilters();
  initGalleryFilters();
  initModals();
  initMobileDrawer();
  initScrollTop();
  initSearch();
  initInfiniteSlider();
  initSmoothScroll();
  initScrollProgress();
  initScrollReveal();
  initHallmarksMotion();
  initPinReviewsDeck();
  initAccredWheel();
});

/* ==========================================================================
   1. STICKY HEADER
   ========================================================================== */
function initStickyHeader() {
  const header = document.querySelector('.main-header');
  if (!header) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }, { passive: true });
}

/* ==========================================================================
   2. HERO CAROUSEL
   ========================================================================== */
function initHeroCarousel() {
  const slides = document.querySelectorAll('.hero-slide');
  const dots = document.querySelectorAll('.carousel-dots .dot');
  const prevBtn = document.querySelector('.carousel-prev');
  const nextBtn = document.querySelector('.carousel-next');

  if (!slides.length) return;

  let currentSlide = 0;
  let slideInterval = null;
  const slideDuration = 6000;

  function showSlide(index) {
    slides.forEach((slide, i) => {
      slide.classList.toggle('active', i === index);
    });
    dots.forEach((dot, i) => {
      dot.classList.toggle('active', i === index);
    });
    currentSlide = index;
  }

  function nextSlide() {
    let next = (currentSlide + 1) % slides.length;
    showSlide(next);
  }

  function prevSlide() {
    let prev = (currentSlide - 1 + slides.length) % slides.length;
    showSlide(prev);
  }

  function startAutoPlay() {
    stopAutoPlay();
    slideInterval = setInterval(nextSlide, slideDuration);
  }

  function stopAutoPlay() {
    if (slideInterval) clearInterval(slideInterval);
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      nextSlide();
      startAutoPlay();
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      prevSlide();
      startAutoPlay();
    });
  }

  dots.forEach((dot, idx) => {
    dot.addEventListener('click', () => {
      showSlide(idx);
      startAutoPlay();
    });
  });

  const heroSection = document.querySelector('.hero-slider-section');
  if (heroSection) {
    heroSection.addEventListener('mouseenter', stopAutoPlay);
    heroSection.addEventListener('mouseleave', startAutoPlay);
  }

  startAutoPlay();
}

/* ==========================================================================
   3. ANIMATED NUMBER COUNTERS & 3D INTERACTIVE CARDS
   ========================================================================== */
function initStatsCounters() {
  const cards = document.querySelectorAll('.stat-card');
  const counters = document.querySelectorAll('.stat-number');
  const statsSection = document.querySelector('.stats-counter-section');
  if (!counters.length) return;

  let hasAnimated = false;

  function startAnimation() {
    if (hasAnimated) return;
    hasAnimated = true;

    // 1. Staggered reveal of stats cards
    cards.forEach((card, idx) => {
      setTimeout(() => {
        card.classList.add('stat-revealed');
      }, idx * 120);
    });

    // 2. High-precision eased counter animation
    counters.forEach((counter, idx) => {
      const target = parseFloat(counter.getAttribute('data-target') || '0');
      const isDecimal = counter.getAttribute('data-decimal') === 'true';
      const duration = 2000;
      const startTime = performance.now() + (idx * 80);

      function updateCounter(currentTime) {
        if (currentTime < startTime) {
          requestAnimationFrame(updateCounter);
          return;
        }

        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        // Exponential ease out for smooth deceleration
        const easeProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
        
        const currentVal = isDecimal 
          ? (easeProgress * target).toFixed(1)
          : Math.floor(easeProgress * target);

        counter.textContent = currentVal;

        if (progress < 1) {
          requestAnimationFrame(updateCounter);
        } else {
          counter.textContent = isDecimal ? target.toFixed(1) : target;
          // Subtle pulse celebration on complete
          const suffix = counter.nextElementSibling;
          if (suffix && suffix.classList.contains('stat-suffix')) {
            suffix.style.transform = 'scale(1.22) rotate(5deg)';
            setTimeout(() => { suffix.style.transform = ''; }, 350);
          }
        }
      }

      requestAnimationFrame(updateCounter);
    });
  }

  // Fast facts column click interaction
  const fastFactsCols = document.querySelectorAll('.fast-facts-column');
  fastFactsCols.forEach(col => {
    col.addEventListener('click', () => {
      fastFactsCols.forEach(c => c.classList.remove('is-active'));
      col.classList.add('is-active');
    });
  });

  // Observe scroll into view
  if ('IntersectionObserver' in window && statsSection) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          startAnimation();
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.18 });

    observer.observe(statsSection);
  } else {
    startAnimation();
  }

  // 3. Desktop 3D perspective tilt & specular glare
  if (window.matchMedia('(pointer: fine)').matches) {
    cards.forEach(card => {
      const glare = card.querySelector('.stat-card-glare');
      card.addEventListener('pointermove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = ((y - centerY) / centerY) * -6;
        const rotateY = ((x - centerX) / centerX) * 6;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-8px) scale3d(1.02, 1.02, 1.02)`;
        if (glare) {
          glare.style.setProperty('--mouse-x', `${(x / rect.width * 100).toFixed(1)}%`);
          glare.style.setProperty('--mouse-y', `${(y / rect.height * 100).toFixed(1)}%`);
        }
      });

      card.addEventListener('pointerleave', () => {
        card.style.transform = '';
      });
    });
  }
}

/* ==========================================================================
   4. OXFORD-STYLE ACADEMIC DIRECTORY ACCORDION & COURSE INTERACTIONS
   ========================================================================== */
window.selectOxfordDept = function(deptKey) {
  const allRows = document.querySelectorAll('.oxford-dept-row');
  allRows.forEach(row => {
    if (row.getAttribute('data-dept') === deptKey) {
      row.classList.add('active');
    } else {
      row.classList.remove('active');
    }
  });
};

const OXFORD_COURSE_SPECIALIZATIONS = {
  'nursing:3': [
    'Medical Surgical Nursing',
    'Obstetrics and Gynaecology (OBG) Nursing',
    'Child Health (Paediatric) Nursing',
    'Psychiatric (Mental Health) Nursing',
    'Community Health Nursing'
  ],
  'mba:0': [
    'Finance / HR / Marketing (Dual)',
    'Business Analytics & Data Science',
    'Logistics & Supply Chain Management',
    'Aviation & Airport Management'
  ],
  'management:0': [
    'BBA (General)',
    'Aviation Management',
    'Digital Marketing',
    'Data Analysis',
    'Ecommerce',
    'Logistics'
  ],
  'management:1': [
    'BCA (General)',
    'Artificial Intelligence (AI)',
    'Data Analytics',
    'Ethical Hacking',
    'Cyber Security',
    'Digital Marketing',
    'Cloud Computing',
    'Python'
  ],
  'management:2': [
    'B.Com (General)',
    'Logistic & Supply Chain',
    'ACCA',
    'CMA',
    'Digital Marketing',
    'Digital Transformation',
    'Ecommerce'
  ],
  'puc:0': [
    'PCMC (Physics, Chemistry, Mathematics, Computer Science)',
    'PCMB (Physics, Chemistry, Mathematics, Biology)'
  ],
  'puc:1': [
    'PCMC (Physics, Chemistry, Mathematics, Computer Science)',
    'PCMB (Physics, Chemistry, Mathematics, Biology)'
  ]
};

function configureAdmissionModalForCourse(courseTitle, deptTitle, specializations) {
  const heading = document.getElementById('admissionModalHeading');
  const subtitle = document.getElementById('admissionModalSubtitle');
  const selectGroup = document.getElementById('admissionCourseSelectGroup');
  const courseSelect = document.getElementById('admissionCourseSelect');
  const lockedGroup = document.getElementById('admissionLockedCourseGroup');
  const lockedText = document.getElementById('admissionLockedCourseText');
  const lockedInput = document.getElementById('admissionLockedCourseInput');
  const specGroup = document.getElementById('admissionSpecializationGroup');
  const specSelect = document.getElementById('admissionSpecializationSelect');

  if (!selectGroup || !courseSelect || !lockedGroup || !lockedInput) return;

  if (heading) heading.textContent = 'Course Inquiry';
  if (subtitle) {
    subtitle.textContent = deptTitle
      ? `${deptTitle} — share your details and our team will reach out.`
      : 'Share your details and our admissions team will reach out.';
  }

  // Hide the full course dropdown and show the locked selected course
  selectGroup.style.display = 'none';
  courseSelect.disabled = true;
  courseSelect.required = false;

  lockedGroup.style.display = 'block';
  if (lockedText) lockedText.textContent = courseTitle;
  lockedInput.disabled = false;
  lockedInput.value = courseTitle;

  // Show specializations only if this course has any
  if (specGroup && specSelect) {
    specSelect.innerHTML = '<option value="">-- Choose Specialization --</option>';
    if (Array.isArray(specializations) && specializations.length > 0) {
      specializations.forEach(spec => {
        const opt = document.createElement('option');
        opt.value = spec;
        opt.textContent = spec;
        specSelect.appendChild(opt);
      });
      specGroup.style.display = 'block';
      specSelect.disabled = false;
      specSelect.required = true;
    } else {
      specGroup.style.display = 'none';
      specSelect.disabled = true;
      specSelect.required = false;
      specSelect.value = '';
    }
  }
}

function resetAdmissionModalCourseMode() {
  const heading = document.getElementById('admissionModalHeading');
  const subtitle = document.getElementById('admissionModalSubtitle');
  const selectGroup = document.getElementById('admissionCourseSelectGroup');
  const courseSelect = document.getElementById('admissionCourseSelect');
  const lockedGroup = document.getElementById('admissionLockedCourseGroup');
  const lockedText = document.getElementById('admissionLockedCourseText');
  const lockedInput = document.getElementById('admissionLockedCourseInput');
  const specGroup = document.getElementById('admissionSpecializationGroup');
  const specSelect = document.getElementById('admissionSpecializationSelect');

  if (heading) heading.textContent = 'Admission Inquiry';
  if (subtitle) {
    subtitle.textContent = 'Share your details and our admissions counselor will reach out.';
  }

  if (selectGroup && courseSelect) {
    selectGroup.style.display = '';
    courseSelect.disabled = false;
    courseSelect.required = true;
  }

  if (lockedGroup && lockedInput) {
    lockedGroup.style.display = 'none';
    if (lockedText) lockedText.textContent = '';
    lockedInput.disabled = true;
    lockedInput.value = '';
  }

  if (specGroup && specSelect) {
    specGroup.style.display = 'none';
    specSelect.disabled = true;
    specSelect.required = false;
    specSelect.innerHTML = '<option value="">-- Choose Specialization --</option>';
  }
}

window.openOxfordCourseModal = function(deptKey, courseIndex) {
  const deptRow = document.querySelector(`.oxford-dept-row[data-dept="${deptKey}"]`);
  let courseTitle = '';
  let deptTitle = '';
  if (deptRow) {
    const deptHeader = deptRow.querySelector('.oxford-dept-active-name, .oxford-dept-title');
    if (deptHeader) deptTitle = deptHeader.innerText.trim();
    const items = deptRow.querySelectorAll('.oxford-course-item');
    if (items[courseIndex]) {
      const titleSpan = items[courseIndex].querySelector('.oxford-course-name');
      if (titleSpan) courseTitle = titleSpan.innerText.trim();
    }
  }

  const specializations = OXFORD_COURSE_SPECIALIZATIONS[`${deptKey}:${courseIndex}`] || [];

  if (typeof openModal === 'function') {
    openModal('admissionModal', {
      courseTitle,
      deptTitle,
      specializations
    });
  }
};

window.toggleDeptAccordion = function(deptKey) {
  selectOxfordDept(deptKey);
};

window.toggleCourseDrawer = function() {};

function initProgramFilters() {
  const filterBtns = document.querySelectorAll('.programs-filter-tabs .filter-btn');
  const cards = document.querySelectorAll('.programs-grid .program-card');

  if (!filterBtns.length || !cards.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      if (btn.classList.contains('active')) return;

      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');
      cards.forEach(card => {
        const category = card.getAttribute('data-category');
        const match = (filter === 'all' || category === filter);
        card.style.display = match ? 'flex' : 'none';
      });
    });
  });
}

/* ==========================================================================
   4A-1. INTERACTIVE FEE BREAKDOWN DRAWERS & MODAL TAB NAVIGATION
   ========================================================================== */
window.toggleFeeDrawer = function(button) {
  const card = button.closest('.program-card');
  if (!card) return;
  const drawer = card.querySelector('.program-fee-drawer');
  if (!drawer) return;

  const isOpen = drawer.classList.contains('open');
  if (isOpen) {
    drawer.classList.remove('open');
    button.classList.remove('active');
  } else {
    drawer.classList.add('open');
    button.classList.add('active');
  }
};

window.switchFeeTab = function(tabName, btnElement) {
  const modal = document.getElementById('feeScheduleModal');
  if (!modal) return;

  const tabBtns = modal.querySelectorAll('.fee-tab-btn');
  const panes = modal.querySelectorAll('.fee-tab-pane');

  tabBtns.forEach(btn => btn.classList.remove('active'));
  panes.forEach(pane => pane.classList.remove('active'));

  if (btnElement) btnElement.classList.add('active');
  const targetPane = document.getElementById(`fee-tab-${tabName}`);
  if (targetPane) targetPane.classList.add('active');
};

/* ==========================================================================
   4B. PROGRAMS MOTION (3D Tilt Turned Off Per User Request)
   ========================================================================== */
function initProgram3DTilt() {
  // 3D tilt and specular glare motion engine disabled per user request
}

/* ==========================================================================
   5. GALLERY FILTERS & LIGHTBOX
   ========================================================================== */
function initGalleryFilters() {
  const tabs = document.querySelectorAll('.gallery-tab-btn');
  const items = document.querySelectorAll('.gallery-item');

  if (!tabs.length || !items.length) return;

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const filter = tab.getAttribute('data-filter');

      items.forEach(item => {
        const cat = item.getAttribute('data-category');
        if (filter === 'all' || cat === filter) {
          item.style.display = 'block';
          item.classList.add('animate-fade-in');
        } else {
          item.style.display = 'none';
          item.classList.remove('animate-fade-in');
        }
      });
    });
  });

  // Lightbox click
  items.forEach(item => {
    item.addEventListener('click', () => {
      const img = item.querySelector('img');
      const title = item.querySelector('h4')?.textContent || 'Campus Facility';
      if (img) {
        openLightbox(img.src, title);
      }
    });
  });
}

function openLightbox(imgSrc, title) {
  let lightbox = document.getElementById('imageLightboxModal');
  if (!lightbox) {
    lightbox = document.createElement('div');
    lightbox.id = 'imageLightboxModal';
    lightbox.className = 'modal-backdrop';
    lightbox.innerHTML = `
      <div class="modal-content-card" style="max-width:850px; padding:1.5rem; text-align:center;">
        <button class="btn-close-modal" onclick="closeModal('imageLightboxModal')"><i class="fa-solid fa-xmark"></i></button>
        <img id="lightboxImg" src="" style="width:100%; max-height:70vh; object-fit:contain; border-radius:var(--radius-md); margin-bottom:1rem;">
        <h3 id="lightboxTitle" style="color:var(--primary-navy);"></h3>
      </div>
    `;
    document.body.appendChild(lightbox);
  }
  document.getElementById('lightboxImg').src = imgSrc;
  document.getElementById('lightboxTitle').textContent = title;
  lightbox.classList.add('open');
}

/* ==========================================================================
   6. MODALS MANAGEMENT
   ========================================================================== */
function initModals() {
  // Triggers for Admission Modal
  document.querySelectorAll('[data-open-modal="admissionModal"]').forEach(el => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      openModal('admissionModal');
    });
  });

  // Triggers for Callback Modal
  document.querySelectorAll('[data-open-modal="callbackModal"]').forEach(el => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      openModal('callbackModal');
    });
  });

  // Delegated trigger for dynamically added or cloned elements (e.g. InfiniteSlider cards)
  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-open-modal]');
    if (trigger) {
      e.preventDefault();
      const modalId = trigger.getAttribute('data-open-modal');
      openModal(modalId);
    }
  });

  // Close when clicking backdrop
  document.querySelectorAll('.modal-backdrop').forEach(modal => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.classList.remove('open');
      }
    });
  });
}

window.openModal = function(modalId, options) {
  if (modalId === 'admissionModal') {
    if (options && options.courseTitle) {
      configureAdmissionModalForCourse(
        options.courseTitle,
        options.deptTitle || '',
        options.specializations || []
      );
    } else {
      resetAdmissionModalCourseMode();
    }
  }
  const modal = document.getElementById(modalId);
  if (modal) modal.classList.add('open');
};

window.closeModal = function(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) modal.classList.remove('open');
};

/* ==========================================================================
   7. MOBILE NAVIGATION DRAWER
   ========================================================================== */
function initMobileDrawer() {
  const openBtn = document.querySelector('.mobile-toggle');
  const drawer = document.querySelector('.mobile-nav-drawer');
  const backdrop = document.querySelector('.mobile-drawer-backdrop');
  const closeBtn = document.querySelector('.mobile-drawer-close');

  if (!openBtn || !drawer || !backdrop) return;

  function openDrawer() {
    drawer.classList.add('open');
    backdrop.classList.add('open');
  }

  function closeDrawer() {
    drawer.classList.remove('open');
    backdrop.classList.remove('open');
  }

  openBtn.addEventListener('click', openDrawer);
  if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
  backdrop.addEventListener('click', closeDrawer);
}

/* ==========================================================================
   8. SCROLL TO TOP
   ========================================================================== */
function initScrollTop() {
  const scrollBtn = document.querySelector('.scroll-top-btn');
  if (!scrollBtn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      scrollBtn.classList.add('visible');
    } else {
      scrollBtn.classList.remove('visible');
    }
  }, { passive: true });

  scrollBtn.addEventListener('click', () => {
    if (globalLenis) {
      globalLenis.scrollTo(0, { duration: 0.9 });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  });
}

/* ==========================================================================
   9. QUICK SEARCH PORTAL
   ========================================================================== */
function initSearch() {
  const searchBtn = document.querySelector('.btn-search-trigger');
  const searchModal = document.getElementById('searchModal');
  const searchInput = document.getElementById('siteSearchInput');
  const searchResults = document.getElementById('searchResultsList');

  if (!searchBtn || !searchModal || !searchInput) return;

  const searchableIndex = [
    { title: 'B.Sc. Nursing (Basic 4 Years)', url: 'programs.html#bsc-nursing', cat: 'Academics' },
    { title: 'Post Basic B.Sc. Nursing (P.B.B.Sc)', url: 'programs.html#pbbsc-nursing', cat: 'Academics' },
    { title: 'M.Sc. Nursing (5 Specialties)', url: 'programs.html#msc-nursing', cat: 'Academics' },
    { title: 'GNM (General Nursing & Midwifery)', url: 'programs.html#gnm', cat: 'Diploma' },
    { title: 'Admissions 2027-28 & Eligibility', url: 'admissions.html', cat: 'Admissions' },
    { title: 'Clinical Training & Associated Hospitals', url: 'clinical-training.html', cat: 'Clinical' },
    { title: 'Simulation Labs & Infrastructure', url: 'campus-life.html#labs', cat: 'Campus Life' },
    { title: 'Hostels & Campus Accommodation', url: 'campus-life.html#hostels', cat: 'Facilities' },
    { title: 'Helinet Digital Medical Library', url: 'campus-life.html#library', cat: 'Library' },
    { title: 'Global Placements (NHS UK, USA, Gulf)', url: 'placements.html', cat: 'Careers' },
    { title: 'About Banaswadi College of Nursing', url: 'about.html', cat: 'Institutional' },
    { title: 'Contact Us & Campus Directions', url: 'contact.html', cat: 'Contact' }
  ];

  searchBtn.addEventListener('click', () => {
    openModal('searchModal');
    setTimeout(() => searchInput.focus(), 150);
  });

  searchInput.addEventListener('input', () => {
    const query = searchInput.value.toLowerCase().trim();
    if (!query) {
      searchResults.innerHTML = '<p style="color:var(--text-light); text-align:center; padding:1.5rem;">Start typing to search courses, admissions, facilities...</p>';
      return;
    }

    const matches = searchableIndex.filter(item => 
      item.title.toLowerCase().includes(query) || item.cat.toLowerCase().includes(query)
    );

    if (matches.length === 0) {
      searchResults.innerHTML = `<p style="color:var(--text-light); text-align:center; padding:1.5rem;">No results found for "<strong>${escapeHtml(query)}</strong>".</p>`;
    } else {
      searchResults.innerHTML = matches.map(m => `
        <a href="${m.url}" style="display:flex; align-items:center; justify-content:space-between; padding:0.85rem 1rem; border-bottom:1px solid var(--border-light); border-radius:var(--radius-sm); transition:background 0.2s;" onmouseover="this.style.background='var(--bg-slate)'" onmouseout="this.style.background='transparent'">
          <span style="font-weight:600; color:var(--primary-navy);">${m.title}</span>
          <span style="font-size:0.75rem; background:var(--med-green-light); color:var(--med-green); padding:0.2rem 0.6rem; border-radius:var(--radius-full); font-weight:700;">${m.cat}</span>
        </a>
      `).join('');
    }
  });
}

function escapeHtml(str) {
  return str.replace(/[&<>'"]/g, 
    tag => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[tag] || tag)
  );
}

// Toast Notification
window.showToast = function(msg) {
  let toast = document.getElementById('globalToast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'globalToast';
    toast.className = 'toast-notice';
    document.body.appendChild(toast);
  }
  toast.innerHTML = `<i class="fa-solid fa-circle-check"></i> <span>${msg}</span>`;
  toast.classList.add('show');
  setTimeout(() => {
    toast.classList.remove('show');
  }, 4000);
};

/* ==========================================================================
   INFINITE SLIDER WITH SPEED-ON-HOVER (speedOnHover={20}, gap={24})
   ========================================================================== */
function initInfiniteSlider() {
  const slider = document.querySelector('.infinite-slider');
  const track = document.querySelector('.infinite-slider-track');
  if (!slider || !track) return;

  const originalCards = Array.from(track.children);
  if (originalCards.length === 0) return;

  // Clone 2 extra sets to ensure continuous seamless wrap
  const set1 = originalCards.map(c => c.cloneNode(true));
  const set2 = originalCards.map(c => c.cloneNode(true));
  set1.forEach(c => track.appendChild(c));
  set2.forEach(c => track.appendChild(c));

  // Speeds in px/sec: default ~45px/s; hover ~15px/s (speedOnHover=20)
  const defaultSpeed = parseFloat(slider.dataset.speed || '45');
  const hoverSpeed = parseFloat(slider.dataset.speedHover || '15');

  let currentTranslateX = 0;
  let targetVelocity = defaultSpeed / 60;
  let currentVelocity = targetVelocity;
  let isHovered = false;
  let isTouching = false;
  let lastTimestamp = performance.now();

  function getSetWidth() {
    let w = 0;
    const gap = parseFloat(window.getComputedStyle(track).gap) || 24;
    for (let i = 0; i < originalCards.length; i++) {
      w += track.children[i].getBoundingClientRect().width + gap;
    }
    return w;
  }

  let oneSetWidth = getSetWidth();
  window.addEventListener('resize', () => {
    oneSetWidth = getSetWidth();
  });

  slider.addEventListener('mouseenter', () => {
    isHovered = true;
    targetVelocity = hoverSpeed / 60;
  });

  slider.addEventListener('mouseleave', () => {
    isHovered = false;
    targetVelocity = defaultSpeed / 60;
  });

  slider.addEventListener('touchstart', () => {
    isTouching = true;
    targetVelocity = 0;
  }, { passive: true });

  slider.addEventListener('touchend', () => {
    isTouching = false;
    targetVelocity = defaultSpeed / 60;
  }, { passive: true });

  function render(now) {
    const delta = Math.min((now - lastTimestamp) / 1000 * 60, 2);
    lastTimestamp = now;

    // Smooth inertia interpolation
    currentVelocity += (targetVelocity - currentVelocity) * 0.1;

    currentTranslateX -= currentVelocity * delta;

    if (oneSetWidth > 0 && Math.abs(currentTranslateX) >= oneSetWidth) {
      currentTranslateX += oneSetWidth;
    }

    track.style.transform = `translate3d(${currentTranslateX}px, 0, 0)`;
    requestAnimationFrame(render);
  }

  requestAnimationFrame(render);
}

/* ==========================================================================
   11. SMOOTH INERTIAL SCROLL ENGINE (Lenis Momentum Physics)
   ========================================================================== */
let globalLenis = null;

function initSmoothScroll() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  // Don't hijack mobile/touch devices; mobile browsers have hardware 120Hz native momentum
  const isTouchDevice = ('ontouchstart' in window) || (navigator.maxTouchPoints > 0) || (window.innerWidth <= 820);

  function setupLenis() {
    if (typeof Lenis === 'undefined') return;

    // On touch devices, keep native momentum scrolling
    if (isTouchDevice) {
      document.documentElement.classList.remove('lenis');
      return;
    }

    globalLenis = new Lenis({
      lerp: 0.1, // Instantaneous, silky smooth momentum response
      wheelMultiplier: 1.0,
      smoothWheel: true,
      syncTouch: false,
      touchMultiplier: 0,
      infinite: false
    });
    window.globalLenis = globalLenis;

    function raf(time) {
      globalLenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // Synchronize anchor jumps with Lenis
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', (e) => {
        const href = anchor.getAttribute('href');
        if (href && href.length > 1 && !href.startsWith('#!')) {
          const target = document.querySelector(href);
          if (target) {
            e.preventDefault();
            if (globalLenis) {
              globalLenis.scrollTo(target, { offset: -70, duration: 0.85 });
            } else {
              const top = target.getBoundingClientRect().top + window.scrollY - 70;
              window.scrollTo({ top, behavior: 'smooth' });
            }
          }
        }
      });
    });

    // Notify listeners or update progress
    globalLenis.on('scroll', (e) => {
      updateScrollProgress(e.progress);
      window.dispatchEvent(new CustomEvent('lenisScroll', { detail: e }));
    });
  }

  if (typeof Lenis === 'undefined') {
    const script = document.createElement('script');
    script.src = 'assets/js/lenis.min.js';
    script.onload = setupLenis;
    document.head.appendChild(script);
  } else {
    setupLenis();
  }
}

/* ==========================================================================
   12. TOP SCROLL PROGRESS INDICATOR
   ========================================================================== */
function initScrollProgress() {
  let bar = document.querySelector('.global-scroll-progress');
  if (!bar) {
    bar = document.createElement('div');
    bar.className = 'global-scroll-progress';
    bar.innerHTML = '<div class="scroll-progress-fill"></div>';
    document.body.prepend(bar);
  }

  window.addEventListener('scroll', () => {
    if (!globalLenis) {
      const scrollH = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollH > 0 ? window.scrollY / scrollH : 0;
      updateScrollProgress(progress);
    }
  }, { passive: true });
}

function updateScrollProgress(progress) {
  const fill = document.querySelector('.scroll-progress-fill');
  if (fill) {
    const p = Math.max(0, Math.min(1, progress || 0));
    fill.style.transform = `scaleX(${p})`;
  }
}

/* ==========================================================================
   13. SCROLL REVEAL & STAGGER MOTION SYSTEM (Inspired by Award-Winning University Designs)
   ========================================================================== */
function initScrollReveal() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.querySelectorAll('.scroll-reveal, [data-scroll-reveal]').forEach(el => {
      el.classList.add('is-revealed');
    });
    return;
  }

  // Auto-tag key layout blocks for smooth entrance reveals
  const revealSelectors = [
    '.section-header',
    '.stat-card',
    '.editorial-metric-col',
    '.program-card',
    '.feature-card',
    '.hospital-card',
    '.notice-card',
    '.event-card-item',
    '.gallery-item',
    '.alumni-card',
    '.alumni-slide',
    '.leadership-card',
    '.founder-quote-box',
    '.footer-col'
  ];

  // Group elements into grid / parent stagger batches
  const gridSelectors = [
    '.stats-grid',
    '.fast-facts-metrics-row',
    '.programs-grid',
    '.features-grid',
    '.hospitals-grid',
    '.events-cards-grid',
    '.notice-board-grid',
    '.gallery-grid',
    '.alumni-cards-grid',
    '.footer-grid'
  ];

  gridSelectors.forEach(gridSel => {
    document.querySelectorAll(gridSel).forEach(grid => {
      const children = Array.from(grid.children);
      children.forEach((child, idx) => {
        child.classList.add('scroll-reveal');
        // Cap stagger delay at 6 items
        const delayIndex = (idx % 6) + 1;
        child.setAttribute('data-reveal-delay', delayIndex);
      });
    });
  });

  // Tag standalone section headers and cards not inside grids
  document.querySelectorAll(revealSelectors.join(', ')).forEach(el => {
    if (!el.classList.contains('scroll-reveal')) {
      el.classList.add('scroll-reveal');
    }
  });

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-revealed');
        obs.unobserve(entry.target);
      }
    });
  }, {
    root: null,
    rootMargin: '0px 0px -40px 0px',
    threshold: 0.1
  });

  document.querySelectorAll('.scroll-reveal').forEach(el => {
    observer.observe(el);
  });
}


/* ==========================================================================
   DISTINCTIVE HALLMARKS SPOTLIGHT MOTION (Studio Freight Legend Style)
   ========================================================================== */
function initHallmarksMotion() {
  const section = document.getElementById('hallmarks');
  if (!section) return;

  const rows = Array.from(section.querySelectorAll('.hallmark-spotlight-row'));
  const scrubText = document.getElementById('hallmarksScrubText');
  const dockStep = document.getElementById('dockActiveStep');
  const dockTitle = document.getElementById('dockActiveTitle');
  const dockBar = document.getElementById('dockBarFill');

  if (rows.length === 0) return;

  let ticking = false;

  function updateHallmarksOnScroll() {
    const vh = window.innerHeight;
    const focalY = vh * 0.44; // Target focal line in upper-middle viewport
    const secRect = section.getBoundingClientRect();

    // 1. Scrub lead text reveal when section scrolls into view
    if (scrubText) {
      if (secRect.top < vh * 0.72 && secRect.bottom > vh * 0.2) {
        scrubText.classList.add('active-scrub');
      } else if (secRect.top > vh * 0.85) {
        scrubText.classList.remove('active-scrub');
      }
    }

    // 2. Determine which row is currently in or closest to the focal zone
    let activeIndex = 0;
    let minDistance = Infinity;

    rows.forEach((row, idx) => {
      const rect = row.getBoundingClientRect();
      const rowCenter = rect.top + rect.height * 0.5;
      const dist = Math.abs(rowCenter - focalY);

      if (dist < minDistance) {
        minDistance = dist;
        activeIndex = idx;
      }
    });

    // 3. Apply spotlight class to active row, dim others
    rows.forEach((row, idx) => {
      if (idx === activeIndex) {
        row.classList.add('in-spotlight');
      } else {
        row.classList.remove('in-spotlight');
      }
    });

    // 4. Update the sticky progress dock
    const activeRow = rows[activeIndex];
    if (activeRow) {
      const stepNum = activeRow.getAttribute('data-hallmark') || (activeIndex + 1).toString().padStart(2, '0');
      const title = activeRow.getAttribute('data-title') || '';
      
      if (dockStep) dockStep.textContent = stepNum + ' / ' + rows.length.toString().padStart(2, '0');
      if (dockTitle) dockTitle.textContent = title;
      if (dockBar) dockBar.style.width = (((activeIndex + 1) / rows.length) * 100) + '%';
    }

    ticking = false;
  }

  function requestTick() {
    if (!ticking) {
      requestAnimationFrame(updateHallmarksOnScroll);
      ticking = true;
    }
  }

  window.addEventListener('scroll', requestTick, { passive: true });
  window.addEventListener('resize', requestTick, { passive: true });
  window.addEventListener('lenisScroll', requestTick, { passive: true });

  if (window.globalLenis && typeof window.globalLenis.on === 'function') {
    window.globalLenis.on('scroll', requestTick);
  }

  updateHallmarksOnScroll();
}


/* ==========================================================================
   HERO TEXT ROTATOR ("Building Leaders." -> "Inspiring Excellence." -> "Shaping Tomorrow.")
   ========================================================================== */
function initHeroTextRotator() {
  const texts = Array.from(document.querySelectorAll('.rotator-text'));
  if (texts.length < 2) return;

  let currentIndex = 0;
  let rotatorInterval = null;

  function cycleNextText() {
    const current = texts[currentIndex];
    currentIndex = (currentIndex + 1) % texts.length;
    const next = texts[currentIndex];

    current.classList.remove('active');
    current.classList.add('leaving');

    next.classList.add('active');

    setTimeout(() => {
      current.classList.remove('leaving');
    }, 480);
  }

  function startRotator() {
    if (rotatorInterval) clearInterval(rotatorInterval);
    rotatorInterval = setInterval(cycleNextText, 3400);
  }

  function stopRotator() {
    if (rotatorInterval) {
      clearInterval(rotatorInterval);
      rotatorInterval = null;
    }
  }

  startRotator();

  // Expose hero rotator controls on window
  window.heroRotator = {
    cycleNextText,
    startRotator,
    stopRotator,
    goToIndex: function(idx) {
      stopRotator();
      texts.forEach((t, i) => {
        if (i === idx) {
          t.classList.add('active');
          t.classList.remove('leaving');
        } else {
          t.classList.remove('active', 'leaving');
        }
      });
      currentIndex = idx;
    }
  };

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      stopRotator();
    } else {
      startRotator();
    }
  });
}

/* ==========================================================================
   ALUMNI REVIEWS EDITORIAL CAROUSEL INTERACTION
   ========================================================================== */
function initPinReviewsDeck() {
  const cards = Array.from(document.querySelectorAll('.pin-review-card'));
  const dots = Array.from(document.querySelectorAll('.pin-dot'));
  const prevBtn = document.getElementById('pinNavPrev');
  const nextBtn = document.getElementById('pinNavNext');
  if (cards.length < 3) return;

  let activeIndex = 1; // Start with middle card centered

  function renderSlots() {
    const n = cards.length;
    const leftIdx = (activeIndex - 1 + n) % n;
    const rightIdx = (activeIndex + 1) % n;

    cards.forEach((card, idx) => {
      card.classList.remove('is-center');
      if (idx === activeIndex) {
        card.setAttribute('data-slot', 'center');
        card.classList.add('is-center');
      } else if (idx === leftIdx) {
        card.setAttribute('data-slot', 'left');
      } else if (idx === rightIdx) {
        card.setAttribute('data-slot', 'right');
      }
    });

    dots.forEach((dot, idx) => {
      dot.classList.toggle('active', idx === activeIndex);
    });
  }

  cards.forEach((card, idx) => {
    card.addEventListener('click', () => {
      if (idx !== activeIndex) {
        activeIndex = idx;
        renderSlots();
      }
    });
  });

  dots.forEach((dot, idx) => {
    dot.addEventListener('click', () => {
      activeIndex = idx;
      renderSlots();
    });
  });

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      activeIndex = (activeIndex - 1 + cards.length) % cards.length;
      renderSlots();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      activeIndex = (activeIndex + 1) % cards.length;
      renderSlots();
    });
  }

  renderSlots();
}

/* ==========================================================================
   UNDER THE RADAR RADIAL ACCREDITATION WHEEL
   ========================================================================== */
function initAccredWheel() {
  const stage = document.getElementById('accredWheelStage');
  const cards = Array.from(document.querySelectorAll('.accred-wheel-card'));
  const prevBtn = document.getElementById('accredWheelPrev');
  const nextBtn = document.getElementById('accredWheelNext');
  const statusEl = document.getElementById('accredWheelLabel');
  if (!stage || cards.length === 0) return;

  const total = cards.length;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const shortLabels = cards.map(c => c.querySelector('.wheel-card-pill')?.textContent.trim() || '');

  let currentOffset = 0; // floating card index at apex (0 .. total)
  let targetOffset = 0;
  let isPaused = false;
  let isDragging = false;
  let dragStartX = 0;
  let dragStartOffset = 0;
  let draggedDistance = 0;
  let lastTime = performance.now();

  function getWheelParams() {
    const mobile = window.innerWidth <= 768;
    return {
      radius: mobile ? 520 : 1080,
      stepDeg: mobile ? 29 : 14.5
    };
  }

  function wrapDelta(delta) {
    // Wrap delta symmetrically to [-total/2, total/2)
    let d = ((delta % total) + total) % total;
    if (d >= total / 2) d -= total;
    return d;
  }

  function render() {
    const { radius, stepDeg } = getWheelParams();
    let bestIdx = 0;
    let bestAbs = Infinity;

    cards.forEach((card, i) => {
      const d = wrapDelta(i - currentOffset);
      const absD = Math.abs(d);
      if (absD < bestAbs) {
        bestAbs = absD;
        bestIdx = i;
      }

      const deg = d * stepDeg;
      const rad = (deg * Math.PI) / 180;
      const x = radius * Math.sin(rad);
      const y = radius * (1 - Math.cos(rad));
      const scale = Math.max(0.86, 1 - absD * 0.025);

      card.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) rotate(${deg.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
      card.style.zIndex = String(Math.max(1, Math.round(50 - absD * 6)));
      card.classList.toggle('is-apex', absD < 0.38);
    });

    if (statusEl) {
      statusEl.textContent = `${shortLabels[bestIdx]} \u2022 ${bestIdx + 1} / ${total}`;
    }
  }

  function tick(now) {
    const dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;

    if (!isPaused && !isDragging && !reducedMotion) {
      targetOffset += dt * 0.28; // Gentle continuous clockwork rotation
    }

    const diff = targetOffset - currentOffset;
    if (Math.abs(diff) > 0.0005) {
      currentOffset += diff * (isDragging ? 0.35 : 0.12);
      render();
    } else if (!isPaused && !isDragging && !reducedMotion) {
      currentOffset = targetOffset;
      render();
    }

    requestAnimationFrame(tick);
  }

  stage.addEventListener('mouseenter', () => { isPaused = true; });
  stage.addEventListener('mouseleave', () => { isPaused = false; });

  stage.addEventListener('pointerdown', (e) => {
    if (e.target.closest('.accred-wheel-controls')) return;
    isDragging = true;
    dragStartX = e.clientX;
    dragStartOffset = targetOffset;
    draggedDistance = 0;
  });

  window.addEventListener('pointermove', (e) => {
    if (!isDragging) return;
    const dx = e.clientX - dragStartX;
    draggedDistance = Math.abs(dx);
    targetOffset = dragStartOffset - dx / 220;
  });

  window.addEventListener('pointerup', () => {
    isDragging = false;
  });

  cards.forEach((card, i) => {
    card.addEventListener('click', () => {
      if (draggedDistance > 8) return;
      const d = wrapDelta(i - currentOffset);
      targetOffset = currentOffset + d;
    });
  });

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      targetOffset = Math.round(targetOffset) - 1;
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      targetOffset = Math.round(targetOffset) + 1;
    });
  }

  window.addEventListener('resize', render);
  render();
  requestAnimationFrame(tick);
}
