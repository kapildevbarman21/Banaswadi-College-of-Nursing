/**
 * Banaswadi College of Nursing - Form Submission & Validation Handler
 */

document.addEventListener('DOMContentLoaded', () => {
  initAdmissionForm();
  initCallbackForm();
  initContactForm();
  initNewsletterForm();
});

function initAdmissionForm() {
  const form = document.getElementById('admissionsApplyForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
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

    if (specSelect && !specSelect.disabled && specSelect.required && !specialization) {
      alert('Please select a specialization.');
      return;
    }

    const displayCourse = specialization ? `${course} — ${specialization}` : course;

    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Sending Inquiry...';

    setTimeout(() => {
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalText;
      closeModal('admissionModal');
      form.reset();

      // Show comprehensive success modal
      showAdmissionSuccessModal(fullName, displayCourse);
    }, 1000);
  });
}

function initCallbackForm() {
  const form = document.getElementById('callbackRequestForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = form.querySelector('[name="cb_name"]')?.value.trim();
    const phone = form.querySelector('[name="cb_phone"]')?.value.trim();

    if (!name || !phone) {
      alert('Please provide your name and phone number.');
      return;
    }

    const btn = form.querySelector('button[type="submit"]');
    btn.disabled = true;
    btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Requesting...';

    setTimeout(() => {
      btn.disabled = false;
      btn.innerHTML = 'Request Call Back';
      closeModal('callbackModal');
      form.reset();
      showToast(`Thank you ${name}! Our admissions counselor will call you within 2 business hours.`);
    }, 1000);
  });
}

function initContactForm() {
  const form = document.getElementById('contactPageForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    btn.disabled = true;
    btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Sending message...';

    setTimeout(() => {
      btn.disabled = false;
      btn.innerHTML = '<i class="fa-solid fa-paper-plane"></i> Send Message';
      form.reset();
      showToast('Your message has been sent successfully! Our administrative office will get back to you shortly.');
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
      input.value = '';
      showToast('Thank you for subscribing to Banaswadi Nursing academic updates & CNE alerts!');
    }
  });
}

function showAdmissionSuccessModal(applicantName, courseName) {
  let modal = document.getElementById('applicationSuccessModal');
  const appNo = 'BCN-2027-' + Math.floor(100000 + Math.random() * 900000);

  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'applicationSuccessModal';
    modal.className = 'modal-backdrop';
    document.body.appendChild(modal);
  }

  modal.innerHTML = `
    <div class="modal-content-card query-modal-card" style="text-align:center; max-width:460px;">
      <div style="width:56px; height:56px; background:var(--med-green-light); color:var(--med-green); border-radius:var(--radius-full); display:flex; align-items:center; justify-content:center; font-size:1.6rem; margin:0 auto 1rem auto;">
        <i class="fa-solid fa-check"></i>
      </div>
      <h3 style="font-size:1.35rem; font-weight:700; color:var(--primary-navy); margin-bottom:0.4rem;">Inquiry Received</h3>
      <p style="color:var(--text-muted); font-size:0.9rem; line-height:1.5; margin-bottom:1.25rem;">
        Thank you, <strong>${applicantName}</strong>. Your inquiry for <strong>${courseName}</strong> has been received for the 2027–2028 session.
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
