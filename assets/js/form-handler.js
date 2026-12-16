/**
 * Banaswadi Group of Institutions (BGI) - Form Submission & Validation Handler
 */

document.addEventListener('DOMContentLoaded', () => {
  initAdmissionForm();
  initAdmissionsPageForm();
  initCallbackForm();
  initContactForm();
  initNewsletterForm();
});

const ADMISSIONS_PAGE_SPECIALIZATIONS = {
  'M.Sc. Nursing': [
    'Medical Surgical Nursing',
    'Obstetrics and Gynaecology (OBG) Nursing',
    'Child Health (Paediatric) Nursing',
    'Psychiatric (Mental Health) Nursing',
    'Community Health Nursing'
  ],
  'MBA Dual': [
    'Finance / HR / Marketing (Dual)',
    'Business Analytics & Data Science',
    'Logistics & Supply Chain Management',
    'Aviation & Airport Management'
  ],
  'BBA': [
    'BBA (General)',
    'Aviation Management',
    'Digital Marketing',
    'Data Analysis',
    'Ecommerce',
    'Logistics'
  ],
  'BCA': [
    'BCA (General)',
    'Artificial Intelligence (AI)',
    'Data Analytics',
    'Ethical Hacking',
    'Cyber Security',
    'Digital Marketing',
    'Cloud Computing',
    'Python'
  ],
  'B.Com': [
    'B.Com (General)',
    'Logistic & Supply Chain',
    'ACCA',
    'CMA',
    'Digital Marketing',
    'Digital Transformation',
    'Ecommerce'
  ],
  'PU Science': [
    'PCMC (Physics, Chemistry, Mathematics, Computer Science)',
    'PCMB (Physics, Chemistry, Mathematics, Biology)'
  ],
  'PU KCET': [
    'PCMC (Physics, Chemistry, Mathematics, Computer Science)',
    'PCMB (Physics, Chemistry, Mathematics, Biology)'
  ]
};

function sanitizeText(str) {
  return String(str || '').replace(/[&<>'"]/g, tag => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[tag] || tag
  ));
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isValidPhone(phone) {
  const digits = phone.replace(/\D/g, '');
  return digits.length >= 10 && digits.length <= 15;
}

function initAdmissionForm() {
  document.addEventListener('submit', (e) => {
    const form = e.target;
    if (!form || form.id !== 'admissionsApplyForm') return;
    e.preventDefault();

    const fullName = form.querySelector('[name="full_name"]')?.value.trim();
    const email = form.querySelector('[name="email"]')?.value.trim();
    const phone = form.querySelector('[name="phone"]')?.value.trim();
    const activeCourseInput = Array.from(form.querySelectorAll('[name="course"]')).find(el => !el.disabled);
    const course = activeCourseInput?.value?.trim();
    const specSelect = form.querySelector('[name="specialization"]');
    const specialization = (specSelect && !specSelect.disabled) ? specSelect.value.trim() : '';

    if (!fullName || !email || !phone || !course) {
      alert('Please fill in all mandatory fields.');
      return;
    }

    if (!isValidEmail(email)) {
      alert('Please enter a valid email address.');
      return;
    }

    if (!isValidPhone(phone)) {
      alert('Please enter a valid 10-digit mobile number.');
      return;
    }

    if (specSelect && !specSelect.disabled && specSelect.required && !specialization) {
      alert('Please select a specialization.');
      return;
    }

    const displayCourse = specialization ? `${course} — ${specialization}` : course;

    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<svg class="bgi-icon bgi-icon-spin" viewBox="0 0 512 512" aria-hidden="true"><path fill="currentColor" d="M208 48a48 48 0 1 1 96 0 48 48 0 1 1 -96 0zm0 416a48 48 0 1 1 96 0 48 48 0 1 1 -96 0zM48 208a48 48 0 1 1 0 96 48 48 0 1 1 0-96zm368 48a48 48 0 1 1 96 0 48 48 0 1 1 -96 0zM75 369.1A48 48 0 1 1 142.9 437 48 48 0 1 1 75 369.1zM75 75A48 48 0 1 1 142.9 142.9 48 48 0 1 1 75 75zM437 369.1A48 48 0 1 1 369.1 437 48 48 0 1 1 437 369.1z"/></svg> Sending Inquiry...';

    setTimeout(() => {
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalText;
      closeModal('admissionModal');
      form.reset();

      showAdmissionSuccessModal(fullName, displayCourse);
    }, 1000);
  });
}

function initAdmissionsPageForm() {
  const form = document.getElementById('admissionsPageForm');
  if (!form) return;

  const courseSelect = form.querySelector('[name="course"]');
  const specGroup = document.getElementById('admissionsPageSpecGroup');
  const specSelect = form.querySelector('[name="specialization"]');

  if (courseSelect && specGroup && specSelect) {
    courseSelect.addEventListener('change', () => {
      const specs = ADMISSIONS_PAGE_SPECIALIZATIONS[courseSelect.value] || [];
      specSelect.innerHTML = '<option value="">-- Choose Specialization --</option>';
      if (specs.length > 0) {
        specs.forEach(spec => {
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
    });
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const fullName = form.querySelector('[name="full_name"]')?.value.trim();
    const parentName = form.querySelector('[name="parent_name"]')?.value.trim();
    const email = form.querySelector('[name="email"]')?.value.trim();
    const phone = form.querySelector('[name="phone"]')?.value.trim();
    const course = courseSelect?.value?.trim();
    const specialization = (specSelect && !specSelect.disabled) ? specSelect.value.trim() : '';

    if (!fullName || !parentName || !email || !phone || !course) {
      alert('Please fill in all mandatory fields.');
      return;
    }

    if (!isValidEmail(email)) {
      alert('Please enter a valid email address.');
      return;
    }

    if (!isValidPhone(phone)) {
      alert('Please enter a valid 10-digit mobile number.');
      return;
    }

    if (specSelect && !specSelect.disabled && specSelect.required && !specialization) {
      alert('Please select a specialization for your chosen program.');
      return;
    }

    const displayCourse = specialization ? `${course} — ${specialization}` : course;
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<svg class="bgi-icon bgi-icon-spin" viewBox="0 0 512 512" aria-hidden="true"><path fill="currentColor" d="M208 48a48 48 0 1 1 96 0 48 48 0 1 1 -96 0zm0 416a48 48 0 1 1 96 0 48 48 0 1 1 -96 0zM48 208a48 48 0 1 1 0 96 48 48 0 1 1 0-96zm368 48a48 48 0 1 1 96 0 48 48 0 1 1 -96 0zM75 369.1A48 48 0 1 1 142.9 437 48 48 0 1 1 75 369.1zM75 75A48 48 0 1 1 142.9 142.9 48 48 0 1 1 75 75zM437 369.1A48 48 0 1 1 369.1 437 48 48 0 1 1 437 369.1z"/></svg> Submitting Application...';

    setTimeout(() => {
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalText;
      form.reset();
      if (specGroup && specSelect) {
        specGroup.style.display = 'none';
        specSelect.disabled = true;
        specSelect.required = false;
      }
      showAdmissionSuccessModal(fullName, displayCourse);
    }, 1000);
  });
}

function initCallbackForm() {
  document.addEventListener('submit', (e) => {
    const form = e.target;
    if (!form || form.id !== 'callbackRequestForm') return;
    e.preventDefault();
    const name = form.querySelector('[name="cb_name"]')?.value.trim();
    const phone = form.querySelector('[name="cb_phone"]')?.value.trim();

    if (!name || !phone) {
      alert('Please provide your name and phone number.');
      return;
    }

    if (!isValidPhone(phone)) {
      alert('Please enter a valid 10-digit mobile number.');
      return;
    }

    const btn = form.querySelector('button[type="submit"]');
    btn.disabled = true;
    btn.innerHTML = '<svg class="bgi-icon bgi-icon-spin" viewBox="0 0 512 512" aria-hidden="true"><path fill="currentColor" d="M208 48a48 48 0 1 1 96 0 48 48 0 1 1 -96 0zm0 416a48 48 0 1 1 96 0 48 48 0 1 1 -96 0zM48 208a48 48 0 1 1 0 96 48 48 0 1 1 0-96zm368 48a48 48 0 1 1 96 0 48 48 0 1 1 -96 0zM75 369.1A48 48 0 1 1 142.9 437 48 48 0 1 1 75 369.1zM75 75A48 48 0 1 1 142.9 142.9 48 48 0 1 1 75 75zM437 369.1A48 48 0 1 1 369.1 437 48 48 0 1 1 437 369.1z"/></svg> Requesting...';

    setTimeout(() => {
      btn.disabled = false;
      btn.innerHTML = 'Request Call Back';
      closeModal('callbackModal');
      form.reset();
      showToast(`Thank you ${sanitizeText(name)}! Our admissions counselor will call you within 2 business hours.`);
    }, 1000);
  });
}

function initContactForm() {
  const form = document.getElementById('contactPageForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = form.querySelector('[name="email"], input[type="email"]')?.value.trim();
    const phone = form.querySelector('[name="phone"], input[type="tel"]')?.value.trim();
    if (email && !isValidEmail(email)) {
      alert('Please enter a valid email address.');
      return;
    }
    if (phone && !isValidPhone(phone)) {
      alert('Please enter a valid 10-digit mobile number.');
      return;
    }

    const btn = form.querySelector('button[type="submit"]');
    btn.disabled = true;
    btn.innerHTML = '<svg class="bgi-icon bgi-icon-spin" viewBox="0 0 512 512" aria-hidden="true"><path fill="currentColor" d="M208 48a48 48 0 1 1 96 0 48 48 0 1 1 -96 0zm0 416a48 48 0 1 1 96 0 48 48 0 1 1 -96 0zM48 208a48 48 0 1 1 0 96 48 48 0 1 1 0-96zm368 48a48 48 0 1 1 96 0 48 48 0 1 1 -96 0zM75 369.1A48 48 0 1 1 142.9 437 48 48 0 1 1 75 369.1zM75 75A48 48 0 1 1 142.9 142.9 48 48 0 1 1 75 75zM437 369.1A48 48 0 1 1 369.1 437 48 48 0 1 1 437 369.1z"/></svg> Sending message...';

    setTimeout(() => {
      btn.disabled = false;
      btn.innerHTML = '<svg class="bgi-icon" viewBox="0 0 576 512" aria-hidden="true"><path fill="currentColor" d="M536.4-26.3c9.8-3.5 20.6-1 28 6.3s9.8 18.2 6.3 28l-178 496.9c-5 13.9-18.1 23.1-32.8 23.1-14.2 0-27-8.6-32.3-21.7l-64.2-158c-4.5-11-2.5-23.6 5.2-32.6l94.5-112.4c5.1-6.1 4.7-15-.9-20.6s-14.6-6-20.6-.9L229.2 276.1c-9.1 7.6-21.6 9.6-32.6 5.2L38.1 216.8c-13.1-5.3-21.7-18.1-21.7-32.3 0-14.7 9.2-27.8 23.1-32.8l496.9-178z"/></svg> Send Message';
      form.reset();
      showToast('Your message has been sent successfully! Our BGI administrative office will get back to you shortly.');
    }, 1200);
  });
}

function initNewsletterForm() {
  const form = document.getElementById('footerNewsletterForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = form.querySelector('input[type="email"]');
    if (input && input.value) {
      if (!isValidEmail(input.value.trim())) {
        alert('Please enter a valid email address.');
        return;
      }
      input.value = '';
      showToast('Thank you for subscribing to Banaswadi Group of Institutions academic updates & admission alerts!');
    }
  });
}

function showAdmissionSuccessModal(applicantName, courseName) {
  let modal = document.getElementById('applicationSuccessModal');
  const appNo = 'BGI-2027-' + Math.floor(100000 + Math.random() * 900000);
  const safeName = sanitizeText(applicantName);
  const safeCourse = sanitizeText(courseName);

  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'applicationSuccessModal';
    modal.className = 'modal-backdrop';
    document.body.appendChild(modal);
  }

  modal.innerHTML = `
    <div class="modal-content-card query-modal-card" style="text-align:center; max-width:460px;">
      <div style="width:56px; height:56px; background:var(--med-green-light); color:var(--med-green); border-radius:var(--radius-full); display:flex; align-items:center; justify-content:center; font-size:1.6rem; margin:0 auto 1rem auto;">
        <svg class="bgi-icon" viewBox="0 0 448 512" aria-hidden="true"><path fill="currentColor" d="M434.8 70.1c14.3 10.4 17.5 30.4 7.1 44.7l-256 352c-5.5 7.6-14 12.3-23.4 13.1s-18.5-2.7-25.1-9.3l-128-128c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l101.5 101.5 234-321.7c10.4-14.3 30.4-17.5 44.7-7.1z"/></svg>
      </div>
      <h3 style="font-size:1.35rem; font-weight:700; color:var(--primary-navy); margin-bottom:0.4rem;">Inquiry Received</h3>
      <p style="color:var(--text-muted); font-size:0.9rem; line-height:1.5; margin-bottom:1.25rem;">
        Thank you, <strong>${safeName}</strong>. Your inquiry for <strong>${safeCourse}</strong> has been received for the 2027–2028 session.
      </p>
      <div style="background:#f8fafc; border:1px solid #e2e8f0; padding:0.85rem 1rem; border-radius:8px; margin-bottom:1.25rem; text-align:left;">
        <div style="display:flex; justify-content:space-between; margin-bottom:0.35rem; font-size:0.82rem;">
          <span style="color:var(--text-light);">Reference No</span>
          <strong style="color:var(--primary-navy);">${appNo}</strong>
        </div>
        <div style="display:flex; justify-content:space-between; font-size:0.82rem;">
          <span style="color:var(--text-light);">Status</span>
          <span style="color:var(--med-green); font-weight:600;">Counselor Assigned</span>
        </div>
      </div>
      <button class="btn-primary-apply query-submit-btn" onclick="closeModal('applicationSuccessModal')">
        Done
      </button>
    </div>
  `;

  modal.classList.add('open');
}
