/**
 * Multi-Step Teacher Registration
 * Handles step navigation, validation, and form submission
 */

// State
let currentStep = 1;
const totalSteps = 5;
const uploadedFiles = {
  profilePhoto: null,
  resume: null,
  idProof: null,
  educationCertificates: null,
  experienceCertificate: null,
  otherDocuments: null
};

// Required fields per step
const requiredFieldsByStep = {
  1: ['firstName', 'lastName', 'dateOfBirth', 'gender'],
  2: ['email', 'phone', 'addressLine1', 'city', 'state', 'pincode'],
  3: ['department', 'designation', 'qualification', 'experience'],
  4: ['employmentType', 'dateOfJoining'],
  5: ['profilePhoto', 'resume', 'idProof']
};

// DOM Elements
const form = document.getElementById('teacherRegistrationForm');
const progressLine = document.getElementById('teacherProgressLine');
const stepIndicators = document.querySelectorAll('.step-indicator');
const formSteps = document.querySelectorAll('.form-step');
const nextBtn = document.getElementById('nextBtn');
const backBtn = document.getElementById('backBtn');
const cancelBtn = document.getElementById('cancelBtn');
const submitBtn = document.getElementById('submitBtn');

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
  showStep(1);
  setupEventListeners();
});

/**
 * Generate unique employee ID
 */
function generateEmployeeId() {
  const employeeId = 'EMP' + Date.now().toString().slice(-6);
  const employeeIdField = document.getElementById('employeeId');
  if (employeeIdField && !employeeIdField.value) {
    employeeIdField.value = employeeId;
  }
}

/**
 * Setup all event listeners
 */
function setupEventListeners() {
  // Navigation buttons
  nextBtn.addEventListener('click', handleNext);
  backBtn.addEventListener('click', handleBack);
  cancelBtn.addEventListener('click', () => window.location.href = baseUrl + '/teachers');

  // Form submission
  form.addEventListener('submit', handleSubmit);

  // File uploads (6 types)
  setupFileUpload('profilePhoto', 'profilePhoto', 2);
  setupFileUpload('resume', 'resume', 5);
  setupFileUpload('idProof', 'idProof', 5);
  setupFileUpload('educationCertificates', 'educationCertificates', 10);
  setupFileUpload('experienceCertificate', 'experienceCertificate', 5);
  setupFileUpload('otherDocuments', 'otherDocuments', 5);
}

/**
 * Show specific step
 */
function showStep(stepNumber) {
  // Hide all steps
  formSteps.forEach(step => step.classList.remove('active'));

  // Show current step
  const currentStepElement = document.querySelector(`.form-step[data-step="${stepNumber}"]`);
  if (currentStepElement) {
    currentStepElement.classList.add('active');
  }

  // Update progress indicator
  updateProgressIndicator(stepNumber);

  // Update navigation buttons
  updateNavigationButtons(stepNumber);

  currentStep = stepNumber;

  // Scroll to top
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/**
 * Update progress indicator
 */
function updateProgressIndicator(stepNumber) {
  stepIndicators.forEach(indicator => {
    const step = parseInt(indicator.dataset.step);
    indicator.classList.remove('active', 'completed');

    if (step === stepNumber) {
      indicator.classList.add('active');
    } else if (step < stepNumber) {
      indicator.classList.add('completed');
      const circle = indicator.querySelector('.step-circle');
      circle.textContent = '✓';
    } else {
      const circle = indicator.querySelector('.step-circle');
      circle.textContent = step;
    }
  });

  // Update progress line
  const progress = ((stepNumber - 1) / (totalSteps - 1)) * 100;
  progressLine.style.width = `${progress}%`;
}

/**
 * Update navigation buttons based on current step
 */
function updateNavigationButtons(stepNumber) {
  if (stepNumber === 1) {
    cancelBtn.style.display = 'inline-flex';
    backBtn.style.display = 'none';
  } else {
    cancelBtn.style.display = 'none';
    backBtn.style.display = 'inline-flex';
  }

  if (stepNumber === totalSteps) {
    nextBtn.style.display = 'none';
    submitBtn.style.display = 'inline-flex';
  } else {
    nextBtn.style.display = 'inline-flex';
    submitBtn.style.display = 'none';
  }
}

/**
 * Handle next button click
 */
function handleNext() {
  if (!validateCurrentStep()) {
    showToast('error', 'Please fill in all required fields marked with *');
    return;
  }

  if (currentStep < totalSteps) {
    showStep(currentStep + 1);
  }
}

/**
 * Handle back button click
 */
function handleBack() {
  if (currentStep > 1) {
    showStep(currentStep - 1);
  }
}

/**
 * Validate current step fields
 */
function validateCurrentStep() {
  const requiredFields = requiredFieldsByStep[currentStep];

  for (const fieldId of requiredFields) {
    const field = document.getElementById(fieldId);

    if (!field) continue;

    if (!field.value || field.value.trim() === '') {
      field.focus();
      return false;
    }
  }

  return true;
}

/**
 * Setup file upload for a document type
 */
function setupFileUpload(inputId, documentType, maxSizeMB) {
  const input = document.getElementById(inputId);
  const card = input.closest('.document-upload-card') || input.closest('.form-group');

  if (!card) {
    console.error('Upload card not found for', inputId);
    return;
  }

  const statusElement = card.querySelector('.document-status');
  if (!statusElement) {
    console.error('Status element not found for', inputId);
    return;
  }

  // Make card clickable
  card.addEventListener('click', (e) => {
    if (e.target !== input) {
      input.click();
    }
  });

  input.addEventListener('change', (e) => {
    const files = e.target.files;

    if (files && files.length > 0) {
      const file = files[0];
      const sizeMB = (file.size / (1024 * 1024)).toFixed(2);

      if (sizeMB > maxSizeMB) {
        showToast('error', `File size exceeds ${maxSizeMB}MB limit`);
        input.value = '';
        return;
      }

      uploadedFiles[documentType] = file;
      card.classList.add('uploaded');
      statusElement.textContent = `Uploaded (${sizeMB} MB)`;
    }
  });
}

/**
 * Handle form submission
 */
async function handleSubmit(e) {
  e.preventDefault();

  if (!validateCurrentStep()) {
    showToast('error', 'Please fill in all required fields');
    return;
  }

  // Generate employee ID if empty
  generateEmployeeId();

  // Collect form data
  const formData = new FormData(form);
  const data = {};

  // Add all text/select fields
  for (const [key, value] of formData.entries()) {
    if (key !== 'submit') {
      data[key] = value;
    }
  }

  try {
    submitBtn.disabled = true;
    submitBtn.textContent = 'Registering...';

    const response = await fetch(baseUrl + '/teachers/process-registration', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Requested-With': 'XMLHttpRequest'
      },
      body: JSON.stringify(data)
    });

    const result = await response.json();

    if (result.success) {
      showToast('success', `Teacher "${result.teacherName}" registered successfully!`);

      setTimeout(() => {
        window.location.href = baseUrl + '/teachers';
      }, 2000);
    } else {
      showToast('error', result.message || 'Registration failed. Please try again.');

      if (result.errors) {
        const firstError = Object.values(result.errors)[0];
        showToast('error', firstError);
      }
    }
  } catch (error) {
    showToast('error', 'Connection error. Please try again.');
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = '✓ Register Teacher';
  }
}

/**
 * Show toast notification
 */
function showToast(type, message) {
  const toast = document.getElementById('globalToast');
  const toastIcon = document.getElementById('toastIconSlot');
  const toastMessage = document.getElementById('toastMessageSlot');

  if (!toast) {
    alert(message);
    return;
  }

  toastIcon.textContent = type === 'success' ? '✓' : '✕';
  toastMessage.textContent = message;

  toast.style.display = 'flex';
  toast.className = `toast-notification toast-${type}`;

  setTimeout(() => {
    toast.style.display = 'none';
  }, 4000);
}
