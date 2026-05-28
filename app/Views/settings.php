<!-- Unified Theme System -->
<link rel="stylesheet" href="<?= base_url('assets/css/theme.css') ?>">
<!-- Page-specific styles -->
<link rel="stylesheet" href="<?= base_url('assets/css/settings.css') ?>">

<div class="settings-page">

    <div id="toast" class="toast hidden"></div>

    <div class="settings-header">
        <div class="header-content">
            <h1 class="header-title">⚙️ Settings</h1>
            <p class="header-subtitle"><?= esc($meta_description) ?></p>
        </div>
    </div>

    <div class="settings-tabs">
        <button class="tab-button active" data-tab="profile">
            <span class="tab-icon">👤</span> <span class="tab-label">Profile</span>
        </button>
        <button class="tab-button" data-tab="preferences">
            <span class="tab-icon">⚙️</span> <span class="tab-label">Preferences</span>
        </button>
        <button class="tab-button" data-tab="notifications">
            <span class="tab-icon">🔔</span> <span class="tab-label">Notifications</span>
        </button>
        <button class="tab-button" data-tab="security">
            <span class="tab-icon">🔒</span> <span class="tab-label">Security</span>
        </button>
        <button class="tab-button" data-tab="privacy">
            <span class="tab-icon">🛡️</span> <span class="tab-label">Privacy</span>
        </button>
    </div>

    <div class="settings-content">

        <div id="pane-profile" class="tab-pane active">
            <div class="settings-section">
                <div class="section-header">
                    <div class="section-icon">👤</div>
                    <div class="section-info">
                        <h3 class="section-title">Personal Information</h3>
                        <p class="section-description">Update your personal details and contact information</p>
                    </div>
                </div>
                <div class="section-content">
                    <div class="profile-header">
                        <div id="profile-avatar-container" class="profile-avatar-large">
                            <span id="avatar-fallback">JD</span>
                        </div>
                        <div class="profile-upload">
                            <input type="file" id="avatar-upload" accept="image/*" style="display: none;">
                            <button class="btn-upload" type="button" onclick="document.getElementById('avatar-upload').click()">Change Photo</button>
                            <button class="btn-remove hidden" id="btn-avatar-remove" type="button">Remove</button>
                            <span class="upload-hint">JPG, PNG or GIF. Max 2MB</span>
                        </div>
                    </div>

                    <form id="form-profile" onsubmit="event.preventDefault();">
                        <div class="form-grid">
                            <div class="form-group">
                                <label for="firstName">First Name</label>
                                <input type="text" id="firstName" class="form-input">
                            </div>
                            <div class="form-group">
                                <label for="lastName">Last Name</label>
                                <input type="text" id="lastName" class="form-input">
                            </div>
                            <div class="form-group">
                                <label for="email">Email Address</label>
                                <input type="email" id="email" class="form-input">
                            </div>
                            <div class="form-group">
                                <label for="phone">Phone Number</label>
                                <input type="tel" id="phone" class="form-input">
                            </div>
                            <div class="form-group">
                                <label for="role">Role</label>
                                <input type="text" id="role" class="form-input disabled" disabled value="Administrator">
                            </div>
                            <div class="form-group">
                                <label for="department">Department</label>
                                <input type="text" id="department" class="form-input disabled" disabled value="Administration">
                            </div>
                        </div>
                        <div class="settings-actions">
                            <button type="button" class="btn-save" id="btn-save-profile">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"></polyline></svg>
                                Save Changes
                            </button>
                        </div>
                    </form>
                </div>
            </div>

            <div class="settings-section">
                <div class="section-header">
                    <div class="section-icon">🔒</div>
                    <div class="section-info">
                        <h3 class="section-title">Change Password</h3>
                        <p class="section-description">Update your password to keep your account secure</p>
                    </div>
                </div>
                <div class="section-content">
                    <form id="form-password" onsubmit="event.preventDefault();">
                        <div class="password-form">
                            <div class="form-group">
                                <label for="currentPassword">Current Password</label>
                                <input type="password" id="currentPassword" class="form-input" placeholder="Enter current password">
                            </div>
                            <div class="form-group">
                                <label for="newPassword">New Password</label>
                                <input type="password" id="newPassword" class="form-input" placeholder="Enter new password">
                            </div>
                            <div class="form-group">
                                <label for="confirmPassword">Confirm New Password</label>
                                <input type="password" id="confirmPassword" class="form-input" placeholder="Confirm new password">
                            </div>
                            <div class="password-strength">
                                <span class="strength-label">Password Strength:</span>
                                <div class="strength-bar">
                                    <div id="strength-fill" class="strength-fill weak"></div>
                                </div>
                                <span id="strength-text" class="strength-text weak">Weak</span>
                            </div>
                        </div>
                        <div class="settings-actions">
                            <button type="button" class="btn-save" id="btn-update-password">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"></polyline></svg>
                                Update Password
                            </button>
                            <button type="button" class="btn-forgot" id="btn-forgot-password">Forgot Password?</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>

        <div id="pane-preferences" class="tab-pane">
            <div class="settings-section">
                <div class="section-header">
                    <div class="section-icon">🌐</div>
                    <div class="section-info">
                        <h3 class="section-title">Language & Region</h3>
                        <p class="section-description">Set your language and regional preferences</p>
                    </div>
                </div>
                <div class="section-content">
                    <div class="setting-item">
                        <div class="setting-info">
                            <label class="setting-label">Language</label>
                            <p class="setting-description">Choose your preferred language</p>
                        </div>
                        <div class="setting-control">
                            <select id="pref-language" class="form-select">
                                <option value="english">English</option>
                                <option value="hindi">हिंदी (Hindi)</option>
                                <option value="spanish">Español (Spanish)</option>
                                <option value="french">Français (French)</option>
                                <option value="german">Deutsch (German)</option>
                            </select>
                        </div>
                    </div>
                    <div class="setting-item">
                        <div class="setting-info">
                            <label class="setting-label">Timezone</label>
                            <p class="setting-description">Select your timezone</p>
                        </div>
                        <div class="setting-control">
                            <select id="pref-timezone" class="form-select">
                                <option value="Asia/Kolkata">Asia/Kolkata (IST)</option>
                                <option value="America/New_York">America/New_York (EST)</option>
                                <option value="America/Los_Angeles">America/Los_Angeles (PST)</option>
                                <option value="Europe/London">Europe/London (GMT)</option>
                                <option value="Europe/Paris">Europe/Paris (CET)</option>
                                <option value="Asia/Tokyo">Asia/Tokyo (JST)</option>
                                <option value="Australia/Sydney">Australia/Sydney (AEDT)</option>
                            </select>
                        </div>
                    </div>
                </div>
            </div>

            <div class="settings-section">
                <div class="section-header">
                    <div class="section-icon">📅</div>
                    <div class="section-info">
                        <h3 class="section-title">Date & Time Format</h3>
                        <p class="section-description">Customize how dates and times are displayed</p>
                    </div>
                </div>
                <div class="section-content">
                    <div class="setting-item">
                        <div class="setting-info">
                            <label class="setting-label">Date Format</label>
                            <p class="setting-description">Choose your preferred date format</p>
                        </div>
                        <div class="setting-control">
                            <select id="pref-dateFormat" class="form-select">
                                <option value="DD/MM/YYYY">DD/MM/YYYY</option>
                                <option value="MM/DD/YYYY">MM/DD/YYYY</option>
                                <option value="YYYY-MM-DD">YYYY-MM-DD</option>
                            </select>
                        </div>
                    </div>
                    <div class="setting-item">
                        <div class="setting-info">
                            <label class="setting-label">Time Format</label>
                            <p class="setting-description">Choose 12-hour or 24-hour format</p>
                        </div>
                        <div class="setting-control">
                            <div class="toggle-group" id="toggle-timeFormat">
                                <button type="button" class="toggle-option active" data-value="12h">12 Hour</button>
                                <button type="button" class="toggle-option" data-value="24h">24 Hour</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div class="settings-section">
                <div class="section-header">
                    <div class="section-icon">🎨</div>
                    <div class="section-info">
                        <h3 class="section-title">Appearance</h3>
                        <p class="section-description">Customize the look and feel</p>
                    </div>
                </div>
                <div class="section-content">
                    <div class="setting-item">
                        <div class="setting-info">
                            <label class="setting-label">Theme</label>
                            <p class="setting-description">Choose between light and dark mode</p>
                        </div>
                        <div class="setting-control">
                            <div class="toggle-group" id="toggle-theme">
                                <button type="button" class="toggle-option active" data-value="light">☀️ Light</button>
                                <button type="button" class="toggle-option" data-value="dark">🌙 Dark</button>
                            </div>
                        </div>
                    </div>
                    <div class="setting-item">
                        <div class="setting-info">
                            <label class="setting-label">Sidebar</label>
                            <p class="setting-description">Collapse sidebar by default</p>
                        </div>
                        <div class="setting-control">
                            <label class="switch">
                                <input type="checkbox" id="pref-sidebarCollapsed">
                                <span class="slider"></span>
                            </label>
                        </div>
                    </div>
                </div>
            </div>

            <div class="settings-actions">
                <button type="button" class="btn-save" id="btn-save-preferences">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"></polyline></svg>
                    Save Preferences
                </button>
            </div>
        </div>

        <div id="pane-notifications" class="tab-pane">
            <div class="settings-section">
                <div class="section-header">
                    <div class="section-icon">📧</div>
                    <div class="section-info">
                        <h3 class="section-title">Email Notifications</h3>
                        <p class="section-description">Manage your email notification preferences</p>
                    </div>
                </div>
                <div class="section-content">
                    <div class="setting-item">
                        <div class="setting-info">
                            <label class="setting-label">Email Notifications</label>
                            <p class="setting-description">Receive notifications via email</p>
                        </div>
                        <div class="setting-control">
                            <label class="switch">
                                <input type="checkbox" id="notify-email">
                                <span class="slider"></span>
                            </label>
                        </div>
                    </div>
                    <div class="setting-item">
                        <div class="setting-info">
                            <label class="setting-label">Important Updates</label>
                            <p class="setting-description">Receive critical system updates</p>
                        </div>
                        <div class="setting-control">
                            <label class="switch">
                                <input type="checkbox" id="notify-updates">
                                <span class="slider"></span>
                            </label>
                        </div>
                    </div>
                </div>
            </div>

            <div class="settings-section">
                <div class="section-header">
                    <div class="section-icon">📱</div>
                    <div class="section-info">
                        <h3 class="section-title">Push Notifications</h3>
                        <p class="section-description">Manage browser push notifications</p>
                    </div>
                </div>
                <div class="section-content">
                    <div class="setting-item">
                        <div class="setting-info">
                            <label class="setting-label">Push Notifications</label>
                            <p class="setting-description">Receive notifications in your browser</p>
                        </div>
                        <div class="setting-control">
                            <label class="switch">
                                <input type="checkbox" id="notify-push">
                                <span class="slider"></span>
                            </label>
                        </div>
                    </div>
                </div>
            </div>

            <div class="settings-section">
                <div class="section-header">
                    <div class="section-icon">📱</div>
                    <div class="section-info">
                        <h3 class="section-title">SMS Notifications</h3>
                        <p class="section-description">Receive text message notifications</p>
                    </div>
                </div>
                <div class="section-content">
                    <div class="setting-item">
                        <div class="setting-info">
                            <label class="setting-label">SMS Notifications</label>
                            <p class="setting-description">Receive notifications via SMS</p>
                        </div>
                        <div class="setting-control">
                            <label class="switch">
                                <input type="checkbox" id="notify-sms">
                                <span class="slider"></span>
                            </label>
                        </div>
                    </div>
                </div>
            </div>

            <div class="settings-section">
                <div class="section-header">
                    <div class="section-icon">⏰</div>
                    <div class="section-info">
                        <h3 class="section-title">Reminders</h3>
                        <p class="section-description">Manage reminder notifications</p>
                    </div>
                </div>
                <div class="section-content">
                    <div class="setting-item">
                        <div class="setting-info">
                            <label class="setting-label">Event Reminders</label>
                            <p class="setting-description">Get reminded about upcoming events</p>
                        </div>
                        <div class="setting-control">
                            <label class="switch">
                                <input type="checkbox" id="notify-reminders">
                                <span class="slider"></span>
                            </label>
                        </div>
                    </div>
                    <div class="setting-item">
                        <div class="setting-info">
                            <label class="setting-label">Assignment Reminders</label>
                            <p class="setting-description">Get notified about assignment deadlines</p>
                        </div>
                        <div class="setting-control">
                            <label class="switch">
                                <input type="checkbox" id="notify-assignments">
                                <span class="slider"></span>
                            </label>
                        </div>
                    </div>
                    <div class="setting-item">
                        <div class="setting-info">
                            <label class="setting-label">Event Announcements</label>
                            <p class="setting-description">Receive announcements about new events</p>
                        </div>
                        <div class="setting-control">
                            <label class="switch">
                                <input type="checkbox" id="notify-events">
                                <span class="slider"></span>
                            </label>
                        </div>
                    </div>
                    <div class="setting-item">
                        <div class="setting-info">
                            <label class="setting-label">School Announcements</label>
                            <p class="setting-description">Receive general school announcements</p>
                        </div>
                        <div class="setting-control">
                            <label class="switch">
                                <input type="checkbox" id="notify-announcements">
                                <span class="slider"></span>
                            </label>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <div id="pane-security" class="tab-pane">
            <div class="settings-section">
                <div class="section-header">
                    <div class="section-icon">🔐</div>
                    <div class="section-info">
                        <h3 class="section-title">Two-Factor Authentication</h3>
                        <p class="section-description">Add an extra layer of security to your account</p>
                    </div>
                </div>
                <div class="section-content">
                    <div class="security-status">
                        <div class="status-indicator">
                            <span id="two-factor-dot" class="status-dot inactive"></span>
                            <span id="two-factor-text" class="status-text">Disabled</span>
                        </div>
                        <button type="button" id="btn-toggle-2fa" class="btn-security btn-primary">Enable</button>
                    </div>
                </div>
            </div>

            <div class="settings-section">
                <div class="section-header">
                    <div class="section-icon">🖥️</div>
                    <div class="section-info">
                        <h3 class="section-title">Device Sessions</h3>
                        <p class="section-description">Manage your active logged-in device sessions</p>
                    </div>
                </div>
                <div class="section-content">
                    <div class="sessions-header">
                        <button type="button" class="btn-forgot" id="btn-revoke-all">Revoke All Other Sessions</button>
                    </div>
                    <div id="sessions-list" class="sessions-list">
                    </div>
                </div>
            </div>
        </div>

        <div id="pane-privacy" class="tab-pane">
            <div class="settings-section">
                <div class="section-header">
                    <div class="section-icon">🛡️</div>
                    <div class="section-info">
                        <h3 class="section-title">Data Privacy</h3>
                        <p class="section-description">Manage data sharing and export settings</p>
                    </div>
                </div>
                <div class="section-content">
                    <div class="setting-item">
                        <div class="setting-info">
                            <label class="setting-label">Profile Visibility</label>
                            <p class="setting-description">Who can see your profile details</p>
                        </div>
                        <div class="setting-control">
                            <select id="priv-profileVisibility" class="form-select">
                                <option value="everyone">Everyone</option>
                                <option value="members">Academy Members Only</option>
                                <option value="private">Private</option>
                            </select>
                        </div>
                    </div>
                    <div class="setting-item">
                        <div class="setting-info">
                            <label class="setting-label">Export Account Data</label>
                            <p class="setting-description">Download a structured JSON export tracking your layout</p>
                        </div>
                        <div class="setting-control">
                            <button type="button" class="btn-upload" id="btn-download-data">Download JSON</button>
                        </div>
                    </div>
                    <div class="setting-item danger">
                        <div class="setting-info">
                            <label class="setting-label">Delete Account</label>
                            <p class="setting-description">Permanently wipe your platform settings and profile entry</p>
                        </div>
                        <div class="setting-control">
                            <button type="button" class="btn-remove" id="btn-delete-account">Delete...</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>

    </div>
</div>

<div id="modal-container" class="modal-overlay hidden">
    <div class="modal-card">
        <h3 id="modal-title" class="modal-title">Confirm Action</h3>
        <p id="modal-description" class="modal-description">Are you sure you want to proceed?</p>
        <div id="modal-custom-content"></div>
        <div class="modal-footer">
            <button type="button" class="btn-forgot" id="btn-modal-cancel">Cancel</button>
            <button type="button" class="btn-save" id="btn-modal-confirm">Confirm</button>
        </div>
    </div>
</div>

<script src="<?= base_url('assets/js/settings.js') ?>"></script>
