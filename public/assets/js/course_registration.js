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

    // 2. Form submission validation - let form submit normally via POST
    form.addEventListener('submit', (e) => {
        const formData = new FormData(form);

        // Manual validation for required fields
        if (!formData.get('courseName') || !formData.get('courseCode') ||
            !formData.get('department') || !formData.get('teacher')) {
            e.preventDefault();
            alert('Please fill in all required fields marked with *');
            return;
        }

        // Form will submit normally to courses/store
        // Controller handles session storage and redirect
    });

    // 3. Cancel confirmation routing redirect
    cancelBtn.addEventListener('click', () => {
        if (confirm('Are you sure you want to cancel? All unsaved data will be lost.')) {
            window.location.href = BASE_URL + '/courses';
        }
    });
});