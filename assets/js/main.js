/**
 * Banaswadi Group of Institutions (BGI) - Main JavaScript
 * Multi-Disciplinary Academic Portal Interactions
 */

document.addEventListener('DOMContentLoaded', () => {
  initStickyHeader();
  initHeroCarousel();
  initHeroTextRotator();
  initModals();
  initMobileDrawer();
  initSearch();
  initLazyCampusMap();
  initLazyRecruiterMarquees();

  const tasks = [
    () => { initStatsCounters(); initScrollTop(); },
    () => { initSmoothScroll(); initScrollProgress(); },
    () => { initPinReviewsDeck(); initCampusTourAccordion(); initDisclosureCards(); },
    () => { initScrollReveal(); initHallmarksMotion(); },
    () => {
      initProgramFilters();
      initEligibilityFilters();
      initTrainingPartnerFilters();
      initGalleryFilters();
    }
  ];
  function pumpTasks() {
    const fn = tasks.shift();
    if (fn) fn();
    if (tasks.length) setTimeout(pumpTasks, 0);
  }
  setTimeout(pumpTasks, 0);
});

const BGI_ADMISSION_MODAL_HTML = `
  <div class="modal-backdrop" id="admissionModal">
    <div class="modal-content-card query-modal-card">
      <button type="button" class="btn-close-modal" onclick="closeModal('admissionModal')" aria-label="Close inquiry form"><svg class="bgi-icon" viewBox="0 0 384 512" aria-hidden="true"><path fill="currentColor" d="M55.1 73.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L147.2 256 9.9 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192.5 301.3 329.9 438.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.8 256 375.1 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192.5 210.7 55.1 73.4z"/></svg></button>
      <div class="query-modal-header">
        <span class="query-modal-eyebrow">Admissions 2027–28</span>
        <h3 id="admissionModalHeading" class="query-modal-title">Admission Inquiry</h3>
        <p id="admissionModalSubtitle" class="query-modal-subtitle">Share your details and our admissions counselor will reach out.</p>
      </div>
      <form id="admissionsApplyForm" class="query-modal-form">
        <div class="form-group" id="admissionCourseSelectGroup">
          <label class="form-label" for="admissionCourseSelect">Program of Interest *</label>
          <select id="admissionCourseSelect" name="course" class="form-control" required>
            <option value="">-- Choose Program --</option>
            <optgroup label="Nursing Programs">
              <option value="B.Sc. Nursing (Basic 4 Years)">B.Sc. Nursing (4 Years)</option>
              <option value="General Nursing &amp; Midwifery (GNM)">GNM Diploma (3 Years)</option>
              <option value="Post Basic B.Sc. Nursing (2 Years)">Post Basic B.Sc. Nursing (2 Years)</option>
              <option value="M.Sc. Nursing (Medical Surgical)">M.Sc. Nursing (Medical-Surgical)</option>
              <option value="M.Sc. Nursing (OBG / Maternity)">M.Sc. Nursing (OBG / Maternity)</option>
              <option value="M.Sc. Nursing (Paediatric / Child Health)">M.Sc. Nursing (Paediatric)</option>
              <option value="M.Sc. Nursing (Psychiatric Nursing)">M.Sc. Nursing (Psychiatric)</option>
              <option value="M.Sc. Nursing (Community Health)">M.Sc. Nursing (Community Health)</option>
            </optgroup>
            <optgroup label="Pharmacy Programs">
              <option value="B.Pharm (Bachelor of Pharmacy 4 Years)">B.Pharm (4 Years)</option>
              <option value="B.Pharm Lateral Entry (3 Years)">B.Pharm Lateral Entry (3 Years)</option>
              <option value="D.Pharm (Diploma in Pharmacy 2 Years)">D.Pharm (2 Years)</option>
            </optgroup>
            <optgroup label="Paramedical Diplomas">
              <option value="DMLT (Medical Laboratory Technology)">DMLT (Medical Lab Technology)</option>
              <option value="DDT (Dialysis Technology)">DDT (Dialysis Technology)</option>
              <option value="DMIT (Medical Imaging Technology)">DMIT (Medical Imaging Technology)</option>
              <option value="DHI (Health Inspector)">DHI (Health Inspector)</option>
              <option value="DOT &amp; AT (Operation Theatre &amp; Anaesthesia)">DOT &amp; AT (Operation Theatre &amp; Anaesthesia)</option>
            </optgroup>
            <optgroup label="Engineering &amp; Technology">
              <option value="B.Tech Computer Science Engineering">B.Tech - Computer Science (CSE)</option>
              <option value="B.Tech CSE (AI &amp; Machine Learning)">B.Tech - CSE (AI &amp; ML)</option>
              <option value="B.Tech CSE (AI &amp; Data Science)">B.Tech - CSE (AI &amp; DS)</option>
              <option value="B.Tech Electronics &amp; Communication">B.Tech - Electronics &amp; Communication (ECE)</option>
              <option value="B.Tech Information Science Engineering">B.Tech - Information Science (ISE)</option>
              <option value="B.Tech VLSI Design &amp; Technology">BE / B.Tech - VLSI Design &amp; Technology</option>
            </optgroup>
            <optgroup label="MBA &amp; Postgraduate Management">
              <option value="MBA (Dual: Finance / HR / Marketing)">MBA (Dual: Finance / HR / Marketing)</option>
              <option value="MBA in Healthcare &amp; Hospital Administration">MBA in Healthcare &amp; Hospital Administration</option>
              <option value="MBA in Business Analytics &amp; Data Science">MBA in Business Analytics &amp; Data Science</option>
              <option value="MBA in Logistics &amp; Supply Chain">MBA in Logistics &amp; Supply Chain</option>
            </optgroup>
            <optgroup label="Management, IT &amp; Commerce">
              <option value="BBA (General &amp; Aviation Management)">BBA (Aviation, Digital, Logistics)</option>
              <option value="BCA (AI, Cyber Security, Cloud, Data)">BCA (AI, Cyber Security, Cloud, Data)</option>
              <option value="B.Com (ACCA, CMA, Logistics, Fintech)">B.Com (ACCA, CMA, Logistics, Fintech)</option>
            </optgroup>
            <optgroup label="Pre-University College (PUC)">
              <option value="PU Science (PCMB / PCMC Regular)">PU Science (PCMB / PCMC)</option>
              <option value="PU + K-CET Integrated">PU + K-CET Integrated</option>
              <option value="PU + NEET Integrated">PU + NEET Integrated</option>
              <option value="PU + IIT-JEE Integrated">PU + IIT-JEE Integrated</option>
            </optgroup>
          </select>
        </div>
        <div class="form-group" id="admissionLockedCourseGroup" style="display:none;">
          <label class="form-label" for="admissionLockedCourseInput">Course</label>
          <div class="locked-course-display" id="admissionLockedCourseDisplay">
            <svg class="bgi-icon" viewBox="0 0 512 512" aria-hidden="true"><path fill="currentColor" d="M256 512a256 256 0 1 1 0-512 256 256 0 1 1 0 512zM374 145.7c-10.7-7.8-25.7-5.4-33.5 5.3L221.1 315.2 169 263.1c-9.4-9.4-24.6-9.4-33.9 0s-9.4 24.6 0 33.9l72 72c5 5 11.8 7.5 18.8 7s13.4-4.1 17.5-9.8L379.3 179.2c7.8-10.7 5.4-25.7-5.3-33.5z"/></svg>
            <span id="admissionLockedCourseText"></span>
          </div>
          <input type="hidden" id="admissionLockedCourseInput" name="course" value="" disabled>
        </div>
        <div class="form-group" id="admissionSpecializationGroup" style="display:none;">
          <label class="form-label" for="admissionSpecializationSelect">Specialization *</label>
          <select id="admissionSpecializationSelect" name="specialization" class="form-control" disabled>
            <option value="">-- Choose Specialization --</option>
          </select>
        </div>
        <div class="form-group">
          <label class="form-label" for="admissionFullName">Full Name *</label>
          <input id="admissionFullName" type="text" name="full_name" class="form-control" placeholder="Enter your full name" required>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label class="form-label" for="admissionPhone">Mobile Number *</label>
            <input id="admissionPhone" type="tel" name="phone" class="form-control" placeholder="+91 98765 43210" required>
          </div>
          <div class="form-group">
            <label class="form-label" for="admissionEmail">Email Address *</label>
            <input id="admissionEmail" type="email" name="email" class="form-control" placeholder="you@example.com" required>
          </div>
        </div>
        <div class="form-group">
          <label class="form-label" for="admissionMessage">Message <span class="label-optional">(Optional)</span></label>
          <textarea id="admissionMessage" name="message" class="form-control query-textarea" rows="2" placeholder="Questions about fees, eligibility, or campus visit?"></textarea>
        </div>
        <button type="submit" class="btn-primary-apply query-submit-btn">
          <span>Submit Inquiry</span>
          <svg class="bgi-icon" viewBox="0 0 512 512" aria-hidden="true"><path fill="currentColor" d="M502.6 278.6c12.5-12.5 12.5-32.8 0-45.3l-160-160c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L402.7 224 32 224c-17.7 0-32 14.3-32 32s14.3 32 32 32l370.7 0-105.4 105.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l160-160z"/></svg>
        </button>
        <p class="query-modal-note">Our admissions team typically responds within 24 hours.</p>
      </form>
    </div>
  </div>
`;

const BGI_CALLBACK_OPTIONS_HTML = `
  <option value="B.Sc. Nursing">B.Sc. Nursing (4 Years)</option>
  <option value="GNM Diploma">GNM Diploma (3 Years)</option>
  <option value="P.B.B.Sc. Nursing">Post Basic B.Sc. Nursing (2 Years)</option>
  <option value="M.Sc. Nursing">M.Sc. Nursing (5 Specialties)</option>
  <option value="B.Pharm / D.Pharm">Pharmacy (B.Pharm / Lateral / D.Pharm)</option>
  <option value="Paramedical Sciences">Paramedical (DMLT, DDT, DMIT, DHI, DOT)</option>
  <option value="BE / B.Tech Engineering">Engineering (CSE, AI&amp;ML, AI&amp;DS, ECE, ISE, VLSI)</option>
  <option value="MBA Programs">MBA (Dual &amp; Healthcare Administration)</option>
  <option value="Management & IT">UG Management &amp; IT (BBA / BCA / B.Com)</option>
  <option value="PUC Science">PU College (PCMC / PCMB / NEET / JEE / KCET)</option>
`;

function ensureGlobalModals() {
  const existingAdmission = document.getElementById('admissionModal');
  if (!existingAdmission) {
    document.body.insertAdjacentHTML('beforeend', BGI_ADMISSION_MODAL_HTML);
  } else if (!existingAdmission.querySelector('#admissionLockedCourseGroup')) {
    existingAdmission.outerHTML = BGI_ADMISSION_MODAL_HTML;
  }

  const existingCallback = document.getElementById('callbackModal');
  if (!existingCallback) {
    const callbackHtml = `
      <div class="modal-backdrop" id="callbackModal">
        <div class="modal-content-card" style="max-width:480px;">
          <button type="button" class="btn-close-modal" onclick="closeModal('callbackModal')" aria-label="Close callback modal"><svg class="bgi-icon" viewBox="0 0 384 512" aria-hidden="true"><path fill="currentColor" d="M55.1 73.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L147.2 256 9.9 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192.5 301.3 329.9 438.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.8 256 375.1 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192.5 210.7 55.1 73.4z"/></svg></button>
          <div style="text-align:center; margin-bottom:1.5rem;">
            <div style="width:56px; height:56px; background:#f3e8ff; color:#7e22ce; border-radius:var(--radius-full); display:flex; align-items:center; justify-content:center; font-size:1.5rem; margin:0 auto 0.75rem auto;">
              <svg class="bgi-icon" viewBox="0 0 448 512" aria-hidden="true"><path fill="currentColor" d="M224 64c-79 0-144.7 57.3-157.7 132.7 9.3-3 19.3-4.7 29.7-4.7l16 0c26.5 0 48 21.5 48 48l0 96c0 26.5-21.5 48-48 48l-16 0c-53 0-96-43-96-96l0-64C0 100.3 100.3 0 224 0S448 100.3 448 224l0 168.1c0 66.3-53.8 120-120.1 120l-87.9-.1-32 0c-26.5 0-48-21.5-48-48s21.5-48 48-48l32 0c26.5 0 48 21.5 48 48l0 0 40 0c39.8 0 72-32.2 72-72l0-20.9c-14.1 8.2-30.5 12.8-48 12.8l-16 0c-26.5 0-48-21.5-48-48l0-96c0-26.5 21.5-48 48-48l16 0c10.4 0 20.3 1.6 29.7 4.7-13-75.3-78.6-132.7-157.7-132.7z"/></svg>
            </div>
            <h3 style="font-size:1.4rem; color:var(--primary-navy);">Request a Call Back</h3>
            <p style="font-size:0.85rem; color:var(--text-muted);">Have questions about eligibility, fee structures, or admissions across BGI institutions? We will call you back.</p>
          </div>
          <form id="callbackRequestForm">
            <div class="form-group">
              <label class="form-label" for="cb_name">Your Name *</label>
              <input id="cb_name" type="text" name="cb_name" class="form-control" placeholder="Enter your full name" required>
            </div>
            <div class="form-group">
              <label class="form-label" for="cb_phone">Mobile Phone Number *</label>
              <input id="cb_phone" type="tel" name="cb_phone" class="form-control" placeholder="+91 98765 43210" required>
            </div>
            <div class="form-group">
              <label class="form-label" for="cb_program">Program of Interest</label>
              <select id="cb_program" name="cb_program" class="form-control">${BGI_CALLBACK_OPTIONS_HTML}</select>
            </div>
            <button type="submit" class="btn-primary-apply" style="width:100%; justify-content:center;">
              Request Call Back
            </button>
          </form>
        </div>
      </div>
    `;
    document.body.insertAdjacentHTML('beforeend', callbackHtml);
  } else {
    const cbSubtitle = existingCallback.querySelector('p');
    if (cbSubtitle && cbSubtitle.textContent.includes('hospital clinical postings')) {
      cbSubtitle.textContent = 'Have questions about eligibility, fee structures, or admissions across BGI institutions? We will call you back.';
    }
    const cbSelect = existingCallback.querySelector('select[name="cb_program"]');
    if (cbSelect && cbSelect.options.length < 6) {
      cbSelect.innerHTML = BGI_CALLBACK_OPTIONS_HTML;
    }
  }
}

function initEligibilityFilters() {
  const filterBtns = document.querySelectorAll('.eligibility-filter-tabs .filter-btn');
  const rows = document.querySelectorAll('#eligibilityTable tbody tr[data-division]');

  if (!filterBtns.length || !rows.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const division = btn.getAttribute('data-division');
      rows.forEach(row => {
        const rowDiv = row.getAttribute('data-division');
        row.style.display = (division === 'all' || rowDiv === division) ? '' : 'none';
      });
    });
  });
}

function initTrainingPartnerFilters() {
  const filterBtns = document.querySelectorAll('.tp-filter-btn');
  const cards = document.querySelectorAll('.tp-dept-card[data-tp-dept]');
  if (!filterBtns.length || !cards.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const dept = btn.getAttribute('data-tp-filter');
      cards.forEach(card => {
        const cardDept = card.getAttribute('data-tp-dept');
        card.style.display = (dept === 'all' || cardDept === dept) ? 'flex' : 'none';
      });
    });
  });
}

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

  // Delay autoplay start until well past initial LCP observation window
  setTimeout(startAutoPlay, 8000);
}

/* ==========================================================================
   3. ANIMATED NUMBER COUNTERS & 3D INTERACTIVE CARDS
   ========================================================================== */
function initStatsCounters() {
  const cards = document.querySelectorAll('.stat-card');
  const counters = document.querySelectorAll('.stat-number');
  const statsSection = document.querySelector('#stats, .fast-facts-editorial-section, .stats-counter-section');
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
    const isActive = row.getAttribute('data-dept') === deptKey;
    row.classList.toggle('active', isActive);
    row.querySelectorAll('.oxford-dept-inactive-header, .oxford-dept-active-left').forEach(btn => {
      btn.setAttribute('aria-expanded', isActive ? 'true' : 'false');
    });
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
  'mba:2': [
    'MBA - Finance + IBM Certification in Predictive Analytics & Data Science'
  ],
  'mba:3': [
    'MBA - International Business & Analytics + IBM Business Intelligence & AI + International Study Tour (Flagship Programme)'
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
    const deptHeader = deptRow.querySelector('.oxford-dept-active-name') || deptRow.querySelector('.oxford-dept-title');
    if (deptHeader) deptTitle = deptHeader.textContent.trim();
    const items = deptRow.querySelectorAll('.oxford-course-item');
    if (items[courseIndex]) {
      const titleSpan = items[courseIndex].querySelector('.oxford-course-name');
      if (titleSpan) courseTitle = titleSpan.textContent.trim();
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

const BGI_FEE_TABS_HTML = `
  <div class="fee-tab-pane active" id="fee-tab-nursing">
    <h4 style="font-size:1.2rem; color:#c91d20; margin-bottom:0.75rem; font-weight:800; text-transform:uppercase;">Nursing Degree &amp; Diploma Courses</h4>
    <div class="brochure-table-wrap">
      <table class="brochure-table">
        <thead>
          <tr><th>Particulars</th><th>Admission Fees</th><th>1st Year</th><th>2nd Year</th><th>3rd Year</th><th>4th Year</th><th>Total Fees</th></tr>
        </thead>
        <tbody>
          <tr><td class="course-name-cell">GNM</td><td>20,000</td><td>1,95,000</td><td>90,000</td><td>90,000</td><td>N/A</td><td class="fee-total-cell">3,95,000</td></tr>
          <tr><td class="course-name-cell">B.Sc Nursing</td><td>30,000</td><td>3,25,000</td><td>1,65,000</td><td>1,65,000</td><td>1,65,000</td><td class="fee-total-cell">8,50,000</td></tr>
          <tr><td class="course-name-cell">P.B.B.Sc Nursing</td><td>25,000</td><td>1,55,000</td><td>70,000</td><td>N/A</td><td>N/A</td><td class="fee-total-cell">2,50,000</td></tr>
        </tbody>
      </table>
    </div>
    <div class="brochure-note-banner">
      <svg class="bgi-icon" viewBox="0 0 512 512" aria-hidden="true"><path fill="currentColor" d="M63.9 14.4C63.1 6.2 56.2 0 48 0s-15.1 6.2-16 14.3L17.9 149.7c-1.3 6-1.9 12.1-1.9 18.2 0 45.9 35.1 83.6 80 87.7L96 480c0 17.7 14.3 32 32 32s32-14.3 32-32l0-224.4c44.9-4.1 80-41.8 80-87.7 0-6.1-.6-12.2-1.9-18.2L223.9 14.3C223.1 6.2 216.2 0 208 0s-15.1 6.2-15.9 14.4L178.5 149.9c-.6 5.7-5.4 10.1-11.1 10.1-5.8 0-10.6-4.4-11.2-10.2L143.9 14.6C143.2 6.3 136.3 0 128 0s-15.2 6.3-15.9 14.6L99.8 149.8c-.5 5.8-5.4 10.2-11.2 10.2-5.8 0-10.6-4.4-11.1-10.1L63.9 14.4zM448 0C432 0 320 32 320 176l0 112c0 35.3 28.7 64 64 64l32 0 0 128c0 17.7 14.3 32 32 32s32-14.3 32-32l0-448c0-17.7-14.3-32-32-32z"/></svg> Note: GNM &amp; B.Sc. Nursing Including Food &amp; Accommodation.
    </div>
    <div class="brochure-eligibility-banner">
      <strong>Duration &amp; Eligibility:</strong> GNM: 3 Years (+2/PUC) | B.Sc Nursing: 4 Years (+2/PUC with PCB &amp; 45% pass) | P.B.B.Sc: 2 Years (GNM pass).
    </div>
    <h4 style="font-size:1.2rem; color:#c91d20; margin:1.5rem 0 0.75rem; font-weight:800; text-transform:uppercase;">MSC NURSING</h4>
    <div class="brochure-table-wrap">
      <table class="brochure-table">
        <thead>
          <tr><th>Particulars</th><th>Admission Fees</th><th>1st Year</th><th>2nd Year</th><th>Total Fees</th></tr>
        </thead>
        <tbody>
          <tr><td class="course-name-cell">Medical Surgical Nursing</td><td>30,000</td><td>2,00,000</td><td>70,000</td><td class="fee-total-cell">3,00,000</td></tr>
          <tr><td class="course-name-cell">Obstetrics and Gynaecology (OBG)</td><td>25,000</td><td>1,55,000</td><td>70,000</td><td class="fee-total-cell">2,50,000</td></tr>
          <tr><td class="course-name-cell">Pediatric Nursing</td><td>25,000</td><td>1,45,000</td><td>70,000</td><td class="fee-total-cell">2,40,000</td></tr>
          <tr><td class="course-name-cell">Psychiatric Nursing</td><td>25,000</td><td>1,35,000</td><td>70,000</td><td class="fee-total-cell">2,30,000</td></tr>
          <tr><td class="course-name-cell">Community Health Nursing</td><td>25,000</td><td>1,25,000</td><td>70,000</td><td class="fee-total-cell">2,20,000</td></tr>
        </tbody>
      </table>
    </div>
    <div class="brochure-eligibility-banner">
      <strong>Duration:</strong> 2 Years | <strong>Eligibility:</strong> B.Sc. Nursing Pass / P.B.B.Sc Nursing Pass.
    </div>
  </div>
  <div class="fee-tab-pane" id="fee-tab-pharmacy">
    <h4 style="font-size:1.2rem; color:#c91d20; margin-bottom:0.75rem; font-weight:800; text-transform:uppercase;">PHARMACY</h4>
    <div class="brochure-table-wrap">
      <table class="brochure-table">
        <thead>
          <tr><th>Particulars</th><th>Admission Fees</th><th>1st Year</th><th>2nd Year</th><th>3rd Year</th><th>4th Year</th><th>Total Fees</th></tr>
        </thead>
        <tbody>
          <tr><td class="course-name-cell">D.Pharm</td><td>20,000</td><td>1,15,000</td><td>40,000</td><td>N/A</td><td>N/A</td><td class="fee-total-cell">1,75,000</td></tr>
          <tr><td class="course-name-cell">B.Pharm</td><td>25,000</td><td>2,60,000</td><td>1,30,000</td><td>1,30,000</td><td>1,30,000</td><td class="fee-total-cell">6,75,000</td></tr>
          <tr><td class="course-name-cell">B.Pharm (Lateral Entry)</td><td>20,000</td><td>2,25,000</td><td>1,25,000</td><td>1,25,000</td><td>N/A</td><td class="fee-total-cell">4,95,000</td></tr>
        </tbody>
      </table>
    </div>
    <div class="brochure-note-banner">
      <svg class="bgi-icon" viewBox="0 0 512 512" aria-hidden="true"><path fill="currentColor" d="M63.9 14.4C63.1 6.2 56.2 0 48 0s-15.1 6.2-16 14.3L17.9 149.7c-1.3 6-1.9 12.1-1.9 18.2 0 45.9 35.1 83.6 80 87.7L96 480c0 17.7 14.3 32 32 32s32-14.3 32-32l0-224.4c44.9-4.1 80-41.8 80-87.7 0-6.1-.6-12.2-1.9-18.2L223.9 14.3C223.1 6.2 216.2 0 208 0s-15.1 6.2-15.9 14.4L178.5 149.9c-.6 5.7-5.4 10.1-11.1 10.1-5.8 0-10.6-4.4-11.2-10.2L143.9 14.6C143.2 6.3 136.3 0 128 0s-15.2 6.3-15.9 14.6L99.8 149.8c-.5 5.8-5.4 10.2-11.2 10.2-5.8 0-10.6-4.4-11.1-10.1L63.9 14.4zM448 0C432 0 320 32 320 176l0 112c0 35.3 28.7 64 64 64l32 0 0 128c0 17.7 14.3 32 32 32s32-14.3 32-32l0-448c0-17.7-14.3-32-32-32z"/></svg> Note: B.Pharm &amp; B.Pharm (Lateral Entry) Including Food &amp; Accommodation.
    </div>
    <div class="brochure-eligibility-banner">
      <strong>Duration &amp; Eligibility:</strong> D.Pharm: 2 Years (10+2 with 40% PCB/PCM) | B.Pharm: 4 Years (10+2 with 45% PCB/PCM) | B.Pharm Lateral: 3 Years (Pass in D.Pharm from PCI recognized institutions).
    </div>
    <h4 style="font-size:1.2rem; color:#c91d20; margin:1.5rem 0 0.75rem; font-weight:800; text-transform:uppercase;">PARAMEDICAL</h4>
    <div class="brochure-table-wrap">
      <table class="brochure-table">
        <thead>
          <tr><th>Particulars</th><th>Admission Fees</th><th>1st Year</th><th>2nd Year</th><th>3rd Year</th><th>Total Fees</th></tr>
        </thead>
        <tbody>
          <tr><td class="course-name-cell">DMLT (Medical Lab Technology)</td><td>15,000</td><td>1,15,000</td><td>50,000</td><td>50,000</td><td class="fee-total-cell">2,30,000</td></tr>
          <tr><td class="course-name-cell">DDT (Dialysis Technology)</td><td>15,000</td><td>1,15,000</td><td>50,000</td><td>50,000</td><td class="fee-total-cell">2,30,000</td></tr>
          <tr><td class="course-name-cell">DMIT (Medical Imaging Technology)</td><td>15,000</td><td>1,15,000</td><td>50,000</td><td>50,000</td><td class="fee-total-cell">2,30,000</td></tr>
          <tr><td class="course-name-cell">DHI (Health Inspector)</td><td>15,000</td><td>1,15,000</td><td>50,000</td><td>50,000</td><td class="fee-total-cell">2,30,000</td></tr>
          <tr><td class="course-name-cell">DOT &amp; AT (Operation Theatre &amp; Anaesthesia)</td><td>15,000</td><td>1,15,000</td><td>50,000</td><td>50,000</td><td class="fee-total-cell">2,30,000</td></tr>
        </tbody>
      </table>
    </div>
    <div class="brochure-eligibility-banner">
      <strong>Eligibility:</strong> 10th &amp; H.S. (Arts &amp; Commerce): 3 Years, H.S. (Science): 2 Years.
    </div>
  </div>
  <div class="fee-tab-pane" id="fee-tab-management">
    <h4 style="font-size:1.2rem; color:#c91d20; margin-bottom:0.75rem; font-weight:800; text-transform:uppercase;">MBA PROGRAMS (MASTER OF BUSINESS ADMINISTRATION)</h4>
    <div class="brochure-table-wrap">
      <table class="brochure-table">
        <thead>
          <tr><th>Particulars</th><th>Admission Fees</th><th>1st Year</th><th>2nd Year</th><th>Total Fees</th></tr>
        </thead>
        <tbody>
          <tr><td class="course-name-cell">MBA (Finance / HR / Marketing - Dual)</td><td>25,000</td><td>2,10,000</td><td>1,60,000</td><td class="fee-total-cell">3,95,000</td></tr>
          <tr><td class="course-name-cell">MBA + Business Analytics &amp; Data Science</td><td>25,000</td><td>2,35,000</td><td>1,75,000</td><td class="fee-total-cell">4,35,000</td></tr>
          <tr><td class="course-name-cell">MBA in Healthcare &amp; Hospital Administration</td><td>25,000</td><td>2,40,000</td><td>1,85,000</td><td class="fee-total-cell">4,50,000</td></tr>
          <tr><td class="course-name-cell">MBA + Logistics &amp; Supply Chain Management</td><td>25,000</td><td>2,25,000</td><td>1,70,000</td><td class="fee-total-cell">4,20,000</td></tr>
          <tr><td class="course-name-cell">MBA + Aviation &amp; Airport Management</td><td>25,000</td><td>2,25,000</td><td>1,70,000</td><td class="fee-total-cell">4,20,000</td></tr>
        </tbody>
      </table>
    </div>
    <div class="brochure-eligibility-banner">
      <strong>Duration:</strong> 2 Years (4 Semesters) | <strong>Eligibility:</strong> Bachelor's Degree in any discipline with min 50% marks (45% for reserved) + KMAT / PGCET / MAT / CAT score.
    </div>
    <h4 style="font-size:1.2rem; color:#c91d20; margin:1.5rem 0 0.75rem; font-weight:800; text-transform:uppercase;">BBA PROGRAMS</h4>
    <div class="brochure-table-wrap">
      <table class="brochure-table">
        <thead>
          <tr><th>Particulars</th><th>Admission Fees</th><th>1st Year</th><th>2nd Year</th><th>3rd Year</th><th>Total Fees</th></tr>
        </thead>
        <tbody>
          <tr><td class="course-name-cell">BBA (General)</td><td>15,000</td><td>1,00,000</td><td>55,000</td><td>55,000</td><td class="fee-total-cell">2,25,000</td></tr>
          <tr><td class="course-name-cell">BBA + Aviation Management</td><td>15,000</td><td>1,20,000</td><td>55,000</td><td>55,000</td><td class="fee-total-cell">2,45,000</td></tr>
          <tr><td class="course-name-cell">BBA + Digital Marketing</td><td>15,000</td><td>1,35,000</td><td>70,000</td><td>70,000</td><td class="fee-total-cell">2,90,000</td></tr>
          <tr><td class="course-name-cell">BBA + Data Analysis</td><td>15,000</td><td>1,35,000</td><td>70,000</td><td>70,000</td><td class="fee-total-cell">2,90,000</td></tr>
          <tr><td class="course-name-cell">BBA + Ecommerce</td><td>15,000</td><td>1,35,000</td><td>70,000</td><td>70,000</td><td class="fee-total-cell">2,90,000</td></tr>
          <tr><td class="course-name-cell">BBA + Logistics</td><td>15,000</td><td>1,35,000</td><td>70,000</td><td>70,000</td><td class="fee-total-cell">2,90,000</td></tr>
        </tbody>
      </table>
    </div>
    <h4 style="font-size:1.2rem; color:#c91d20; margin:1.5rem 0 0.75rem; font-weight:800; text-transform:uppercase;">BCA PROGRAMS</h4>
    <div class="brochure-table-wrap">
      <table class="brochure-table">
        <thead>
          <tr><th>Particulars</th><th>Admission Fees</th><th>1st Year</th><th>2nd Year</th><th>3rd Year</th><th>Total Fees</th></tr>
        </thead>
        <tbody>
          <tr><td class="course-name-cell">BCA (General)</td><td>15,000</td><td>1,00,000</td><td>55,000</td><td>55,000</td><td class="fee-total-cell">2,25,000</td></tr>
          <tr><td class="course-name-cell">BCA + Artificial Intelligence (AI)</td><td>15,000</td><td>1,35,000</td><td>70,000</td><td>70,000</td><td class="fee-total-cell">2,90,000</td></tr>
          <tr><td class="course-name-cell">BCA + Data Analytics</td><td>15,000</td><td>1,35,000</td><td>70,000</td><td>70,000</td><td class="fee-total-cell">2,90,000</td></tr>
          <tr><td class="course-name-cell">BCA + Ethical Hacking</td><td>15,000</td><td>1,35,000</td><td>70,000</td><td>70,000</td><td class="fee-total-cell">2,90,000</td></tr>
          <tr><td class="course-name-cell">BCA + Cyber Security</td><td>15,000</td><td>1,35,000</td><td>70,000</td><td>70,000</td><td class="fee-total-cell">2,90,000</td></tr>
          <tr><td class="course-name-cell">BCA + Digital Marketing</td><td>15,000</td><td>1,35,000</td><td>70,000</td><td>70,000</td><td class="fee-total-cell">2,90,000</td></tr>
          <tr><td class="course-name-cell">BCA + Cloud Computing</td><td>15,000</td><td>1,35,000</td><td>70,000</td><td>70,000</td><td class="fee-total-cell">2,90,000</td></tr>
          <tr><td class="course-name-cell">BCA + Python</td><td>15,000</td><td>1,35,000</td><td>70,000</td><td>70,000</td><td class="fee-total-cell">2,90,000</td></tr>
        </tbody>
      </table>
    </div>
    <h4 style="font-size:1.2rem; color:#c91d20; margin:1.5rem 0 0.75rem; font-weight:800; text-transform:uppercase;">B.COM PROGRAMS</h4>
    <div class="brochure-table-wrap">
      <table class="brochure-table">
        <thead>
          <tr><th>Particulars</th><th>Admission Fees</th><th>1st Year</th><th>2nd Year</th><th>3rd Year</th><th>Total Fees</th></tr>
        </thead>
        <tbody>
          <tr><td class="course-name-cell">B.COM (General)</td><td>15,000</td><td>1,00,000</td><td>55,000</td><td>55,000</td><td class="fee-total-cell">2,25,000</td></tr>
          <tr><td class="course-name-cell">B.COM + Logistic &amp; Supply Chain</td><td>15,000</td><td>1,30,000</td><td>55,000</td><td>55,000</td><td class="fee-total-cell">2,55,000</td></tr>
          <tr><td class="course-name-cell">B.COM + ACCA</td><td>15,000</td><td>1,30,000</td><td>55,000</td><td>55,000</td><td class="fee-total-cell">2,55,000</td></tr>
          <tr><td class="course-name-cell">B.COM + CMA</td><td>15,000</td><td>1,30,000</td><td>55,000</td><td>55,000</td><td class="fee-total-cell">2,55,000</td></tr>
          <tr><td class="course-name-cell">B.COM + Digital Marketing</td><td>15,000</td><td>1,30,000</td><td>55,000</td><td>55,000</td><td class="fee-total-cell">2,55,000</td></tr>
          <tr><td class="course-name-cell">B.COM + Digital Transformation</td><td>15,000</td><td>1,30,000</td><td>55,000</td><td>55,000</td><td class="fee-total-cell">2,55,000</td></tr>
          <tr><td class="course-name-cell">B.COM + Ecommerce</td><td>15,000</td><td>1,30,000</td><td>55,000</td><td>55,000</td><td class="fee-total-cell">2,55,000</td></tr>
        </tbody>
      </table>
    </div>
    <div class="brochure-eligibility-banner">
      <strong>Duration:</strong> 3 Years | <strong>Eligibility:</strong> PUC / +2 Pass.
    </div>
  </div>
  <div class="fee-tab-pane" id="fee-tab-engineering">
    <h4 style="font-size:1.2rem; color:#0a2540; margin-bottom:0.75rem; font-weight:800; text-transform:uppercase;">BE / B.TECH ENGINEERING (4-YEAR DEGREE)</h4>
    <p style="font-size:0.85rem; color:#475569; margin-bottom:1rem;">
      4-year undergraduate degree focused on analytical and technical engineering disciplines through balanced theory, lab practicals, and industry-oriented training. Admission fees for all: <strong>₹25,000</strong>.
    </p>
    <div class="brochure-table-wrap">
      <table class="brochure-table theme-eng">
        <thead>
          <tr><th>Courses</th><th>1st Year</th><th>2nd Year</th><th>3rd Year</th><th>4th Year</th><th>Total Fee (Incl. Adm)</th></tr>
        </thead>
        <tbody>
          <tr><td class="course-name-cell">Computer Science Engineering</td><td>2,25,000</td><td>1,75,000</td><td>1,75,000</td><td>1,75,000</td><td class="fee-total-cell">7,75,000</td></tr>
          <tr><td class="course-name-cell">Computer Science Engineering (AI&amp;ML)</td><td>2,45,000</td><td>1,75,000</td><td>1,75,000</td><td>1,75,000</td><td class="fee-total-cell">7,95,000</td></tr>
          <tr><td class="course-name-cell">Computer Science Engineering (AI&amp;DS)</td><td>2,35,000</td><td>1,75,000</td><td>1,75,000</td><td>1,75,000</td><td class="fee-total-cell">7,85,000</td></tr>
          <tr><td class="course-name-cell">Electronics &amp; Communications Engineering</td><td>2,25,000</td><td>1,25,000</td><td>1,25,000</td><td>1,25,000</td><td class="fee-total-cell">6,25,000</td></tr>
          <tr><td class="course-name-cell">Information Science Engineering</td><td>2,15,000</td><td>1,25,000</td><td>1,25,000</td><td>1,25,000</td><td class="fee-total-cell">6,15,000</td></tr>
        </tbody>
      </table>
    </div>
    <div class="brochure-eligibility-banner">
      <strong>Eligibility:</strong> 10+2 with Physics, Mathematics &amp; Chemistry from a recognized board. | <strong>Duration:</strong> 4 Years (8 Semesters).
    </div>
  </div>
  <div class="fee-tab-pane" id="fee-tab-puc">
    <h4 style="font-size:1.2rem; color:#c91d20; margin-bottom:0.75rem; font-weight:800; text-transform:uppercase;">PRE-UNIVERSITY COLLEGE (PUC)</h4>
    <div class="brochure-table-wrap">
      <table class="brochure-table">
        <thead>
          <tr><th>Particulars</th><th>Admission Fees</th><th>1st Year</th><th>2nd Year</th><th>Total Fees</th></tr>
        </thead>
        <tbody>
          <tr><td class="course-name-cell">PU SCIENCE (PCMC &amp; PCMB)</td><td>10,000</td><td>60,000</td><td>50,000</td><td class="fee-total-cell">1,20,000</td></tr>
          <tr><td class="course-name-cell">PU + K-CET (PCMC &amp; PCMB)</td><td>10,000</td><td>1,00,000</td><td>1,00,000</td><td class="fee-total-cell">2,10,000</td></tr>
          <tr><td class="course-name-cell">PU + IIT (PCMC)</td><td>10,000</td><td>1,50,000</td><td>1,50,000</td><td class="fee-total-cell">3,10,000</td></tr>
          <tr><td class="course-name-cell">PU + NEET (PCMB)</td><td>10,000</td><td>1,50,000</td><td>1,50,000</td><td class="fee-total-cell">3,10,000</td></tr>
        </tbody>
      </table>
    </div>
    <div class="brochure-eligibility-banner">
      <strong>Duration:</strong> 2 Years | <strong>Eligibility:</strong> 10th Pass / SSLC.
    </div>
  </div>
`;

function ensureFeeScheduleContent() {
  const container = document.getElementById('feeScheduleTabsBody');
  if (container && !container.children.length) {
    container.innerHTML = BGI_FEE_TABS_HTML;
  }
}

window.switchFeeTab = function(tabName, btnElement) {
  ensureFeeScheduleContent();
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
        <button type="button" class="btn-close-modal" onclick="closeModal('imageLightboxModal')" aria-label="Close image preview"><svg class="bgi-icon" viewBox="0 0 384 512" aria-hidden="true"><path fill="currentColor" d="M55.1 73.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L147.2 256 9.9 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192.5 301.3 329.9 438.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.8 256 375.1 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192.5 210.7 55.1 73.4z"/></svg></button>
        <img id="lightboxImg" src="" alt="" style="width:100%; max-height:70vh; object-fit:contain; border-radius:var(--radius-md); margin-bottom:1rem;">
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
let isApplyFlightPlaying = false;

function playMobileApplyFlight(triggerEl, onComplete) {
  if (isApplyFlightPlaying) return;
  isApplyFlightPlaying = true;
  if (triggerEl) triggerEl.classList.add('is-launching');

  const W = window.innerWidth || 390;
  const H = window.innerHeight || 844;
  const rect = triggerEl ? triggerEl.getBoundingClientRect() : { left: W - 64, top: 18, width: 34, height: 34 };
  const sx = rect.left + rect.width / 2;
  const sy = rect.top + rect.height / 2;

  const overlay = document.createElement('div');
  overlay.className = 'apply-flight-overlay';

  const ripple = document.createElement('span');
  ripple.className = 'apply-launch-ripple';
  ripple.style.left = `${sx.toFixed(1)}px`;
  ripple.style.top = `${sy.toFixed(1)}px`;

  const svgNS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(svgNS, 'svg');
  svg.setAttribute('class', 'apply-flight-trails');
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`);

  // BGI matching cream-white & warm gold shimmer ribbon trails
  const trailSpecs = [
    { fill: 'rgba(255, 255, 255, 0.94)', maxLen: 22, width: 2.6, baseOff: -1.5, braid: 0.0 },
    { fill: 'rgba(253, 230, 138, 0.84)', maxLen: 18, width: 2.0, baseOff: -6.5, braid: 5.5 },
    { fill: 'rgba(254, 243, 199, 0.66)', maxLen: 15, width: 1.7, baseOff: 6.5, braid: -3.2 }
  ];
  const trailPaths = trailSpecs.map((spec) => {
    const pathEl = document.createElementNS(svgNS, 'path');
    pathEl.setAttribute('fill', spec.fill);
    svg.appendChild(pathEl);
    return pathEl;
  });

  const planeEl = document.createElement('img');
  planeEl.src = 'assets/images/apply-paper-plane.webp?v=20261218f';
  planeEl.alt = '';
  planeEl.className = 'apply-flight-plane';

  overlay.appendChild(ripple);
  overlay.appendChild(svg);
  overlay.appendChild(planeEl);
  document.body.appendChild(overlay);
  requestAnimationFrame(() => overlay.classList.add('is-active'));

  // Smooth continuous flight path exiting mid-right to pull Admission modal in from the right side
  const pts = [
    [sx, sy],
    [W * 0.60, H * 0.22],
    [W * 0.34, H * 0.19],
    [W * 0.16, H * 0.35],
    [W * 0.24, H * 0.57],
    [W * 0.54, H * 0.52],
    [W * 1.18, H * 0.44]
  ];

  function catmullRom(p0, p1, p2, p3, t) {
    const t2 = t * t;
    const t3 = t2 * t;
    return [
      0.5 * (2 * p1[0] + (-p0[0] + p2[0]) * t + (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * t2 + (-p0[0] + 3 * p1[0] - 3 * p2[0] + p3[0]) * t3),
      0.5 * (2 * p1[1] + (-p0[1] + p2[1]) * t + (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * t2 + (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * t3)
    ];
  }

  function samplePath(u) {
    const segs = pts.length - 1;
    const scaled = Math.max(0, Math.min(segs - 0.0001, u * segs));
    const idx = Math.floor(scaled);
    const lt = scaled - idx;
    const p0 = pts[Math.max(0, idx - 1)];
    const p1 = pts[idx];
    const p2 = pts[Math.min(segs, idx + 1)];
    const p3 = pts[Math.min(segs, idx + 2)];
    return catmullRom(p0, p1, p2, p3, lt);
  }

  // Smooth non-linear timing: snappy launch -> buoyant hang-time in left turn -> brisk accelerating sweep out
  function warpTime(t) {
    if (t < 0.36) return (t / 0.36) * 0.42;
    if (t < 0.68) return 0.42 + ((t - 0.36) / 0.32) * 0.28;
    const k = (t - 0.68) / 0.32;
    return 0.70 + (k * k * 0.62 + k * 0.38) * 0.30;
  }

  function smoothstep(edge0, edge1, x) {
    const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
    return t * t * (3 - 2 * t);
  }

  function buildRibbonD(points, maxLen, halfW, baseOff, braid, uNow) {
    const slice = points.slice(-maxLen);
    if (slice.length < 3) return '';
    const leftPts = [];
    const rightPts = [];
    const n = slice.length;
    for (let i = 0; i < n; i++) {
      const p = slice[i];
      const frac = i / (n - 1);
      const taper = Math.pow(frac, 1.35) * halfW;
      const lat = baseOff * (0.45 + 0.55 * frac) + braid * Math.sin(frac * 4.2 - uNow * 11.0);
      const cx = p.x + p.nx * lat;
      const cy = p.y + p.ny * lat;
      leftPts.push(`${(cx + p.nx * taper).toFixed(1)},${(cy + p.ny * taper).toFixed(1)}`);
      rightPts.unshift(`${(cx - p.nx * taper).toFixed(1)},${(cy - p.ny * taper).toFixed(1)}`);
    }
    return `M${leftPts.join('L')}L${rightPts.join('L')}Z`;
  }

  const duration = 1180;
  const startTime = performance.now();
  const trailHistory = [];
  let modalOpened = false;
  let finished = false;

  function triggerHandoffModal() {
    if (modalOpened) return;
    modalOpened = true;
    overlay.classList.add('is-handoff');
    if (typeof onComplete === 'function') onComplete();
  }

  function cleanup() {
    if (finished) return;
    finished = true;
    triggerHandoffModal();
    overlay.classList.remove('is-active');
    if (triggerEl) triggerEl.classList.remove('is-launching');
    setTimeout(() => {
      overlay.remove();
      isApplyFlightPlaying = false;
    }, 220);
  }

  function frame(now) {
    const rawT = Math.min(1, (now - startTime) / duration);
    const u = warpTime(rawT);
    const [px, py] = samplePath(u);
    const [px2, py2] = samplePath(Math.min(1, u + 0.015));
    const dx = px2 - px;
    const dy = py2 - py;
    const len = Math.hypot(dx, dy) || 1;
    const ux = dx / len;
    const uy = dy / len;
    const nx = -uy;
    const ny = ux;

    const deg = (Math.atan2(dy, dx) * 180) / Math.PI + 168.35;
    // Continuous 0 -> 180 deg 3D roll through the counterclockwise bank keeps plane right-side-up on exit
    const rotX = smoothstep(0.36, 0.72, u) * 180;
    const rotY = Math.sin(smoothstep(0.32, 0.76, u) * Math.PI) * 24;
    const scale = u < 0.16 ? 0.44 + (u / 0.16) * 0.72 : 1.16 - Math.max(0, u - 0.76) * 0.55;

    planeEl.style.transform = `translate3d(${px.toFixed(1)}px, ${py.toFixed(1)}px, 0) translate(-50%, -50%) perspective(620px) rotateZ(${deg.toFixed(1)}deg) rotateX(${rotX.toFixed(1)}deg) rotateY(${rotY.toFixed(1)}deg) scale(${scale.toFixed(3)})`;
    planeEl.style.opacity = rawT > 0.88 ? String(Math.max(0, (1 - rawT) / 0.12)) : '1';

    const tailX = px - ux * 22 * scale;
    const tailY = py - uy * 22 * scale;
    trailHistory.push({ x: tailX, y: tailY, nx, ny });
    if (trailHistory.length > 26) trailHistory.shift();

    const stretchBoost = u > 0.72 ? 1.25 : u > 0.42 && u < 0.7 ? 0.82 : 1.0;
    for (let i = 0; i < trailSpecs.length; i++) {
      const spec = trailSpecs[i];
      const maxLen = Math.max(6, Math.round(spec.maxLen * stretchBoost));
      trailPaths[i].setAttribute('d', buildRibbonD(trailHistory, maxLen, spec.width, spec.baseOff, spec.braid, u));
    }

    // As plane rockets toward right edge, glide Admission modal in directly from the right side
    if (rawT >= 0.62 && !modalOpened) {
      triggerHandoffModal();
    }

    if (rawT < 1) {
      requestAnimationFrame(frame);
    } else {
      cleanup();
    }
  }

  requestAnimationFrame(frame);
}

function initModals() {
  // Delegated trigger for all static & dynamic [data-open-modal] buttons
  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-open-modal]');
    if (trigger) {
      e.preventDefault();
      const modalId = trigger.getAttribute('data-open-modal');
      if (
        modalId === 'admissionModal' &&
        trigger.closest('.header-actions') &&
        window.innerWidth <= 768 &&
        !window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ) {
        playMobileApplyFlight(trigger, () => openModal('admissionModal', { fromFlight: true }));
        return;
      }
      const courseTitle = trigger.getAttribute('data-course-title');
      if (modalId === 'admissionModal' && courseTitle) {
        const deptTitle = trigger.getAttribute('data-course-dept') || '';
        const specsAttr = trigger.getAttribute('data-course-specs') || '';
        const specializations = specsAttr ? specsAttr.split('|').map(s => s.trim()).filter(Boolean) : [];
        openModal(modalId, { courseTitle, deptTitle, specializations });
      } else {
        openModal(modalId);
      }
    }
  });

  // Close when clicking any modal backdrop (supports dynamically created modals too)
  document.addEventListener('click', (e) => {
    if (e.target.classList && e.target.classList.contains('modal-backdrop')) {
      e.target.classList.remove('open');
    }
  });
}

window.openModal = function(modalId, options) {
  ensureGlobalModals();
  // Close mobile drawer if open so modals are never covered on mobile/tablet
  const mobileDrawer = document.querySelector('.mobile-nav-drawer');
  const mobileBackdrop = document.querySelector('.mobile-drawer-backdrop');
  if (mobileDrawer) mobileDrawer.classList.remove('open');
  if (mobileBackdrop) mobileBackdrop.classList.remove('open');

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
  if (modalId === 'feeScheduleModal') {
    ensureFeeScheduleContent();
  }
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.toggle('flight-handoff', Boolean(options && options.fromFlight));
    if (options && options.fromFlight) {
      void modal.offsetWidth;
    }
    modal.classList.add('open');
  }
};

window.closeModal = function(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) modal.classList.remove('open', 'flight-handoff');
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
    { title: 'B.Sc. Nursing (Basic 4 Years)', url: 'programs.html#bsc-nursing', cat: 'Nursing' },
    { title: 'Post Basic B.Sc. Nursing (P.B.B.Sc)', url: 'programs.html#pbbsc-nursing', cat: 'Nursing' },
    { title: 'M.Sc. Nursing (5 Clinical Specialties)', url: 'programs.html#msc-nursing', cat: 'Nursing' },
    { title: 'GNM (General Nursing & Midwifery)', url: 'programs.html#gnm', cat: 'Nursing' },
    { title: 'Pharmacy — B.Pharm, Lateral Entry & D.Pharm', url: 'programs.html#pharmacy', cat: 'Pharmacy' },
    { title: 'Paramedical — DMLT, DDT, DMIT, DHI & DOT&AT', url: 'programs.html#paramedical', cat: 'Paramedical' },
    { title: 'Engineering — BE/B.Tech CSE, AI&ML, AI&DS, ECE, ISE, VLSI Design & Tech', url: 'programs.html#engineering', cat: 'Engineering' },
    { title: 'MBA Programs (Dual & Healthcare Administration)', url: 'programs.html#management', cat: 'Management' },
    { title: 'BBA, BCA & B.Com Undergraduate Degrees', url: 'programs.html#management', cat: 'Management & IT' },
    { title: 'PU College — PCMC, PCMB, K-CET, NEET & IIT-JEE', url: 'programs.html#puc', cat: 'PU College' },
    { title: 'Eligibility Criteria 2027-28 (All Courses)', url: 'admissions.html#eligibility', cat: 'Admissions' },
    { title: 'Admissions 2027-28 & Online Application', url: 'admissions.html', cat: 'Admissions' },
    { title: 'Training & Placement — Department Partners (IBM, Microsoft, AWS, Cisco, NVIDIA)', url: 'placements.html#department-training', cat: 'Training & Placement' },
    { title: 'Hospital Clinical Training & OSCE Labs (1000+ Beds)', url: 'placements.html#hospitals', cat: 'Training & Placement' },
    { title: 'Simulation Labs & Infrastructure', url: 'campus-life.html#infrastructure', cat: 'Campus Life' },
    { title: 'Hostels & Campus Accommodation', url: 'campus-life.html#hostels', cat: 'Facilities' },
    { title: 'Helinet Digital Medical Library', url: 'campus-life.html#library', cat: 'Library' },
    { title: 'Global Placements, International Pathways & Recruiters', url: 'placements.html', cat: 'Training & Placement' },
    { title: 'About Banaswadi Group of Institutions (BGI)', url: 'about.html', cat: 'Institutional' },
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
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');
    document.body.appendChild(toast);
  }
  toast.innerHTML = `<svg class="bgi-icon" viewBox="0 0 512 512" aria-hidden="true"><path fill="currentColor" d="M256 512a256 256 0 1 1 0-512 256 256 0 1 1 0 512zM374 145.7c-10.7-7.8-25.7-5.4-33.5 5.3L221.1 315.2 169 263.1c-9.4-9.4-24.6-9.4-33.9 0s-9.4 24.6 0 33.9l72 72c5 5 11.8 7.5 18.8 7s13.4-4.1 17.5-9.8L379.3 179.2c7.8-10.7 5.4-25.7-5.3-33.5z"/></svg> <span>${escapeHtml(String(msg || ''))}</span>`;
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
  // Always enable anchor smooth scrolling (works on mobile/touch & desktop alike)
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (href && href.length > 1 && !href.startsWith('#!')) {
        const target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          if (globalLenis && !prefersReducedMotion) {
            globalLenis.scrollTo(target, { offset: -70, duration: 0.85 });
          } else {
            const top = target.getBoundingClientRect().top + window.scrollY - 70;
            window.scrollTo({ top, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
          }
        }
      }
    });
  });

  if (prefersReducedMotion) return;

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

    // Notify listeners or update progress
    globalLenis.on('scroll', (e) => {
      updateScrollProgress(e.progress);
      window.dispatchEvent(new CustomEvent('lenisScroll', { detail: e }));
    });
  }

  if (typeof Lenis === 'undefined') {
    if (isTouchDevice) return;
    let lenisLoaded = false;
    function loadLenis() {
      if (lenisLoaded) return;
      lenisLoaded = true;
      const script = document.createElement('script');
      script.src = 'assets/js/lenis.min.js?v=20261216';
      script.onload = setupLenis;
      document.head.appendChild(script);
    }
    window.addEventListener('wheel', loadLenis, { once: true, passive: true });
    window.addEventListener('keydown', loadLenis, { once: true, passive: true });
  } else {
    setupLenis();
  }
}

/* ==========================================================================
   12. TOP SCROLL PROGRESS INDICATOR (Spring Options: 280 / 18 / 0.3)
   ========================================================================== */
const scrollProgressSpring = {
  stiffness: 280,
  damping: 18,
  mass: 0.3,
  current: 0,
  target: 0,
  velocity: 0,
  rafId: null,
  lastTime: 0,
  fillEl: null
};

function stepScrollProgressSpring(now) {
  const s = scrollProgressSpring;
  if (!s.fillEl) {
    s.fillEl = document.querySelector('.scroll-progress-fill');
  }

  const dt = s.lastTime ? Math.min(0.032, (now - s.lastTime) / 1000) : 0.016;
  s.lastTime = now;

  const force = -s.stiffness * (s.current - s.target);
  const damper = -s.damping * s.velocity;
  const accel = (force + damper) / s.mass;
  s.velocity += accel * dt;
  s.current += s.velocity * dt;

  const settled = Math.abs(s.target - s.current) < 0.0002 && Math.abs(s.velocity) < 0.0002;
  if (settled) {
    s.current = s.target;
    s.velocity = 0;
  }

  if (s.fillEl) {
    const clamped = Math.max(0, Math.min(1, s.current));
    s.fillEl.style.transform = `scaleX(${clamped})`;
  }

  if (!settled) {
    s.rafId = requestAnimationFrame(stepScrollProgressSpring);
  } else {
    s.rafId = null;
    s.lastTime = 0;
  }
}

function initScrollProgress() {
  let bar = document.querySelector('.global-scroll-progress');
  if (!bar) {
    bar = document.createElement('div');
    bar.className = 'global-scroll-progress';
    bar.innerHTML = '<div class="scroll-progress-fill"></div>';
    document.body.appendChild(bar);
  }
  scrollProgressSpring.fillEl = bar.querySelector('.scroll-progress-fill');

  let rafPending = false;
  function syncNativeScroll() {
    if (globalLenis || rafPending) return;
    rafPending = true;
    requestAnimationFrame(() => {
      rafPending = false;
      const docHeight = Math.max(document.body.scrollHeight, document.documentElement.scrollHeight);
      const viewHeight = document.documentElement.clientHeight || window.innerHeight || 0;
      const scrollH = docHeight - viewHeight;
      const scrollTop = Math.max(0, window.scrollY || window.pageYOffset || document.documentElement.scrollTop || 0);
      const progress = scrollH > 0 ? scrollTop / scrollH : 0;
      updateScrollProgress(progress);
    });
  }

  window.addEventListener('scroll', syncNativeScroll, { passive: true });
  window.addEventListener('resize', syncNativeScroll, { passive: true });
  window.addEventListener('orientationchange', syncNativeScroll, { passive: true });
  if (window.visualViewport) {
    window.visualViewport.addEventListener('resize', syncNativeScroll, { passive: true });
  }
  if ((window.scrollY || window.pageYOffset || 0) > 0) {
    syncNativeScroll();
  }
}

function updateScrollProgress(progress) {
  const p = Math.max(0, Math.min(1, progress || 0));
  const s = scrollProgressSpring;
  s.target = p;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    s.current = p;
    s.velocity = 0;
    if (s.fillEl) s.fillEl.style.transform = `scaleX(${p})`;
    return;
  }
  if (!s.rafId) {
    s.lastTime = 0;
    s.rafId = requestAnimationFrame(stepScrollProgressSpring);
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
    '.founder-quote-box'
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
    '.alumni-cards-grid'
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
  let inView = false;
  let lastActiveIndex = -1;
  let lastScrubState = null;

  function updateHallmarksOnScroll() {
    ticking = false;
    if (!inView && 'IntersectionObserver' in window) return;

    const vh = window.innerHeight;
    const focalY = vh * 0.44; // Target focal line in upper-middle viewport

    // Batch ALL layout reads before ANY DOM writes to avoid forced reflows
    const secRect = section.getBoundingClientRect();
    const rowRects = rows.map(row => row.getBoundingClientRect());

    let nextScrubState = lastScrubState;
    if (scrubText) {
      if (secRect.top < vh * 0.72 && secRect.bottom > vh * 0.2) {
        nextScrubState = true;
      } else if (secRect.top > vh * 0.85) {
        nextScrubState = false;
      }
    }

    let activeIndex = 0;
    let minDistance = Infinity;
    rowRects.forEach((rect, idx) => {
      const rowCenter = rect.top + rect.height * 0.5;
      const dist = Math.abs(rowCenter - focalY);
      if (dist < minDistance) {
        minDistance = dist;
        activeIndex = idx;
      }
    });

    // Apply DOM writes only when state changes
    if (scrubText && nextScrubState !== lastScrubState) {
      lastScrubState = nextScrubState;
      scrubText.classList.toggle('active-scrub', Boolean(nextScrubState));
    }

    if (activeIndex !== lastActiveIndex) {
      lastActiveIndex = activeIndex;
      rows.forEach((row, idx) => {
        row.classList.toggle('in-spotlight', idx === activeIndex);
      });

      const activeRow = rows[activeIndex];
      if (activeRow) {
        const stepNum = activeRow.getAttribute('data-hallmark') || (activeIndex + 1).toString().padStart(2, '0');
        const title = activeRow.getAttribute('data-title') || '';

        if (dockStep) dockStep.textContent = stepNum + ' / ' + rows.length.toString().padStart(2, '0');
        if (dockTitle) dockTitle.textContent = title;
        if (dockBar) dockBar.style.transform = 'scaleX(' + ((activeIndex + 1) / rows.length).toFixed(4) + ')';
      }
    }
  }

  function requestTick() {
    if (!ticking) {
      requestAnimationFrame(updateHallmarksOnScroll);
      ticking = true;
    }
  }

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      inView = entries.some(e => e.isIntersecting);
      if (inView) requestTick();
    }, { rootMargin: '250px 0px' });
    io.observe(section);
  } else {
    inView = true;
    requestTick();
  }

  window.addEventListener('scroll', requestTick, { passive: true });
  window.addEventListener('resize', requestTick, { passive: true });
  window.addEventListener('lenisScroll', requestTick, { passive: true });

  if (window.globalLenis && typeof window.globalLenis.on === 'function') {
    window.globalLenis.on('scroll', requestTick);
  }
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

  // Start rotation after initial load settles so above-the-fold stays steady
  let startTimer = setTimeout(startRotator, 5000);

  // Expose hero rotator controls on window
  window.heroRotator = {
    cycleNextText,
    startRotator,
    stopRotator: function() {
      if (startTimer) {
        clearTimeout(startTimer);
        startTimer = null;
      }
      stopRotator();
    },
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
      const isSelected = idx === activeIndex;
      dot.classList.toggle('active', isSelected);
      dot.setAttribute('aria-selected', isSelected ? 'true' : 'false');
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
   CAMPUS TOUR HORIZONTAL EXPANDING ACCORDION
   ========================================================================== */
function initCampusTourAccordion() {
  const deck = document.getElementById('campusPillarsDeck');
  if (!deck) return;

  const cards = Array.from(deck.querySelectorAll('.campus-pillar-card'));
  if (!cards.length) return;

  let activeIdx = Math.max(0, cards.findIndex(c => c.classList.contains('is-active')));

  function setActive(index) {
    activeIdx = ((index % cards.length) + cards.length) % cards.length;
    cards.forEach((card, i) => {
      const isCurrent = i === activeIdx;
      card.classList.toggle('is-active', isCurrent);
      const trigger = card.querySelector('.campus-pillar-trigger');
      if (trigger) {
        trigger.setAttribute('aria-expanded', isCurrent ? 'true' : 'false');
      }
    });
  }

  cards.forEach((card, idx) => {
    const trigger = card.querySelector('.campus-pillar-trigger');
    card.addEventListener('pointerenter', (e) => {
      if (e.pointerType === 'touch') return;
      if (idx !== activeIdx) {
        setActive(idx);
      }
    });

    card.addEventListener('click', (e) => {
      if (e.target.closest('a.campus-pillar-btn')) return;
      if (idx !== activeIdx) {
        setActive(idx);
      }
    });

    if (trigger) {
      trigger.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          setActive(activeIdx + 1);
          const nextTrig = cards[activeIdx].querySelector('.campus-pillar-trigger');
          if (nextTrig) nextTrig.focus();
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          setActive(activeIdx - 1);
          const prevTrig = cards[activeIdx].querySelector('.campus-pillar-trigger');
          if (prevTrig) prevTrig.focus();
        }
      });
    }
  });

  setActive(activeIdx);
}

/* ==========================================================================
   DISCLOSURE CARDS (Pharmacy Sciences Spring Reveal)
   ========================================================================== */
function initDisclosureCards() {
  const cards = document.querySelectorAll('[data-disclosure-card]');
  if (!cards.length) return;

  cards.forEach(card => {
    const trigger = card.querySelector('.disclosure-trigger');

    function toggleCard() {
      const nextState = !card.classList.contains('is-open');
      card.classList.toggle('is-open', nextState);
      if (trigger) {
        trigger.setAttribute('aria-expanded', nextState ? 'true' : 'false');
      }
    }

    card.addEventListener('click', (e) => {
      if (e.target.closest('.disclosure-cta-btn')) return;
      if (e.target.closest('.disclosure-trigger')) {
        e.stopPropagation();
      }
      toggleCard();
    });
  });
}

/* ==========================================================================
   LAZY GOOGLE MAPS IFRAME LOADER (Defers 230 KiB JS until near viewport)
   ========================================================================== */
function initLazyCampusMap() {
  const iframe = document.querySelector('iframe.location-map-frame[data-src]');
  const section = document.getElementById('campus-location') || iframe;
  if (!iframe || !section) return;

  let loaded = false;
  function loadMap() {
    if (loaded) return;
    loaded = true;
    const src = iframe.getAttribute('data-src');
    if (src) {
      iframe.setAttribute('src', src);
      iframe.removeAttribute('data-src');
    }
  }

  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver((entries) => {
      if (entries.some(e => e.isIntersecting)) {
        loadMap();
        obs.disconnect();
      }
    }, { rootMargin: '250px 0px' });
    obs.observe(section);
  } else {
    loadMap();
  }

  section.addEventListener('pointerenter', loadMap, { once: true, passive: true });
  section.addEventListener('click', loadMap, { once: true, passive: true });
}

/* ==========================================================================
   LAZY MARQUEE DUPLICATION FOR #placements (Keeps initial DOM lean)
   ========================================================================== */
function initLazyRecruiterMarquees() {
  const accred = document.getElementById('accreditations');
  const alumni = document.getElementById('alumni-spotlights');
  const section = document.getElementById('placements');

  function eagerImgs(root) {
    if (!root) return;
    root.querySelectorAll('img[loading="lazy"]').forEach(img => {
      img.loading = 'eager';
    });
  }

  let accredCloned = false;
  function hydrateAccred() {
    if (!accred || accredCloned) return;
    accredCloned = true;
    eagerImgs(accred);
    const track = accred.querySelector('.accred-stream-track');
    if (track && track.children.length > 0 && !track.querySelector('[aria-hidden="true"]')) {
      const frag = document.createDocumentFragment();
      Array.from(track.children).forEach(card => {
        const dup = card.cloneNode(true);
        dup.setAttribute('aria-hidden', 'true');
        dup.querySelectorAll('img').forEach(img => { img.loading = 'eager'; });
        frag.appendChild(dup);
      });
      track.appendChild(frag);
    }
  }

  let alumniHydrated = false;
  function hydrateAlumni() {
    if (!alumni || alumniHydrated) return;
    alumniHydrated = true;
    eagerImgs(alumni);
  }

  let cloned = false;
  function hydrateMarquees() {
    if (!section || cloned) return;
    cloned = true;
    eagerImgs(section);
    section.querySelectorAll('.recruiters-slider-track[data-marquee-clone="true"]').forEach(track => {
      if (track.children.length > 0 && !track.querySelector('[aria-hidden="true"]')) {
        const frag = document.createDocumentFragment();
        Array.from(track.children).forEach(card => {
          const dup = card.cloneNode(true);
          dup.setAttribute('aria-hidden', 'true');
          dup.querySelectorAll('img').forEach(img => { img.loading = 'eager'; });
          frag.appendChild(dup);
        });
        track.appendChild(frag);
      }
    });
  }

  function hydrateAll() {
    hydrateAccred();
    hydrateAlumni();
    hydrateMarquees();
  }

  if ('IntersectionObserver' in window) {
    if (accred) {
      const aObs = new IntersectionObserver((entries) => {
        if (entries.some(e => e.isIntersecting)) {
          hydrateAccred();
          aObs.disconnect();
        }
      }, { rootMargin: '250px 0px' });
      aObs.observe(accred);
    }
    if (alumni) {
      const tObs = new IntersectionObserver((entries) => {
        if (entries.some(e => e.isIntersecting)) {
          hydrateAlumni();
          tObs.disconnect();
        }
      }, { rootMargin: '400px 0px' });
      tObs.observe(alumni);
    }
    if (section) {
      const obs = new IntersectionObserver((entries) => {
        if (entries.some(e => e.isIntersecting)) {
          hydrateMarquees();
          obs.disconnect();
        }
      }, { rootMargin: '400px 0px' });
      obs.observe(section);
    }
  } else {
    hydrateAll();
  }

  if (document.readyState === 'complete') {
    setTimeout(hydrateAll, 5000);
  } else {
    window.addEventListener('load', () => {
      setTimeout(hydrateAll, 5000);
    }, { once: true });
  }
}
