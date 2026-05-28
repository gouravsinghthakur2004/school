document.addEventListener('DOMContentLoaded', () => {
    
    // DEFAULT SETTINGS ENGINE
    const defaultSettings = {
        push: true,
        email: true,
        autoSave: true,
        darkMode: false,
        '2fa': false,
        loginAlert: true,
    };

    let settings = JSON.parse(localStorage.getItem('profileSettings')) || defaultSettings;

    // DOM Selectors
    const editModal = document.getElementById('editProfileModal');
    const passwordModal = document.getElementById('changePasswordModal');
    const toast = document.getElementById('toastContainer');
    const toastMessage = document.getElementById('toastMessage');
    const toastIcon = document.getElementById('toastIcon');

    // INITIALIZE HARDWARE INTERFACE SETTINGS
    Object.keys(settings).forEach(key => {
        const checkbox = document.querySelector(`input[data-setting="${key}"]`);
        if (checkbox) checkbox.checked = settings[key];
    });

    // TOAST TIMEOUT HELPER
    let toastTimeout;
    const showToast = (message, type = 'success') => {
        clearTimeout(toastTimeout);
        toastMessage.textContent = message;
        toastIcon.textContent = type === 'success' ? '✓' : '✗';
        
        toast.className = `toast-notification ${type} show`;
        
        toastTimeout = setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    };

    document.getElementById('toastCloseBtn').addEventListener('click', () => {
        toast.classList.remove('show');
    });

    // MODAL CONTROL ACTIONS
    const openModal = (modal) => modal.classList.add('active');
    const closeModal = (modal) => modal.classList.remove('active');

    document.getElementById('openEditModalBtn').addEventListener('click', () => openModal(editModal));
    document.getElementById('linkEditInfo').addEventListener('click', () => openModal(editModal));
    document.getElementById('openPasswordModalBtn').addEventListener('click', () => openModal(passwordModal));

    document.querySelectorAll('[data-close-modal]').forEach(btn => {
        btn.addEventListener('click', (e) => {
            closeModal(e.target.closest('.modal-overlay'));
        });
    });

    window.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal-overlay')) {
            closeModal(e.target);
        }
    });

    // ASYNC FORM HANDLERS
    document.getElementById('editProfileForm').addEventListener('submit', async (e) => {
        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form);

        try {
            const response = await fetch(form.action, {
                method: 'POST',
                body: formData,
                headers: { 'X-Requested-With': 'XMLHttpRequest' }
            });
            const result = await response.json();

            if (result.status === 'success') {
                // Instantly sync mutated DOM states without view refreshes
                document.getElementById('displayProfileName').textContent = result.data.name;
                document.getElementById('infoName').textContent = result.data.name;
                document.getElementById('displayProfileEmail').textContent = result.data.email;
                document.getElementById('infoEmail').textContent = result.data.email;
                document.getElementById('infoPhone').textContent = result.data.phone;
                document.getElementById('displayProfileLocation').textContent = result.data.location;
                document.getElementById('infoLocation').textContent = result.data.location;
                document.getElementById('infoGender').textContent = result.data.gender;
                
                // Re-calculate Profile Avatar initials dynamically
                const initials = result.data.name.split(' ');
                document.getElementById('profileAvatar').firstChild.textContent = 
                    initials.length >= 2 ? (initials[0][0] + initials[1][0]).toUpperCase() : initials[0].substring(0, 2).toUpperCase();

                closeModal(editModal);
                showToast(result.message, 'success');
            } else {
                showToast(result.message, 'error');
            }
        } catch (error) {
            showToast('An internal connectivity problem occurred.', 'error');
        }
    });

    document.getElementById('changePasswordForm').addEventListener('submit', async (e) => {
        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form);

        if (formData.get('newPassword') !== formData.get('confirmPassword')) {
            showToast('Passwords do not match!', 'error');
            return;
        }

        try {
            const response = await fetch(form.action, {
                method: 'POST',
                body: formData,
                headers: { 'X-Requested-With': 'XMLHttpRequest' }
            });
            const result = await response.json();

            if (result.status === 'success') {
                closeModal(passwordModal);
                form.reset();
                showToast(result.message, 'success');
            } else {
                showToast(result.message, 'error');
            }
        } catch (error) {
            showToast('Security modification process encountered an error.', 'error');
        }
    });

    // SETTINGS SWITCH CONTROLLERS
    document.querySelectorAll('.toggle-switch input').forEach(input => {
        input.addEventListener('change', (e) => {
            const settingName = e.target.getAttribute('data-setting');
            settings[settingName] = e.target.checked;
            
            localStorage.setItem('profileSettings', JSON.stringify(settings));
            const statusStr = e.target.checked ? 'enabled' : 'disabled';
            showToast(`${settingName} ${statusStr}`, 'success');
        });
    });
});