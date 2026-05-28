document.addEventListener('DOMContentLoaded', () => {
    
    // --- STATE MANAGEMENT POOLS ---
    let state = {
        profile: {
            firstName: 'John', lastName: 'Doe', email: 'john.doe@bloomacademy.com',
            phone: '+91 98765 43210', role: 'Administrator', department: 'Administration',
            avatar: 'JD', avatarImage: null
        },
        preferences: {
            language: 'english', timezone: 'Asia/Kolkata', dateFormat: 'DD/MM/YYYY',
            timeFormat: '12h', theme: 'light', sidebarCollapsed: false
        },
        notifications: {
            email: true, push: true, sms: false, reminders: true,
            updates: true, assignments: true, events: true, announcements: true
        },
        security: {
            twoFactor: false, loginAlerts: true, sessionTimeout: true, sessionTimeoutValue: '30',
            sessions: [
                { id: 1, device: '🖥️ Windows PC', location: 'New Delhi, India', time: 'Current session', current: true },
                { id: 2, device: '📱 iPhone 13', location: 'New Delhi, India', time: 'Last active: 2 hours ago', current: false },
                { id: 3, device: '💻 MacBook Pro', location: 'Mumbai, India', time: 'Last active: 1 day ago', current: false }
            ]
        },
        privacy: { profileVisibility: 'everyone', analyticsCookies: true, marketingCookies: false }
    };

    let activeModalAction = null;

    // --- DOM SELECTORS ---
    const toast = document.getElementById('toast');
    const modalContainer = document.getElementById('modal-container');
    const modalTitle = document.getElementById('modal-title');
    const modalDescription = document.getElementById('modal-description');
    const modalCustomContent = document.getElementById('modal-custom-content');

    // --- INITIALIZE DATA BASELINES ---
    const loadSavedState = () => {
        if(localStorage.getItem('settingsProfile')) state.profile = JSON.parse(localStorage.getItem('settingsProfile'));
        if(localStorage.getItem('settingsPreferences')) state.preferences = JSON.parse(localStorage.getItem('settingsPreferences'));
        if(localStorage.getItem('settingsNotifications')) state.notifications = JSON.parse(localStorage.getItem('settingsNotifications'));
        if(localStorage.getItem('settingsSecurity')) state.security = JSON.parse(localStorage.getItem('settingsSecurity'));
        if(localStorage.getItem('settingsPrivacy')) state.privacy = JSON.parse(localStorage.getItem('settingsPrivacy'));
        
        applyStateToDOM();
    };

    const applyStateToDOM = () => {
        // Profile
        document.getElementById('firstName').value = state.profile.firstName;
        document.getElementById('lastName').value = state.profile.lastName;
        document.getElementById('email').value = state.profile.email;
        document.getElementById('phone').value = state.profile.phone;
        renderAvatarUI();

        // Preferences
        document.getElementById('pref-language').value = state.preferences.language;
        document.getElementById('pref-timezone').value = state.preferences.timezone;
        document.getElementById('pref-dateFormat').value = state.preferences.dateFormat;
        document.getElementById('pref-sidebarCollapsed').checked = state.preferences.sidebarCollapsed;
        
        syncToggleGroup('toggle-timeFormat', state.preferences.timeFormat);
        syncToggleGroup('toggle-theme', state.preferences.theme);
        applyThemeStyles(state.preferences.theme);

        // Notifications
        Object.keys(state.notifications).forEach(key => {
            const el = document.getElementById(`notify-${key}`);
            if(el) el.checked = state.notifications[key];
        });

        // Security
        update2FAUI();
        renderSessionsList();

        // Privacy
        document.getElementById('priv-profileVisibility').value = state.privacy.profileVisibility;
    };

    // --- HELPER UTILITIES ---
    const showToastMessage = (msg, type = 'success') => {
        toast.className = `toast ${type}`;
        toast.textContent = msg;
        setTimeout(() => toast.classList.remove('hidden'), 50);
        
        setTimeout(() => {
            toast.classList.add('hidden');
        }, 3000);
    };

    const syncToggleGroup = (groupId, activeValue) => {
        const group = document.getElementById(groupId);
        if(!group) return;
        group.querySelectorAll('.toggle-option').forEach(btn => {
            if(btn.getAttribute('data-value') === activeValue) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });
    };

    const applyThemeStyles = (theme) => {
        if (theme === 'dark') {
            document.body.classList.add('dark-theme');
        } else {
            document.body.classList.remove('dark-theme');
        }
    };

    const updateStorage = (key, data) => {
        localStorage.setItem(key, JSON.stringify(data));
    };

    // --- AVATAR LAYOUT HANDLERS ---
    const renderAvatarUI = () => {
        const container = document.getElementById('profile-avatar-container');
        const removeBtn = document.getElementById('btn-avatar-remove');
        
        if (state.profile.avatarImage) {
            container.innerHTML = `<img src="${state.profile.avatarImage}" alt="Avatar" class="avatar-image" />`;
            removeBtn.classList.remove('hidden');
        } else {
            container.innerHTML = `<span id="avatar-fallback">${state.profile.avatar}</span>`;
            removeBtn.classList.add('hidden');
        }
    };

    document.getElementById('avatar-upload').addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
            if (file.size > 2 * 1024 * 1024) {
                showToastMessage('File size must be less than 2MB!', 'error');
                return;
            }
            const reader = new FileReader();
            reader.onloadend = () => {
                openModal('Upload Avatar', 'Do you want to confirm updating your avatar snapshot?', () => {
                    const initials = `${state.profile.firstName.charAt(0)}${state.profile.lastName.charAt(0)}`.toUpperCase();
                    state.profile.avatarImage = reader.result;
                    state.profile.avatar = initials;
                    updateStorage('settingsProfile', state.profile);
                    renderAvatarUI();
                    showToastMessage('Avatar updated successfully!');
                }, `<img src="${reader.result}" style="width:80px;height:80px;border-radius:50%;margin:15px auto;display:block;object-fit:cover;" />`);
            };
            reader.readAsDataURL(file);
        }
    });

    document.getElementById('btn-avatar-remove').addEventListener('click', () => {
        const initials = `${state.profile.firstName.charAt(0)}${state.profile.lastName.charAt(0)}`.toUpperCase();
        state.profile.avatarImage = null;
        state.profile.avatar = initials;
        updateStorage('settingsProfile', state.profile);
        renderAvatarUI();
        showToastMessage('Avatar removed!', 'info');
    });

    // --- TAB TOGGLE HANDLERS ---
    document.querySelectorAll('.tab-button').forEach(button => {
        button.addEventListener('click', () => {
            document.querySelectorAll('.tab-button').forEach(btn => btn.classList.remove('active'));
            document.querySelectorAll('.tab-pane').forEach(pane => pane.classList.remove('active'));
            
            button.classList.add('active');
            const targetPane = button.getAttribute('data-tab');
            document.getElementById(`pane-${targetPane}`).classList.add('active');
        });
    });

    // --- DATA MUTATION ACTIONS ---
    document.getElementById('btn-save-profile').addEventListener('click', () => {
        const fName = document.getElementById('firstName').value.trim();
        const lName = document.getElementById('lastName').value.trim();
        const mail = document.getElementById('email').value.trim();

        if (!fName || !lName) {
            showToastMessage('First name and last name are required!', 'error');
            return;
        }
        if (!mail || !mail.includes('@')) {
            showToastMessage('Please enter a valid email address!', 'error');
            return;
        }

        state.profile.firstName = fName;
        state.profile.lastName = lName;
        state.profile.email = mail;
        state.profile.phone = document.getElementById('phone').value.trim();
        state.profile.avatar = `${fName.charAt(0)}${lName.charAt(0)}`.toUpperCase();

        updateStorage('settingsProfile', state.profile);
        renderAvatarUI();
        showToastMessage('Profile saved successfully!');
    });

    // Password strength check
    document.getElementById('newPassword').addEventListener('input', (e) => {
        const pwd = e.target.value;
        let score = 0;
        if (pwd.length >= 8) score++;
        if (pwd.length >= 12) score++;
        if (/[a-z]/.test(pwd) && /[A-Z]/.test(pwd)) score++;
        if (/\d/.test(pwd)) score++;
        if (/[^a-zA-Z0-9]/.test(pwd)) score++;

        const fill = document.getElementById('strength-fill');
        const txt = document.getElementById('strength-text');

        fill.className = 'strength-fill';
        txt.className = 'strength-text';

        if (score <= 2) {
            fill.classList.add('weak'); txt.classList.add('weak'); txt.textContent = 'Weak';
        } else if (score <= 3) {
            fill.classList.add('medium'); txt.classList.add('medium'); txt.textContent = 'Medium';
        } else {
            fill.classList.add('strong'); txt.classList.add('strong'); txt.textContent = 'Strong';
        }
    });

    document.getElementById('btn-update-password').addEventListener('click', () => {
        const current = document.getElementById('currentPassword').value;
        const newPwd = document.getElementById('newPassword').value;
        const confirm = document.getElementById('confirmPassword').value;

        if(!current || !newPwd) {
            showToastMessage('Please fill all password parameters!', 'error');
            return;
        }
        if(newPwd.length < 8) {
            showToastMessage('Password must be at least 8 characters!', 'error');
            return;
        }
        if(newPwd !== confirm) {
            showToastMessage('Passwords do not match!', 'error');
            return;
        }

        document.getElementById('form-password').reset();
        document.getElementById('strength-fill').className = 'strength-fill weak';
        document.getElementById('strength-text').className = 'strength-text weak';
        document.getElementById('strength-text').textContent = 'Weak';
        showToastMessage('Password changed successfully!');
    });

    document.getElementById('btn-forgot-password').addEventListener('click', () => {
        showToastMessage('Password reset link sent to your email!', 'info');
    });

    // Preferences configuration saves
    document.getElementById('btn-save-preferences').addEventListener('click', () => {
        state.preferences.language = document.getElementById('pref-language').value;
        state.preferences.timezone = document.getElementById('pref-timezone').value;
        state.preferences.dateFormat = document.getElementById('pref-dateFormat').value;
        
        updateStorage('settingsPreferences', state.preferences);
        showToastMessage('Preferences saved successfully!');
    });

    // Sidebar tracking direct binding
    document.getElementById('pref-sidebarCollapsed').addEventListener('change', (e) => {
        state.preferences.sidebarCollapsed = e.target.checked;
        updateStorage('settingsPreferences', state.preferences);
    });

    // Setup group switch selectors
    ['toggle-timeFormat', 'toggle-theme'].forEach(id => {
        document.getElementById(id).querySelectorAll('.toggle-option').forEach(btn => {
            btn.addEventListener('click', () => {
                const targetKey = id.replace('toggle-', '');
                const value = btn.getAttribute('data-value');
                state.preferences[targetKey] = value;
                
                syncToggleGroup(id, value);
                if(targetKey === 'theme') applyThemeStyles(value);
                updateStorage('settingsPreferences', state.preferences);
            });
        });
    });

    // Notifications binding loop
    Object.keys(state.notifications).forEach(key => {
        const el = document.getElementById(`notify-${key}`);
        if(el) {
            el.addEventListener('change', (e) => {
                state.notifications[key] = e.target.checked;
                updateStorage('settingsNotifications', state.notifications);
                showToastMessage(`${key.charAt(0).toUpperCase() + key.slice(1)} configuration shifted!`);
            });
        }
    });

    // Security - 2FA
    const update2FAUI = () => {
        const dot = document.getElementById('two-factor-dot');
        const text = document.getElementById('two-factor-text');
        const btn = document.getElementById('btn-toggle-2fa');

        if(state.security.twoFactor) {
            dot.className = 'status-dot active'; text.textContent = 'Enabled';
            btn.className = 'btn-security btn-danger'; btn.textContent = 'Disable';
        } else {
            dot.className = 'status-dot inactive'; text.textContent = 'Disabled';
            btn.className = 'btn-security btn-primary'; btn.textContent = 'Enable';
        }
    };

    document.getElementById('btn-toggle-2fa').addEventListener('click', () => {
        state.security.twoFactor = !state.security.twoFactor;
        updateStorage('settingsSecurity', state.security);
        update2FAUI();
        showToastMessage(`Two-factor authentication ${state.security.twoFactor ? 'enabled' : 'disabled'}!`);
    });

    // Security - Session Row Renderer
    const renderSessionsList = () => {
        const target = document.getElementById('sessions-list');
        target.innerHTML = '';
        state.security.sessions.forEach(s => {
            const row = document.createElement('div');
            row.className = 'session-item';
            row.innerHTML = `
                <div class="session-meta">
                    <span class="session-device">${s.device}</span>
                    <span class="session-location">${s.location} — <small>${s.time}</small></span>
                </div>
                ${!s.current ? `<button type="button" class="btn-revoke" data-id="${s.id}">Revoke</button>` : ''}
            `;
            target.appendChild(row);
        });

        // Add revoke element monitoring dynamically
        target.querySelectorAll('.btn-revoke').forEach(btn => {
            btn.addEventListener('click', () => {
                const id = parseInt(btn.getAttribute('data-id'));
                state.security.sessions = state.security.sessions.filter(s => s.id !== id);
                updateStorage('settingsSecurity', state.security);
                renderSessionsList();
                showToastMessage('Session revoked successfully!');
            });
        });
    };

    document.getElementById('btn-revoke-all').addEventListener('click', () => {
        state.security.sessions = state.security.sessions.filter(s => s.current);
        updateStorage('settingsSecurity', state.security);
        renderSessionsList();
        showToastMessage('All other sessions cleared!');
    });

    // Privacy - Visibility Sync
    document.getElementById('priv-profileVisibility').addEventListener('change', (e) => {
        state.privacy.profileVisibility = e.target.value;
        updateStorage('settingsPrivacy', state.privacy);
    });

    // Privacy - JSON Export Utility
    document.getElementById('btn-download-data').addEventListener('click', () => {
        const payload = { ...state, exportDate: new Date().toISOString() };
        const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(payload, null, 2));
        const downloadAnchor = document.createElement('a');
        downloadAnchor.setAttribute("href", dataStr);
        downloadAnchor.setAttribute("download", `bloom-academy-data-${Date.now()}.json`);
        document.body.appendChild(downloadAnchor);
        downloadAnchor.click();
        downloadAnchor.remove();
        showToastMessage('Your layout records have been downloaded!');
    });

    // Privacy - Danger Account Wipe Simulation
    document.getElementById('btn-delete-account').addEventListener('click', () => {
        openModal('Delete Account Infrastructure', 'Warning: This step triggers irreversible data destruction across platform parameters.', () => {
            localStorage.clear();
            showToastMessage('Account processing termination active. Moving down to access lines...', 'info');
            setTimeout(() => {
                window.location.href = '/login';
            }, 2000);
        });
    });

    // --- MODAL ENGINE CORE ---
    const openModal = (title, desc, confirmCallback, customHTML = '') => {
        modalTitle.textContent = title;
        modalDescription.textContent = desc;
        modalCustomContent.innerHTML = customHTML;
        activeModalAction = confirmCallback;
        modalContainer.classList.remove('hidden');
    };

    const closeModal = () => {
        modalContainer.classList.add('hidden');
        activeModalAction = null;
    };

    document.getElementById('btn-modal-cancel').addEventListener('click', closeModal);
    document.getElementById('btn-modal-confirm').addEventListener('click', () => {
        if(activeModalAction) activeModalAction();
        closeModal();
    });

    // Load State baseline directly on initialization complete
    loadSavedState();
});