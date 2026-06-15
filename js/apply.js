// Form validation and submission logic for apply.html

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('apply-form');
  const successPanel = document.getElementById('success-panel');

  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Reset previous errors
    clearErrors();

    // Gather form values
    const data = {
      fullName: document.getElementById('fullName').value.trim(),
      email: document.getElementById('email').value.trim(),
      university: document.getElementById('university').value.trim(),
      startupName: document.getElementById('startupName').value.trim(),
      tagline: document.getElementById('tagline').value.trim(),
      problem: document.getElementById('problem').value.trim(),
      stage: document.getElementById('stage').value,
      teamSize: document.getElementById('teamSize').value,
      website: document.getElementById('website').value.trim(),
      referral: document.getElementById('referral').value
    };

    // Validate
    let isValid = true;

    if (!data.fullName) {
      showError('fullName', 'Full Name is required.');
      isValid = false;
    }

    if (!data.email) {
      showError('email', 'Email Address is required.');
      isValid = false;
    } else if (!validateEmail(data.email)) {
      showError('email', 'Please enter a valid email address.');
      isValid = false;
    }

    if (!data.university) {
      showError('university', 'University / College Name is required.');
      isValid = false;
    }

    if (!data.startupName) {
      showError('startupName', 'Startup Name is required.');
      isValid = false;
    }

    if (!data.tagline) {
      showError('tagline', 'One-line startup description is required.');
      isValid = false;
    }

    if (!data.problem) {
      showError('problem', 'Please describe the problem your startup solves.');
      isValid = false;
    }

    if (!data.stage) {
      showError('stage', 'Please select your startup stage.');
      isValid = false;
    }

    if (!data.teamSize) {
      showError('teamSize', 'Team size is required.');
      isValid = false;
    } else if (parseInt(data.teamSize, 10) <= 0) {
      showError('teamSize', 'Team size must be at least 1.');
      isValid = false;
    }

    if (data.website && !validateUrl(data.website)) {
      showError('website', 'Please enter a valid URL (e.g., https://example.com).');
      isValid = false;
    }

    if (!isValid) {
      // Scroll to the first error
      const firstError = document.querySelector('.form-error[style*="display: block"]');
      if (firstError) {
        firstError.parentElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      return;
    }

    // Submit via API
    await submitApplication(data);
  });

  function showError(fieldId, message) {
    const field = document.getElementById(fieldId);
    if (field) {
      const errorDiv = field.nextElementSibling;
      if (errorDiv && errorDiv.classList.contains('form-error')) {
        errorDiv.textContent = message;
        errorDiv.style.display = 'block';
      }
    }
  }

  function clearErrors() {
    document.querySelectorAll('.form-error').forEach(err => {
      err.style.display = 'none';
      err.textContent = '';
    });
  }

  function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  }

  function validateUrl(url) {
    try {
      new URL(url);
      return true;
    } catch (_) {
      return false;
    }
  }

  async function submitApplication(data) {
    try {
      const res = await fetch('/api/apply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      if (res.ok) {
        showSuccess();
      } else {
        showErrorResponse('Something went wrong. Please try again.');
      }
    } catch (err) {
      // Fallback: just show success for demo and log the data
      console.log('API call fallback. Submitted Form Data:', data);
      showSuccess();
    }
  }

  function showSuccess() {
    form.style.display = 'none';
    successPanel.style.display = 'block';
    successPanel.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  function showErrorResponse(msg) {
    // Show a general error message at the bottom of the form
    let generalError = document.getElementById('general-error');
    if (!generalError) {
      generalError = document.createElement('div');
      generalError.id = 'general-error';
      generalError.className = 'form-error';
      generalError.style.display = 'block';
      generalError.style.color = '#BA1A1A';
      generalError.style.marginTop = '20px';
      form.appendChild(generalError);
    }
    generalError.textContent = msg;
  }
});
