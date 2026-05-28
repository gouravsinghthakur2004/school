document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('courseRegistrationForm');
    const cancelBtn = document.getElementById('cancelBtn');
    const iconOptions = document.querySelectorAll('.icon-option');
    const courseIconInput = document.getElementById('courseIconInput');

    // 1. Icon Selection Engine (Replaces React state updating)
    const selectIcon = (selectedOption) => {
        // Remove selection class across elements
        iconOptions.forEach(opt => {
            opt.classList.remove('selected');
            opt.setAttribute('aria-checked', 'false');
        });

        // Add selection layout state to targeted element
        selectedOption.classList.add('selected');
        selectedOption.setAttribute('aria-checked', 'true');

        // Sync form payload variables
        const chosenIcon = selectedOption.getAttribute('data-icon');
        courseIconInput.value = chosenIcon;
    };

    iconOptions.forEach(option => {
        // Mouse click handler
        option.addEventListener('click', () => {
            selectIcon(option);
        });

        // Keyboard navigation handler
        option.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                selectIcon(option);
            }
        });
    });

    // 2. Intercept Submit Event to sync with localStorage mirror
    form.addEventListener('submit', (e) => {
        e.preventDefault();

        // Target Form values object conversion
        const formData = new FormData(form);
        
        // Fields Validation fallback checks
        if (!formData.get('courseName') || !formData.get('courseCode') || !formData.get('department') || !formData.get('teacher')) {
            alert('Please fill in all required fields marked with *');
            return;
        }

        // Emulating local dataset structure payload mappings
        const newCourse = {
            id: Date.now().toString(),
            courseName: formData.get('courseName'),
            courseCode: formData.get('courseCode'),
            department: formData.get('department'),
            level: formData.get('level'),
            description: formData.get('description') || '',
            teacher: formData.get('teacher'),
            creditHours: formData.get('creditHours') || '3',
            maxCapacity: formData.get('maxCapacity') || '40',
            duration: formData.get('duration') || '16',
            daysPerWeek: formData.get('daysPerWeek') || '5',
            minutesPerClass: formData.get('minutesPerClass') || '45',
            courseIcon: courseIconInput.value,
            status: formData.get('status'),
            prerequisites: formData.get('prerequisites') || '',
            materials: formData.get('materials') || '',
            enrolledStudents: 0,
            createdAt: new Date().toISOString()
        };

        // Read/Write synchronization lifecycle matching local storage structures
        const existingCourses = JSON.parse(localStorage.getItem('coursesData') || '[]');
        existingCourses.push(newCourse);
        localStorage.setItem('coursesData', JSON.stringify(existingCourses));

        // Create success toast element
        const successDiv = document.createElement('div');
        successDiv.style.cssText = 'position: fixed; top: 20px; right: 20px; background: #7EC8A3; color: white; padding: 1.5rem 2rem; border-radius: 12px; box-shadow: 0 10px 40px rgba(0,0,0,0.15); z-index: 10000; font-weight: 600;';
        successDiv.textContent = `✓ Course "${formData.get('courseName')}" added successfully!`;
        document.body.appendChild(successDiv);

        // Submit via AJAX here or carry on structural navigation path
        setTimeout(() => {
            successDiv.remove();
            window.location.href = BASE_URL + '/courses';
        }, 1500);
    });

    // 3. Cancel confirmation routing redirect
    cancelBtn.addEventListener('click', () => {
        if (confirm('Are you sure you want to cancel? All unsaved data will be lost.')) {
            window.location.href = BASE_URL + '/courses';
        }
    });
});