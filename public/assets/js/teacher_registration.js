// Teacher Registration Multi-Step Form JavaScript

// State management
let currentStep = 1;
const totalSteps = 5;

// State and cities mapping (for future use)
const stateCities = {
  'andhra-pradesh': ['Amaravati', 'Visakhapatnam', 'Vijayawada', 'Guntur', 'Tirupati'],
  'bihar': ['Patna', 'Gaya', 'Bhagalpur', 'Muzaffarpur', 'Purnia'],
  'delhi': ['New Delhi', 'North Delhi', 'South Delhi', 'East Delhi', 'West Delhi'],
  'gujarat': ['Gandhinagar', 'Ahmedabad', 'Surat', 'Vadodara', 'Rajkot'],
  'karnataka': ['Bengaluru', 'Mysuru', 'Hubballi', 'Mangaluru', 'Belagavi'],
  'kerala': ['Thiruvananthapuram', 'Kochi', 'Kozhikode', 'Thrissur', 'Kollam'],
  'madhya-pradesh': ['Bhopal', 'Indore', 'Gwalior', 'Jabalpur', 'Ujjain'],
  'maharashtra': ['Mumbai', 'Pune', 'Nagpur', 'Thane', 'Nashik'],
  'punjab': ['Chandigarh', 'Ludhiana', 'Amritsar', 'Jalandhar', 'Patiala'],
  'rajasthan': ['Jaipur', 'Jodhpur', 'Udaipur', 'Kota', 'Ajmer'],
  'tamil-nadu': ['Chennai', 'Coimbatore', 'Madurai', 'Tiruchirappalli', 'Salem'],
  'telangana': ['Hyderabad', 'Warangal', 'Nizamabad', 'Karimnagar', 'Khammam'],
  'uttar-pradesh': ['Lucknow', 'Kanpur', 'Agra', 'Varanasi', 'Meerut'],
  'west-bengal': ['Kolkata', 'Howrah', 'Durgapur', 'Asansol', 'Siliguri']
};

// Required fields for each step
const requiredFieldsByStep = {
  1: ['firstName', 'lastName', 'dateOfBirth', 'gender', 'maritalStatus'],
  2: ['email', 'phone', 'emergencyContactName', 'emergencyContactNumber', 'addressLine1', 'city', 'state', 'pincode'],
  3: ['department', 'designation', 'qualification', 'experience', 'subjects'],
  4: ['employmentType', 'dateOfJoining', 'employeeId', 'aadhaarNumber', 'panNumber', 'bankName', 'accountNumber', 'ifscCode', 'accountType'],
  5: ['declaration']
};

/**
 * Generate employee ID in format: EMP{timestamp}
 */
function generateEmployeeId() {
  return 'EMP' + Date.now();
}

/**
 * Set default date for date of joining to today
 */
function setDefaultDate() {
  const today = new Date().toISOString().split('T')[0];
  const joiningDateField = document.getElementById('dateOfJoining');
  if (joiningDateField && !joiningDateField.value) {
    joiningDateField.value = today;
  }
}

/**
 * Set up event listeners for form elements
 */
function setupEventListeners() {
  // Navigation buttons
  document.getElementById('nextBtn').addEventListener('click', handleNext);
  document.getElementById('cancelBtn').addEventListener('click', function() {
    if (confirm('Are you sure you want to cancel? All progress will be lost.')) {
      window.location.href = baseUrl + '/teachers';
    }
  });

  // State change handler (for future use)
  const stateSelect = document.getElementById('state');
  if (stateSelect) {
    stateSelect.addEventListener('change', handleStateChange);
  }

  // Generate employee ID
  const employeeIdField = document.getElementById('employeeId');
  if (employeeIdField && !employeeIdField.value) {
    employeeIdField.value = generateEmployeeId();
  }

  // Set default date
  setDefaultDate();
}

/**
 * Show a specific step and hide others
 * @param {number} stepNumber - The step to show
 */
function showStep(stepNumber) {
  // Hide all steps
  const allSteps = document.querySelectorAll('.form-step');
  allSteps.forEach(step => {
    step.classList.remove('active');
    step.style.display = 'none';
  });

  // Show current step
  const currentStepElement = document.querySelector(`.form-step[data-step="${stepNumber}"]`);
  if (currentStepElement) {
    currentStepElement.classList.add('active');
    currentStepElement.style.display = 'block';
  }

  // Update UI elements
  updateProgressIndicator(stepNumber);
  updateNavigationButtons(stepNumber);
}

/**
 * Update progress indicator
 * @param {number} stepNumber - Current step number
 */
function updateProgressIndicator(stepNumber) {
  const progressSteps = document.querySelectorAll('.step');
  progressSteps.forEach((step) => {
    const stepNum = parseInt(step.getAttribute('data-step'));

    // Remove all classes first
    step.classList.remove('active', 'completed');

    // Add appropriate classes
    if (stepNum === stepNumber) {
      step.classList.add('active');
    } else if (stepNum < stepNumber) {
      step.classList.add('completed');
    }
  });

  // Update progress line width
  const progressLine = document.querySelector('.progress-line');
  if (progressLine) {
    const percentage = ((stepNumber - 1) / (totalSteps - 1)) * 100;
    progressLine.style.width = `${percentage}%`;
  }
}

/**
 * Update navigation buttons based on current step
 * @param {number} stepNumber - Current step number
 */
function updateNavigationButtons(stepNumber) {
  const nextBtn = document.getElementById('nextBtn');
  const cancelBtn = document.getElementById('cancelBtn');

  // Update button text based on step
  if (stepNumber === totalSteps) {
    nextBtn.textContent = 'Submit Registration';
    nextBtn.classList.add('btn-submit');
  } else {
    nextBtn.textContent = 'Next';
    nextBtn.classList.remove('btn-submit');
  }

  // Cancel button is always visible
  cancelBtn.style.display = 'inline-block';
}

/**
 * Handle next button click
 */
function handleNext() {
  // If on last step, submit the form
  if (currentStep === totalSteps) {
    handleSubmit(new Event('submit'));
    return;
  }

  if (validateCurrentStep(currentStep)) {
    currentStep++;
    showStep(currentStep);
  }
}

/**
 * Validate required fields for current step
 * @param {number} stepNumber - Step to validate
 * @returns {boolean} - True if validation passes
 */
function validateCurrentStep(stepNumber) {
  const requiredFields = requiredFieldsByStep[stepNumber];
  let isValid = true;
  let firstInvalidField = null;

  requiredFields.forEach(fieldName => {
    const field = document.getElementById(fieldName);
    if (field) {
      const value = field.type === 'checkbox' ? field.checked : field.value.trim();
      if (!value) {
        field.classList.add('error');
        isValid = false;
        if (!firstInvalidField) {
          firstInvalidField = field;
        }
      } else {
        field.classList.remove('error');
      }
    }
  });

  // Special validation for email
  const emailField = document.getElementById('email');
  if (emailField && emailField.value.trim()) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailField.value.trim())) {
      emailField.classList.add('error');
      showToast('error', 'Please enter a valid email address');
      return false;
    }
  }

  // Special validation for phone
  const phoneField = document.getElementById('phone');
  if (phoneField && phoneField.value.trim()) {
    const phoneRegex = /^[6-9]\d{9}$/;
    if (!phoneRegex.test(phoneField.value.trim())) {
      phoneField.classList.add('error');
      showToast('error', 'Please enter a valid 10-digit mobile number starting with 6-9');
      return false;
    }
  }

  // Special validation for Aadhaar
  const aadhaarField = document.getElementById('aadhaarNumber');
  if (aadhaarField && aadhaarField.value.trim()) {
    const aadhaarRegex = /^[0-9]{12}$/;
    if (!aadhaarRegex.test(aadhaarField.value.trim())) {
      aadhaarField.classList.add('error');
      showToast('error', 'Aadhaar number must be exactly 12 digits');
      return false;
    }
  }

  // Special validation for PAN
  const panField = document.getElementById('panNumber');
  if (panField && panField.value.trim()) {
    const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
    if (!panRegex.test(panField.value.toUpperCase())) {
      panField.classList.add('error');
      showToast('error', 'PAN must be in format: ABCDE1234F');
      return false;
    }
  }

  // Special validation for IFSC
  const ifscField = document.getElementById('ifscCode');
  if (ifscField && ifscField.value.trim()) {
    const ifscRegex = /^[A-Z]{4}[0-9]{7}$/;
    if (!ifscRegex.test(ifscField.value.toUpperCase())) {
      ifscField.classList.add('error');
      showToast('error', 'IFSC must be in format: ABCD0123456');
      return false;
    }
  }

  // Validate required file uploads on step 5
  if (stepNumber === 5) {
    const requiredFiles = ['profilePhoto', 'resume', 'idProof', 'educationCertificates'];
    for (const fileId of requiredFiles) {
      const fileInput = document.getElementById(fileId);
      if (fileInput && !fileInput.files.length) {
        showToast('error', `Please upload ${fileId.replace(/([A-Z])/g, ' $1').trim()}`);
        return false;
      }
    }
  }

  if (!isValid) {
    showToast('error', 'Please fill in all required fields');
    if (firstInvalidField) {
      firstInvalidField.focus();
    }
  }

  return isValid;
}

/**
 * Handle state change to populate cities (for future use)
 */
function handleStateChange() {
  const stateSelect = document.getElementById('state');
  const citySelect = document.getElementById('city');
  const selectedState = stateSelect.value;

  // For now, city is a text input - this function is ready for dropdown conversion
  if (citySelect && citySelect.tagName === 'SELECT') {
    citySelect.innerHTML = '<option value="">Select City</option>';

    if (selectedState && stateCities[selectedState]) {
      stateCities[selectedState].forEach(city => {
        const option = document.createElement('option');
        option.value = city;
        option.textContent = city;
        citySelect.appendChild(option);
      });
    }

    citySelect.value = '';
  }
}

/**
 * Handle form submission
 * @param {Event} e - Form submit event
 */
function handleSubmit(e) {
  e.preventDefault();

  // Validate declaration checkbox
  const declaration = document.getElementById('declaration');
  if (!declaration.checked) {
    showToast('error', 'Please accept the declaration to proceed');
    return;
  }

  // Collect form data
  const formData = new FormData();

  // Step 1: Personal Information
  formData.append('firstName', document.getElementById('firstName').value);
  formData.append('lastName', document.getElementById('lastName').value);
  formData.append('dateOfBirth', document.getElementById('dateOfBirth').value);
  formData.append('gender', document.getElementById('gender').value);
  formData.append('bloodGroup', document.getElementById('bloodGroup').value || '');
  formData.append('maritalStatus', document.getElementById('maritalStatus').value);

  // Step 2: Contact Information
  formData.append('email', document.getElementById('email').value);
  formData.append('phone', document.getElementById('phone').value);
  formData.append('emergencyContactName', document.getElementById('emergencyContactName').value);
  formData.append('emergencyContactNumber', document.getElementById('emergencyContactNumber').value);
  formData.append('addressLine1', document.getElementById('addressLine1').value);
  formData.append('addressLine2', document.getElementById('addressLine2').value || '');
  formData.append('city', document.getElementById('city').value);
  formData.append('state', document.getElementById('state').value);
  formData.append('pincode', document.getElementById('pincode').value);

  // Step 3: Professional Information
  formData.append('department', document.getElementById('department').value);
  formData.append('designation', document.getElementById('designation').value);
  formData.append('qualification', document.getElementById('qualification').value);
  formData.append('specialization', document.getElementById('specialization').value || '');
  formData.append('experience', document.getElementById('experience').value);
  formData.append('previousOrganization', document.getElementById('previousOrganization').value || '');
  formData.append('subjects', document.getElementById('subjects').value);

  // Step 4: Employment & Bank Details
  formData.append('employmentType', document.getElementById('employmentType').value);
  formData.append('dateOfJoining', document.getElementById('dateOfJoining').value);
  formData.append('employeeId', document.getElementById('employeeId').value);
  formData.append('aadhaarNumber', document.getElementById('aadhaarNumber').value);
  formData.append('panNumber', document.getElementById('panNumber').value);
  formData.append('bankName', document.getElementById('bankName').value);
  formData.append('accountNumber', document.getElementById('accountNumber').value);
  formData.append('ifscCode', document.getElementById('ifscCode').value);
  formData.append('accountType', document.getElementById('accountType').value);

  // Append uploaded files
  const fileInputs = ['profilePhoto', 'resume', 'idProof', 'educationCertificates', 'experienceCertificate', 'otherDocuments'];
  fileInputs.forEach(inputId => {
    const fileInput = document.getElementById(inputId);
    if (fileInput && fileInput.files.length > 0) {
      formData.append(inputId, fileInput.files[0]);
    }
  });

  // Submit via AJAX
  const nextBtn = document.getElementById('nextBtn');
  nextBtn.disabled = true;
  nextBtn.textContent = 'Submitting...';

  fetch(baseUrl + '/teachers/processRegistration', {
    method: 'POST',
    body: formData
  })
  .then(response => response.json())
  .then(data => {
    if (data.success) {
      showToast('success', 'Teacher registered successfully!');
      setTimeout(() => {
        window.location.href = baseUrl + '/teachers';
      }, 2000);
    } else {
      showToast('error', data.message || 'Registration failed. Please try again.');
      if (data.errors) {
        console.error('Validation errors:', data.errors);
      }
      nextBtn.disabled = false;
      nextBtn.textContent = 'Submit Registration';
    }
  })
  .catch(error => {
    console.error('Error:', error);
    showToast('error', 'An error occurred. Please try again later.');
    nextBtn.disabled = false;
    nextBtn.textContent = 'Submit Registration';
  });
}

/**
 * Show toast notification
 * @param {string} type - Type of toast (success, error, info)
 * @param {string} message - Message to display
 */
function showToast(type, message) {
  // Remove existing toasts
  const existingToast = document.querySelector('.toast-notification');
  if (existingToast) {
    existingToast.remove();
  }

  // Create new toast
  const toast = document.createElement('div');
  toast.className = `toast-notification toast-${type}`;
  toast.textContent = message;

  // Add to document
  document.body.appendChild(toast);

  // Animate in
  setTimeout(() => {
    toast.classList.add('show');
  }, 10);

  // Remove after 3 seconds
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => {
      toast.remove();
    }, 300);
  }, 3000);
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
  setupEventListeners();
  showStep(1);
});
