// Student Registration Multi-Step Form JavaScript

// State management
let currentStep = 1;
const totalSteps = 5;
const uploadedFiles = {
  photo: null,
  birthCertificate: null,
  marksheet: null
};

// State and cities mapping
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
  1: ['fullName', 'dateOfBirth', 'gender', 'nationality'],
  2: ['mobileNumber', 'email', 'address', 'state', 'city', 'pincode'],
  3: ['class', 'section', 'admissionNumber', 'admissionDate'],
  4: ['parentName', 'relationship', 'parentContact'],
  5: ['declaration']
};

/**
 * Generate admission number in format: BA{year}{####}
 * Example: BA20250001
 */
function generateAdmissionNumber() {
  const currentYear = new Date().getFullYear();
  const randomNum = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
  return `BA${currentYear}${randomNum}`;
}

/**
 * Set default date for admission date field to today
 */
function setDefaultDate() {
  const today = new Date().toISOString().split('T')[0];
  const admissionDateField = document.getElementById('admissionDate');
  if (admissionDateField) {
    admissionDateField.value = today;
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
      window.location.href = baseUrl + '/students';
    }
  });

  // State change handler
  document.getElementById('state').addEventListener('change', handleStateChange);

  // File uploads
  setupFileUpload('photoUpload', 'photo');
  setupFileUpload('birthCertificateUpload', 'birthCertificate');
  setupFileUpload('marksheetUpload', 'marksheet');

  // Generate admission number
  document.getElementById('admissionNumber').value = generateAdmissionNumber();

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
 * Handle back button click
 */
function handleBack() {
  if (currentStep > 1) {
    currentStep--;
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
    if (field && !field.value.trim()) {
      field.classList.add('error');
      isValid = false;
      if (!firstInvalidField) {
        firstInvalidField = field;
      }
    } else if (field) {
      field.classList.remove('error');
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

  // Special validation for mobile
  const mobileField = document.getElementById('mobileNumber');
  if (mobileField && mobileField.value.trim()) {
    const mobileRegex = /^[6-9]\d{9}$/;
    if (!mobileRegex.test(mobileField.value.trim())) {
      mobileField.classList.add('error');
      showToast('error', 'Please enter a valid 10-digit mobile number');
      return false;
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
 * Handle state change to populate cities
 */
function handleStateChange() {
  const stateSelect = document.getElementById('state');
  const citySelect = document.getElementById('city');
  const selectedState = stateSelect.value;

  // Clear existing cities
  citySelect.innerHTML = '<option value="">Select City</option>';

  if (selectedState && stateCities[selectedState]) {
    stateCities[selectedState].forEach(city => {
      const option = document.createElement('option');
      option.value = city;
      option.textContent = city;
      citySelect.appendChild(option);
    });
  }

  // Reset city selection
  citySelect.value = '';
}

/**
 * Set up file upload handler
 * @param {string} inputId - ID of the file input
 * @param {string} documentType - Type of document (photo, birthCertificate, marksheet)
 */
function setupFileUpload(inputId, documentType) {
  const fileInput = document.getElementById(inputId);
  if (!fileInput) return;

  fileInput.addEventListener('change', function(e) {
    const file = e.target.files[0];
    if (!file) return;

    // Check file size (5MB limit)
    const maxSize = 5 * 1024 * 1024; // 5MB
    if (file.size > maxSize) {
      showToast('error', 'File size must be less than 5MB');
      fileInput.value = ''; // Clear the input
      return;
    }

    // Check file type
    const allowedTypes = ['image/jpeg', 'image/png', 'application/pdf'];
    if (!allowedTypes.includes(file.type)) {
      showToast('error', 'Only JPG, PNG, and PDF files are allowed');
      fileInput.value = ''; // Clear the input
      return;
    }

    // Store the file
    uploadedFiles[documentType] = file;

    // Update UI to show file selected
    const wrapper = fileInput.closest('.file-upload-wrapper');
    if (wrapper) {
      const label = wrapper.querySelector('.file-label');
      if (label) {
        label.textContent = file.name.length > 20 ?
          file.name.substring(0, 20) + '...' : file.name;
        label.style.color = 'var(--color-success)';
        label.style.fontWeight = '700';
      }
      wrapper.style.borderColor = 'var(--color-success)';
      wrapper.style.background = 'var(--color-primary-pale)';
    }

    showToast('success', `File "${file.name}" uploaded successfully`);
  });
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
  formData.append('fullName', document.getElementById('fullName').value);
  formData.append('dateOfBirth', document.getElementById('dateOfBirth').value);
  formData.append('gender', document.getElementById('gender').value);
  formData.append('nationality', document.getElementById('nationality').value);
  formData.append('studentId', document.getElementById('studentId').value || '');
  formData.append('bloodGroup', document.getElementById('bloodGroup').value || '');

  // Step 2: Contact Information
  formData.append('mobileNumber', document.getElementById('mobileNumber').value);
  formData.append('email', document.getElementById('email').value);
  formData.append('address', document.getElementById('address').value);
  formData.append('state', document.getElementById('state').value);
  formData.append('city', document.getElementById('city').value);
  formData.append('pincode', document.getElementById('pincode').value);

  // Step 3: Academic Information
  formData.append('class', document.getElementById('class').value);
  formData.append('section', document.getElementById('section').value);
  formData.append('admissionNumber', document.getElementById('admissionNumber').value);
  formData.append('admissionDate', document.getElementById('admissionDate').value);
  formData.append('previousSchool', document.getElementById('previousSchool').value || '');

  // Step 4: Parent/Guardian Information
  formData.append('parentName', document.getElementById('parentName').value);
  formData.append('relationship', document.getElementById('relationship').value);
  formData.append('parentContact', document.getElementById('parentContact').value);
  formData.append('parentOccupation', document.getElementById('parentOccupation').value || '');
  formData.append('parentEmail', document.getElementById('parentEmail').value || '');
  formData.append('alternateNumber', document.getElementById('alternateNumber').value || '');

  // Append uploaded files
  if (uploadedFiles.photo) {
    formData.append('photo', uploadedFiles.photo);
  }
  if (uploadedFiles.birthCertificate) {
    formData.append('birthCertificate', uploadedFiles.birthCertificate);
  }
  if (uploadedFiles.marksheet) {
    formData.append('marksheet', uploadedFiles.marksheet);
  }

  // Submit via AJAX
  fetch(baseUrl + '/students/process-registration', {
    method: 'POST',
    body: formData
  })
  .then(response => response.json())
  .then(data => {
    if (data.success) {
      showToast('success', 'Student registration completed successfully!');
      // Optionally redirect or reset form
      setTimeout(() => {
        window.location.href = baseUrl + '/students';
      }, 2000);
    } else {
      showToast('error', data.message || 'Registration failed. Please try again.');
      // Show validation errors if any
      if (data.errors) {
        console.error('Validation errors:', data.errors);
      }
    }
  })
  .catch(error => {
    console.error('Error:', error);
    showToast('error', 'An error occurred. Please try again later.');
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
