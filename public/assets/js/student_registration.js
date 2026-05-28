document.addEventListener('DOMContentLoaded', function () {
    let currentStep = 1;
    const totalSteps = 5;

    // State & Cities Dataset Mapping
    const stateCities = {
        'andhra-pradesh': ['Amaravati', 'Visakhapatnam', 'Vijayawada', 'Guntur', 'Tirupati'],
        'bihar': ['Patna', 'Gaya', 'Bhagalpur', 'Muzaffarpur', 'Purnia'],
        'delhi': ['New Delhi', 'North Delhi', 'South Delhi', 'East Delhi', 'West Delhi'],
        'gujarat': ['Gandhinagar', 'Ahmedabad', 'Surat', 'Vadodara', 'Rajkot'],
        'madhya-pradesh': ['Bhopal', 'Indore', 'Gwalior', 'Jabalpur', 'Ujjain'],
        'maharashtra': ['Mumbai', 'Pune', 'Nagpur', 'Thane', 'Nashik']
    };

    // 1. Hooking state change lifecycle configurations on mount
    (function initializeRegistrationDefaults() {
        const year = new Date().getFullYear();
        const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
        
        document.getElementById('admissionNumberField').value = `BA${year}${random}`;
        document.getElementById('admissionDateField').value = new Date().toISOString().split('T')[0];

        // Populate state select list
        const stateDropdown = document.getElementById('stateDropdown');
        Object.keys(stateCities).forEach(stateKey => {
            const opt = document.createElement('option');
            opt.value = stateKey;
            opt.textContent = stateKey.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
            stateDropdown.appendChild(opt);
        });
    })();

    // Dynamic state configuration for cities selection dropdown updates
    document.getElementById('stateDropdown').addEventListener('change', function(e) {
        const selectedState = e.target.value;
        const cityDropdown = document.getElementById('cityDropdown');
        cityDropdown.innerHTML = '<option value="">Select City</option>';
        
        if (selectedState && stateCities[selectedState]) {
            stateCities[selectedState].forEach(city => {
                const opt = document.createElement('option');
                opt.value = city.toLowerCase().replace(/\s+/g, '-');
                opt.textContent = city;
                cityDropdown.appendChild(opt);
            });
            cityDropdown.disabled = false;
        } else {
            cityDropdown.disabled = true;
        }
    });

    // 2. Custom Upload Cards interaction and feedback state adjustments
    const setupFileObserver = (inputId, statusId, cardId) => {
        document.getElementById(inputId).addEventListener('change', function(e) {
            const file = e.target.files[0];
            if (file) {
                const sizeMB = (file.size / (1024 * 1024)).toFixed(2);
                if (sizeMB > 5) {
                    alert('File size exceeds 5MB limit');
                    e.target.value = '';
                    return;
                }
                document.getElementById(statusId).textContent = `Uploaded (${sizeMB} MB)`;
                document.getElementById(cardId).classList.add('uploaded');
            }
        });
    };
    setupFileObserver('photoUpload', 'status_photo', 'card_photo');
    setupFileObserver('birthCertificateUpload', 'status_birthCertificate', 'card_birthCertificate');
    setupFileObserver('marksheetUpload', 'status_marksheet', 'card_marksheet');

    // 3. Wizard Routing Flow Step Validations 
    function validateCurrentStep() {
        const stepFields = {
            1: ['fullName', 'dateOfBirth', 'gender', 'nationality'],
            2: ['mobileNumber', 'email', 'address', 'state', 'city', 'pincode'],
            3: ['class', 'section', 'admissionNumber', 'admissionDate'],
            4: ['parentName', 'relationship', 'parentContact'],
            5: []
        };

        const requiredFields = stepFields[currentStep];
        for (const fieldName of requiredFields) {
            const input = document.querySelector(`[name="${fieldName}"]`);
            if (input && (!input.value || input.value.trim() === '')) {
                return false;
            }
        }
        return true;
    }

    function updateWizardProgressLayout() {
        // UI steps state mapping layout logic adjustments
        document.querySelectorAll('.form-step').forEach(step => step.style.display = 'none');
        document.querySelector(`.form-step[data-step="${currentStep}"]`).style.display = 'block';

        // Update step visual lines and classes
        const progressPct = ((currentStep - 1) / (totalSteps - 1)) * 100;
        document.getElementById('wizardProgressLine').style.width = `${progressPct}%`;

        document.querySelectorAll('.step-indicator').forEach(indicator => {
            const stepNum = parseInt(indicator.getAttribute('data-step'));
            indicator.classList.remove('active', 'completed');
            
            if (stepNum === currentStep) {
                indicator.classList.add('active');
                indicator.querySelector('.step-circle').textContent = stepNum;
            } else if (stepNum < currentStep) {
                indicator.classList.add('completed');
                indicator.querySelector('.step-circle').textContent = '✓';
            } else {
                indicator.querySelector('.step-circle').textContent = stepNum;
            }
        });

        // Toggle action items buttons visibility logic state configuration
        document.getElementById('btnBack').style.display = currentStep > 1 ? 'inline-block' : 'none';
        if (currentStep === totalSteps) {
            document.getElementById('btnNext').style.display = 'none';
            document.getElementById('btnSubmit').style.display = 'inline-block';
        } else {
            document.getElementById('btnNext').style.display = 'inline-block';
            document.getElementById('btnSubmit').style.display = 'none';
        }
    }

    // Button event click assignments
    document.getElementById('btnNext').addEventListener('click', function() {
        if (!validateCurrentStep()) {
            alert('Please fill in all required fields marked with *');
            return;
        }
        if (currentStep < totalSteps) {
            currentStep++;
            updateWizardProgressLayout();
        }
    });

    document.getElementById('btnBack').addEventListener('click', function() {
        if (currentStep > 1) {
            currentStep--;
            updateWizardProgressLayout();
        }
    });

    // 4. AJAX Async Submit execution handler
    document.getElementById('studentRegistrationForm').addEventListener('submit', function(e) {
        e.preventDefault();

        if (!validateCurrentStep()) {
            alert('Please fill in all required fields marked with *');
            return;
        }

        const formDataPayload = new FormData(this);

        fetch('/students/register/save', {
            method: 'POST',
            body: formDataPayload,
            headers: {
                'X-Requested-With': 'XMLHttpRequest' // Flags it explicitly as secure AJAX request for CI4
            }
        })
        .then(res => res.json())
        .then(data => {
            if (data.status === 'success') {
                // Success Toast element generation matching original design framework parameters
                const successToast = document.createElement('div');
                successToast.style.cssText = 'position: fixed; top: 20px; right: 20px; background: #7EC8A3; color: white; padding: 1.5rem 2rem; border-radius: 12px; box-shadow: 0 10px 40px rgba(0,0,0,0.15); z-index: 10000; font-weight: 600;';
                successToast.innerHTML = `✓ Student Registration Successful!<br><small>Admission Number: ${data.admissionNumber}</small>`;
                document.body.appendChild(successToast);

                setTimeout(() => {
                    successToast.remove();
                    window.location.href = data.redirect;
                }, 1500);
            } else {
                alert('Validation error returned from Server: ' + Object.values(data.errors).join(', '));
            }
        })
        .catch(err => {
            console.error('Registration failure tracking processing:', err);
            alert('An unexpected registration system issue occurred.');
        });
    });
});