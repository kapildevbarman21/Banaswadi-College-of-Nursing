/**
 * Banaswadi Group of Institutions (BGI) - Form Submission, Lead Delivery & Attribution Handler
 */

const BGI_GOOGLE_SHEET_URL = 'https://script.google.com/macros/s/AKfycbzguH6SgbXM9hJrhF_ug6hedrJY4jo_0d-7P-Kl3wdktEACwO24mKQNMIxOOMZ1pJLE/exec';
const BGI_LEAD_ENDPOINT = 'https://formsubmit.co/ajax/info@banaswadigroupofinstitutions.com';
const BGI_WHATSAPP_NUMBER = '919366194139';

document.addEventListener('DOMContentLoaded', () => {
  captureAdAttribution();
  initContactClickTracking();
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

/** Persist UTM & ad click IDs across pages in the same session. */
function captureAdAttribution() {
  try {
    const params = new URLSearchParams(window.location.search);
    const keys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid', 'fbclid'];
    const found = {};
    keys.forEach(k => {
      const val = params.get(k);
      if (val) found[k] = val;
    });
    if (Object.keys(found).length > 0) {
      sessionStorage.setItem('bgi_ad_attribution', JSON.stringify(found));
    }
  } catch (err) {
    // Ignore storage restriction errors in private browsing modes.
  }
}

function getAdAttribution() {
  try {
    return JSON.parse(sessionStorage.getItem('bgi_ad_attribution') || '{}');
  } catch (err) {
    return {};
  }
}

/** Push structured conversion events when GTM/GA4/Google Ads/Meta tags are configured. */
function trackBgiEvent(eventName, details) {
  try {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: eventName, ...details });
    if (typeof window.gtag === 'function') {
      window.gtag('event', eventName, details);
    }
    if (typeof window.fbq === 'function' && eventName === 'generate_lead') {
      window.fbq('track', 'Lead', details);
    }
  } catch (err) {
    // Never fail form UX due to third-party tag state.
  }
}

function initContactClickTracking() {
  document.addEventListener('click', (e) => {
    const link = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    if (!link) return;
    const href = link.getAttribute('href') || '';
    if (href.includes('wa.me/')) {
      trackBgiEvent('bgi_whatsapp_click', { link_url: href, ...getAdAttribution() });
    } else if (href.startsWith('tel:')) {
      trackBgiEvent('bgi_phone_click', { link_url: href, ...getAdAttribution() });
    }
  });
}

/** Send lead to Google Sheet + Gmail Apps Script first, falling back to FormSubmit if needed. */
async function submitBgiLead(subject, payload) {
  const attribution = getAdAttribution();
  const body = {
    _subject: subject,
    _template: 'table',
    _captcha: 'false',
    page_url: window.location.href,
    ...payload,
    ...attribution
  };

  trackBgiEvent('generate_lead', {
    form_subject: subject,
    course: payload.course || payload.program || 'General',
    ...attribution
  });

  // 1. Primary: Google Sheet + Gmail Notification Apps Script (CORS simple text/plain POST)
  if (BGI_GOOGLE_SHEET_URL) {
    const gsController = new AbortController();
    const gsTimer = setTimeout(() => gsController.abort(), 9000);
    try {
      const res = await fetch(BGI_GOOGLE_SHEET_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(body),
        signal: gsController.signal
      });
      const redirectedToLogin = res.url && res.url.includes('accounts.google.com');
      if (res.ok && !redirectedToLogin) {
        const text = await res.text();
        try {
          const parsed = JSON.parse(text);
          if (parsed && parsed.status === 'ok') return true;
        } catch (parseErr) {
          // Non-JSON HTML (e.g., permission screen) falls through to FormSubmit fallback.
        }
      }
    } catch (err) {
      // Fall through cleanly to FormSubmit backup.
    } finally {
      clearTimeout(gsTimer);
    }
  }

  // 2. Fallback: FormSubmit AJAX email delivery
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);
  try {
    const res = await fetch(BGI_LEAD_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json'
      },
      body: JSON.stringify(body),
      signal: controller.signal
    });
    return res.ok;
  } catch (err) {
    return false;
  } finally {
    clearTimeout(timer);
  }
}

function buildWhatsAppUrl(summaryText) {
  return `https://wa.me/${BGI_WHATSAPP_NUMBER}?text=${encodeURIComponent(summaryText)}`;
}

function initAdmissionForm() {
  document.addEventListener('submit', async (e) => {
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

    const waSummary = `Hello BGI Admissions, I submitted an inquiry for ${displayCourse}. Name: ${fullName}, Phone: ${phone}, Email: ${email}`;
    const delivered = await submitBgiLead(`BGI Admission Inquiry: ${displayCourse}`, {
      form_type: 'Admission Modal',
      full_name: fullName,
      email,
      phone,
      course: displayCourse
    });

    submitBtn.disabled = false;
    submitBtn.innerHTML = originalText;
    closeModal('admissionModal');
    form.reset();
    showAdmissionSuccessModal(fullName, displayCourse, waSummary, delivered);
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

  form.addEventListener('submit', async (e) => {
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

    const waSummary = `Hello BGI Admissions, I submitted an application for ${displayCourse}. Student: ${fullName}, Parent: ${parentName}, Phone: ${phone}, Email: ${email}`;
    const delivered = await submitBgiLead(`BGI Application 2027-28: ${displayCourse}`, {
      form_type: 'Admissions Page Application',
      full_name: fullName,
      parent_name: parentName,
      email,
      phone,
      course: displayCourse
    });

    submitBtn.disabled = false;
    submitBtn.innerHTML = originalText;
    form.reset();
    if (specGroup && specSelect) {
      specGroup.style.display = 'none';
      specSelect.disabled = true;
      specSelect.required = false;
    }
    showAdmissionSuccessModal(fullName, displayCourse, waSummary, delivered);
  });
}

function initCallbackForm() {
  document.addEventListener('submit', async (e) => {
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

    const waSummary = `Hello BGI Admissions, please call me back. Name: ${name}, Phone: ${phone}`;
    const delivered = await submitBgiLead(`BGI Callback Request: ${name}`, {
      form_type: 'Callback Modal',
      name,
      phone
    });

    btn.disabled = false;
    btn.innerHTML = 'Request Call Back';
    closeModal('callbackModal');
    form.reset();
    showToast(
      delivered
        ? `Thank you ${name}! Our admissions counselor will call you within 2 business hours.`
        : `Request noted for ${name}. For immediate callback, message +91 93661 94139 on WhatsApp.`
    );
    if (!delivered) window.open(buildWhatsAppUrl(waSummary), '_blank', 'noopener');
  });
}

function initContactForm() {
  const form = document.getElementById('contactPageForm');
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = form.querySelector('[name="name"], input[type="text"]')?.value.trim() || 'Prospective Student';
    const email = form.querySelector('[name="email"], input[type="email"]')?.value.trim();
    const phone = form.querySelector('[name="phone"], input[type="tel"]')?.value.trim();
    const program = form.querySelector('[name="program"]')?.value?.trim() || 'General Enquiry';
    const subject = form.querySelector('[name="subject"]')?.value?.trim() || 'Campus Enquiry';
    const message = form.querySelector('[name="message"]')?.value?.trim() || '';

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

    const delivered = await submitBgiLead(`BGI Contact Enquiry: ${program}`, {
      form_type: 'Contact Page Form',
      name,
      email,
      phone,
      program,
      subject,
      message
    });

    btn.disabled = false;
    btn.innerHTML = '<svg class="bgi-icon" viewBox="0 0 576 512" aria-hidden="true"><path fill="currentColor" d="M536.4-26.3c9.8-3.5 20.6-1 28 6.3s9.8 18.2 6.3 28l-178 496.9c-5 13.9-18.1 23.1-32.8 23.1-14.2 0-27-8.6-32.3-21.7l-64.2-158c-4.5-11-2.5-23.6 5.2-32.6l94.5-112.4c5.1-6.1 4.7-15-.9-20.6s-14.6-6-20.6-.9L229.2 276.1c-9.1 7.6-21.6 9.6-32.6 5.2L38.1 216.8c-13.1-5.3-21.7-18.1-21.7-32.3 0-14.7 9.2-27.8 23.1-32.8l496.9-178z"/></svg> Send Message';
    form.reset();
    showToast(
      delivered
        ? 'Your message has been sent successfully! Our BGI administrative office will get back to you shortly.'
        : 'Saved locally! Please reach us directly on +91 93661 94139 or WhatsApp for fastest response.'
    );
  });
}

function initNewsletterForm() {
  const form = document.getElementById('footerNewsletterForm');
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const input = form.querySelector('input[type="email"]');
    if (input && input.value) {
      const email = input.value.trim();
      if (!isValidEmail(email)) {
        alert('Please enter a valid email address.');
        return;
      }
      await submitBgiLead('BGI Newsletter Subscription', {
        form_type: 'Footer Newsletter',
        email
      });
      input.value = '';
      showToast('Thank you for subscribing to Banaswadi Group of Institutions academic updates & admission alerts!');
    }
  });
}

function showAdmissionSuccessModal(applicantName, courseName, waSummary, delivered) {
  let modal = document.getElementById('applicationSuccessModal');
  const appNo = 'BGI-2027-' + Math.floor(100000 + Math.random() * 900000);
  const safeName = sanitizeText(applicantName);
  const safeCourse = sanitizeText(courseName);
  const waHref = buildWhatsAppUrl(waSummary || `Hello BGI Admissions, inquiry for ${courseName}. Name: ${applicantName}`);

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
          <span style="color:var(--med-green); font-weight:600;">${delivered ? 'Sent to Admissions Desk' : 'Ready via WhatsApp'}</span>
        </div>
      </div>
      <div style="display:flex; gap:0.65rem; flex-wrap:wrap;">
        <a href="${waHref}" target="_blank" rel="noopener" class="btn-primary-apply" style="flex:1; justify-content:center; background:var(--med-green); color:#ffffff;">
          Send via WhatsApp
        </a>
        <button class="btn-primary-apply query-submit-btn" style="flex:1; justify-content:center;" onclick="closeModal('applicationSuccessModal')">
          Done
        </button>
      </div>
    </div>
  `;

  modal.classList.add('open');
}
