// public/js/teacher_registration.js
document.addEventListener("DOMContentLoaded", function () {
    let currentStep = 1;
    const totalSteps = 5;

    const btnNext = document.getElementById("nextBtn");
    const btnPrev = document.getElementById("prevBtn");
    const btnSubmit = document.getElementById("submitBtn");
    const btnCancel = document.getElementById("cancelBtn");
    const form = document.getElementById("teacherRegistrationForm");

    // File Validation Configuration
    const fileInputs = document.querySelectorAll('input[type="file"]');
    const fileValidationRules = {
        profilePhoto: { maxSize: 2, accept: 'image/*' },
        resume: { maxSize: 5, accept: '.pdf,.doc,.docx' },
        idProof: { maxSize: 5, accept: '.pdf,image/*' },
        educationCertificates: { maxSize: 5, accept: '.pdf,image/*' },
        experienceCertificate: { maxSize: 5, accept: '.pdf,image/*' },
        otherDocuments: { maxSize: 5, accept: '.pdf,image/*,.doc,.docx' }
    };

    fileInputs.forEach(input => {
        input.addEventListener('change', function(e) {
            const file = e.target.files[0];
            if (file) {
                const inputId = this.id;
                const rules = fileValidationRules[inputId];

                if (rules) {
                    const sizeMB = (file.size / (1024 * 1024)).toFixed(2);
                    if (sizeMB > rules.maxSize) {
                        alert(`File size exceeds ${rules.maxSize}MB limit. Your file is ${sizeMB}MB.`);
                        this.value = ''; // clear out the invalid file
                        return;
                    }

                    // Update file label
                    const fileLabel = this.parentElement.querySelector('.file-label');
                    if (fileLabel) {
                        fileLabel.textContent = file.name;
                    }
                }
            }
        });
    });

    function validateCurrentStep() {
        // Find all required inputs in the currently visible step
        const currentStepDiv = document.querySelector(`.form-step[data-step="${currentStep}"]`);
        if (!currentStepDiv) return false;

        const inputs = currentStepDiv.querySelectorAll('input[required], select[required], textarea[required]');

        for (let input of inputs) {
            if (input.type === 'checkbox') {
                if (!input.checked) {
                    alert('Please accept the declaration to proceed.');
                    return false;
                }
            } else if (!input.value.trim()) {
                // Focus on the first empty required field
                input.focus();
                const label = document.querySelector(`label[for="${input.id}"]`);
                const fieldName = label ? label.textContent.replace(' *', '') : 'Field';
                alert(`Please fill in the required field: ${fieldName}`);
                return false;
            }
        }

        // Validate specific patterns
        if (currentStep === 4) {
            const aadhaarInput = document.getElementById('aadhaarNumber');
            const panInput = document.getElementById('panNumber');
            const ifscInput = document.getElementById('ifscCode');

            if (aadhaarInput && aadhaarInput.value) {
                const aadhaarPattern = /^[0-9]{12}$/;
                if (!aadhaarPattern.test(aadhaarInput.value)) {
                    alert('Aadhaar number must be exactly 12 digits.');
                    aadhaarInput.focus();
                    return false;
                }
            }

            if (panInput && panInput.value) {
                const panPattern = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
                if (!panPattern.test(panInput.value.toUpperCase())) {
                    alert('PAN number must be in the format: ABCDE1234F');
                    panInput.focus();
                    return false;
                }
            }

            if (ifscInput && ifscInput.value) {
                const ifscPattern = /^[A-Z]{4}[0-9]{7}$/;
                if (!ifscPattern.test(ifscInput.value.toUpperCase())) {
                    alert('IFSC code must be in the format: ABCD0123456');
                    ifscInput.focus();
                    return false;
                }
            }
        }

        // Validate file uploads in step 5
        if (currentStep === 5) {
            const requiredFiles = ['profilePhoto', 'resume', 'idProof', 'educationCertificates'];
            for (const fileId of requiredFiles) {
                const fileInput = document.getElementById(fileId);
                if (fileInput && !fileInput.files.length) {
                    const label = document.querySelector(`label[for="${fileId}"]`);
                    const fieldName = label ? label.textContent.replace(' *', '') : 'File';
                    alert(`Please upload the required document: ${fieldName}`);
                    return false;
                }
            }
        }

        return true;
    }

    function updateUI() {
        // Hide all steps, show current
        document.querySelectorAll('.form-step').forEach(step => step.classList.remove('active'));
        const currentStepDiv = document.querySelector(`.form-step[data-step="${currentStep}"]`);
        if (currentStepDiv) {
            currentStepDiv.classList.add('active');
        }

        // Update progress bar width
        const progressLine = document.querySelector('.progress-line');
        if (progressLine) {
            const progressWidth = ((currentStep - 1) / (totalSteps - 1)) * 100;
            progressLine.style.width = `${progressWidth}%`;
        }

        // Update step indicators
        for(let i = 1; i <= totalSteps; i++) {
            const step = document.querySelector(`.step[data-step="${i}"]`);
            if (step) {
                step.classList.remove('active', 'completed');
                if(i === currentStep) {
                    step.classList.add('active');
                } else if(i < currentStep) {
                    step.classList.add('completed');
                    const stepNumber = step.querySelector('.step-number');
                    if (stepNumber) {
                        stepNumber.innerHTML = '✓';
                    }
                } else {
                    const stepNumber = step.querySelector('.step-number');
                    if (stepNumber) {
                        stepNumber.textContent = i;
                    }
                }
            }
        }

        // Toggle buttons
        if (btnPrev) {
            btnPrev.style.display = currentStep === 1 ? 'none' : 'inline-flex';
        }

        if (btnNext && btnSubmit) {
            if (currentStep === totalSteps) {
                btnNext.style.display = 'none';
                btnSubmit.style.display = 'inline-flex';
            } else {
                btnNext.style.display = 'inline-flex';
                btnSubmit.style.display = 'none';
            }
        }

        // Smooth scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    // Next button click handler
    if (btnNext) {
        btnNext.addEventListener('click', () => {
            if (!validateCurrentStep()) {
                return;
            }
            if (currentStep < totalSteps) {
                currentStep++;
                updateUI();
            }
        });
    }

    // Previous button click handler
    if (btnPrev) {
        btnPrev.addEventListener('click', () => {
            if (currentStep > 1) {
                currentStep--;
                updateUI();
            }
        });
    }

    // Cancel button click handler
    if (btnCancel) {
        btnCancel.addEventListener('click', () => {
            if (confirm('Are you sure you want to cancel? All entered data will be lost.')) {
                window.location.href = baseUrl + 'teachers';
            }
        });
    }

    // Handle AJAX Form Submission
    if (form) {
        form.addEventListener('submit', function (e) {
            e.preventDefault();

            if (!validateCurrentStep()) {
                return;
            }

            const formData = new FormData(this);

            // Show loading state
            if (btnSubmit) {
                btnSubmit.disabled = true;
                btnSubmit.textContent = 'Submitting...';
            }

            fetch(this.action, {
                method: 'POST',
                body: formData,
                headers: {
                    'X-Requested-With': 'XMLHttpRequest'
                }
            })
            .then(response => response.json())
            .then(data => {
                if(data.status === 'success') {
                    // Show success notification
                    const successDiv = document.createElement('div');
                    successDiv.className = 'toast-notification toast-success show';
                    successDiv.style.cssText = 'position: fixed; top: 20px; right: 20px; background: #27ae60; color: white; padding: 1.5rem 2rem; border-radius: 12px; box-shadow: 0 10px 40px rgba(0,0,0,0.15); z-index: 10000; font-weight: 600;';
                    successDiv.textContent = data.message || 'Teacher registered successfully!';
                    document.body.appendChild(successDiv);

                    setTimeout(() => {
                        successDiv.remove();
                        window.location.href = baseUrl + 'teachers';
                    }, 2000);
                } else {
                    // Show error notification
                    const errorDiv = document.createElement('div');
                    errorDiv.className = 'toast-notification toast-error show';
                    errorDiv.style.cssText = 'position: fixed; top: 20px; right: 20px; background: #e74c3c; color: white; padding: 1.5rem 2rem; border-radius: 12px; box-shadow: 0 10px 40px rgba(0,0,0,0.15); z-index: 10000; font-weight: 600;';
                    errorDiv.textContent = data.message || 'An error occurred during registration.';
                    document.body.appendChild(errorDiv);

                    setTimeout(() => {
                        errorDiv.remove();
                    }, 3000);

                    if (btnSubmit) {
                        btnSubmit.disabled = false;
                        btnSubmit.textContent = 'Submit';
                    }
                }
            })
            .catch(error => {
                console.error('Error:', error);

                // Show error notification
                const errorDiv = document.createElement('div');
                errorDiv.className = 'toast-notification toast-error show';
                errorDiv.style.cssText = 'position: fixed; top: 20px; right: 20px; background: #e74c3c; color: white; padding: 1.5rem 2rem; border-radius: 12px; box-shadow: 0 10px 40px rgba(0,0,0,0.15); z-index: 10000; font-weight: 600;';
                errorDiv.textContent = 'An error occurred during registration. Please try again.';
                document.body.appendChild(errorDiv);

                setTimeout(() => {
                    errorDiv.remove();
                }, 3000);

                if (btnSubmit) {
                    btnSubmit.disabled = false;
                    btnSubmit.textContent = 'Submit';
                }
            });
        });
    }

    // Initialize UI on page load
    updateUI();
});
