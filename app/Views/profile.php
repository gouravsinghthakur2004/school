<!-- Unified Theme System -->
<link rel="stylesheet" href="<?= base_url('assets/css/theme.css') ?>">
<!-- Page-specific styles -->
<link rel="stylesheet" href="<?= base_url('assets/css/profile.css') ?>">

<div class="profile-page-container">
    <div class="profile-hero-banner"></div>

    <div class="profile-header-card">
        <div class="profile-header-inner">
            <div class="profile-avatar-large" id="profileAvatar">
                <?php
                    $parts = explode(' ', $profileData['name']);
                    echo count($parts) >= 2 ? strtoupper($parts[0][0] . $parts[1][0]) : strtoupper(substr($profileData['name'], 0, 2));
                ?>
                <div class="profile-status-indicator"></div>
            </div>
            <div class="profile-header-details">
                <div class="profile-name-row">
                    <h1 class="profile-name" id="displayProfileName"><?= esc($profileData['name']) ?></h1>
                    <div class="profile-badges">
                        <span class="profile-badge verified">✓ Verified</span>
                        <span class="profile-badge">Admin</span>
                    </div>
                </div>
                <div class="profile-role-text">System Administrator · Bloom Academy</div>
                <div class="profile-meta-row">
                    <div class="profile-meta-item"><span class="profile-meta-icon">🆔</span><span>EMP001</span></div>
                    <div class="profile-meta-item"><span class="profile-meta-icon">📅</span><span>Joined Jan 2023</span></div>
                    <div class="profile-meta-item"><span class="profile-meta-icon">📍</span><span id="displayProfileLocation"><?= esc($profileData['location']) ?></span></div>
                    <div class="profile-meta-item"><span class="profile-meta-icon">🌐</span><span id="displayProfileEmail"><?= esc($profileData['email']) ?></span></div>
                </div>
            </div>
            <div class="profile-actions-row">
                <button class="profile-action-btn secondary" id="openEditModalBtn">
                    <span>✏️</span><span>Edit</span>
                </button>
                <button class="profile-action-btn primary" id="openPasswordModalBtn">
                    <span>🔒</span><span>Security</span>
                </button>
            </div>
        </div>
    </div>

    <div class="profile-stats-grid">
        <?php foreach ($statsData as $stat): ?>
            <div class="stat-card <?= esc($stat['color']) ?>">
                <div class="stat-header">
                    <div class="stat-icon"><?= esc($stat['icon']) ?></div>
                    <?php
                        $isPositive = (strpos($stat['trend'], '+') !== false || strpos($stat['trend'], '98%') !== false);
                        $trendClass = $isPositive ? 'positive' : 'negative';
                    ?>
                    <div class="stat-trend <?= $trendClass ?>"><?= esc($stat['trend']) ?></div>
                </div>
                <div class="stat-value"><?= esc($stat['value']) ?></div>
                <div class="stat-label"><?= esc($stat['label']) ?></div>
            </div>
        <?php endforeach; ?>
    </div>

    <div class="profile-content-grid">
        <div class="profile-main-column">
            <div class="profile-section-card">
                <div class="section-card-header">
                    <div class="section-card-title">
                        <div class="section-card-icon">👤</div>
                        <span>Personal Information</span>
                    </div>
                    <div class="section-card-action" id="linkEditInfo">
                        <span>Edit</span><span>→</span>
                    </div>
                </div>
                <div class="section-card-body">
                    <div class="info-grid-layout">
                        <div class="info-field">
                            <span class="info-field-label">Full Name</span>
                            <span class="info-field-value" id="infoName"><?= esc($profileData['name']) ?></span>
                        </div>
                        <div class="info-field">
                            <span class="info-field-label">Date of Birth</span>
                            <span class="info-field-value" id="infoDob">15 August 1990</span>
                        </div>
                        <div class="info-field">
                            <span class="info-field-label">Gender</span>
                            <span class="info-field-value" id="infoGender"><?= esc($profileData['gender']) ?></span>
                        </div>
                        <div class="info-field">
                            <span class="info-field-label">Blood Group</span>
                            <span class="info-field-value">B+</span>
                        </div>
                        <div class="info-field">
                            <span class="info-field-label">Marital Status</span>
                            <span class="info-field-value">Single</span>
                        </div>
                        <div class="info-field">
                            <span class="info-field-label">Nationality</span>
                            <span class="info-field-value">Indian</span>
                        </div>
                    </div>
                </div>
            </div>

            <div class="profile-section-card">
                <div class="section-card-header">
                    <div class="section-card-title">
                        <div class="section-card-icon">📞</div>
                        <span>Contact Information</span>
                    </div>
                </div>
                <div class="section-card-body">
                    <div class="contact-cards-grid">
                        <div class="contact-card">
                            <div class="contact-card-icon">📧</div>
                            <div class="contact-card-content">
                                <div class="contact-card-label">Email</div>
                                <div class="contact-card-value" id="infoEmail"><?= esc($profileData['email']) ?></div>
                            </div>
                        </div>
                        <div class="contact-card">
                            <div class="contact-card-icon">📱</div>
                            <div class="contact-card-content">
                                <div class="contact-card-label">Phone</div>
                                <div class="contact-card-value" id="infoPhone"><?= esc($profileData['phone']) ?></div>
                            </div>
                        </div>
                        <div class="contact-card">
                            <div class="contact-card-icon">📍</div>
                            <div class="contact-card-content">
                                <div class="contact-card-label">Location</div>
                                <div class="contact-card-value" id="infoLocation"><?= esc($profileData['location']) ?></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div class="profile-section-card">
                <div class="section-card-header">
                    <div class="section-card-title">
                        <div class="section-card-icon">💼</div>
                        <span>Professional Information</span>
                    </div>
                </div>
                <div class="section-card-body">
                    <div class="info-grid-layout">
                        <div class="info-field"><span class="info-field-label">Employee ID</span><span class="info-field-value">EMP001</span></div>
                        <div class="info-field"><span class="info-field-label">Department</span><span class="info-field-value">Administration</span></div>
                        <div class="info-field"><span class="info-field-label">Designation</span><span class="info-field-value">System Administrator</span></div>
                        <div class="info-field"><span class="info-field-label">Experience</span><span class="info-field-value">5 Years</span></div>
                        <div class="info-field"><span class="info-field-label">Joining Date</span><span class="info-field-value">15 January 2023</span></div>
                        <div class="info-field"><span class="info-field-label">Reporting To</span><span class="info-field-value">Director</span></div>
                        <div class="info-field"><span class="info-field-label">Employment Type</span><span class="info-field-value">Full-time</span></div>
                        <div class="info-field"><span class="info-field-label">Work Schedule</span><span class="info-field-value">Mon - Fri (9AM - 6PM)</span></div>
                    </div>
                </div>
            </div>

            <div class="profile-section-card">
                <div class="section-card-header">
                    <div class="section-card-title">
                        <div class="section-card-icon">🕐</div>
                        <span>Recent Activity</span>
                    </div>
                    <div class="section-card-action"><span>View All</span><span>→</span></div>
                </div>
                <div class="section-card-body">
                    <div class="activity-timeline">
                        <?php foreach ($recentActivities as $activity): ?>
                            <div class="timeline-item">
                                <div class="timeline-dot <?= esc($activity['type']) ?>"></div>
                                <div class="timeline-content">
                                    <div class="timeline-header">
                                        <div class="timeline-title"><?= esc($activity['title']) ?></div>
                                        <div class="timeline-time"><?= esc($activity['time']) ?></div>
                                    </div>
                                    <div class="timeline-description"><?= esc($activity['description']) ?></div>
                                </div>
                            </div>
                        <?php endforeach; ?>
                    </div>
                </div>
            </div>
        </div>

        <div class="profile-sidebar-column">
            <div class="profile-section-card">
                <div class="section-card-header">
                    <div class="section-card-title">
                        <div class="section-card-icon">⚙️</div>
                        <span>Quick Settings</span>
                    </div>
                </div>
                <div class="section-card-body">
                    <div class="settings-list">
                        <div class="setting-list-item">
                            <div class="setting-item-left">
                                <div class="setting-item-icon">🔔</div>
                                <div class="setting-item-text">
                                    <div class="setting-item-title">Push Notifications</div>
                                    <div class="setting-item-description">Receive browser alerts</div>
                                </div>
                            </div>
                            <label class="toggle-switch">
                                <input type="checkbox" data-setting="push">
                                <span class="toggle-slider"></span>
                            </label>
                        </div>
                        <div class="setting-list-item">
                            <div class="setting-item-left">
                                <div class="setting-item-icon">📧</div>
                                <div class="setting-item-text">
                                    <div class="setting-item-title">Email Notifications</div>
                                    <div class="setting-item-description">Get updates via email</div>
                                </div>
                            </div>
                            <label class="toggle-switch">
                                <input type="checkbox" data-setting="email">
                                <span class="toggle-slider"></span>
                            </label>
                        </div>
                        <div class="setting-list-item">
                            <div class="setting-item-left">
                                <div class="setting-item-icon">💾</div>
                                <div class="setting-item-text">
                                    <div class="setting-item-title">Auto-Save</div>
                                    <div class="setting-item-description">Save changes automatically</div>
                                </div>
                            </div>
                            <label class="toggle-switch">
                                <input type="checkbox" data-setting="autoSave">
                                <span class="toggle-slider"></span>
                            </label>
                        </div>
                        <div class="setting-list-item">
                            <div class="setting-item-left">
                                <div class="setting-item-icon">🌙</div>
                                <div class="setting-item-text">
                                    <div class="setting-item-title">Dark Mode</div>
                                    <div class="setting-item-description">Switch to dark theme</div>
                                </div>
                            </div>
                            <label class="toggle-switch">
                                <input type="checkbox" data-setting="darkMode">
                                <span class="toggle-slider"></span>
                            </label>
                        </div>
                    </div>
                </div>
            </div>

            <div class="profile-section-card">
                <div class="section-card-header">
                    <div class="section-card-title">
                        <div class="section-card-icon">🏆</div>
                        <span>Skills & Badges</span>
                    </div>
                </div>
                <div class="section-card-body">
                    <div class="skills-grid">
                        <?php foreach ($skills as $skill): ?>
                            <div class="skill-tag">
                                <span class="skill-tag-icon"><?= esc($skill['icon']) ?></span>
                                <span><?= esc($skill['label']) ?></span>
                            </div>
                        <?php endforeach; ?>
                    </div>
                </div>
            </div>

            <div class="profile-section-card">
                <div class="section-card-header">
                    <div class="section-card-title">
                        <div class="section-card-icon">🔒</div>
                        <span>Security</span>
                    </div>
                </div>
                <div class="section-card-body">
                    <div class="settings-list">
                        <div class="setting-list-item">
                            <div class="setting-item-left">
                                <div class="setting-item-icon">🔐</div>
                                <div class="setting-item-text">
                                    <div class="setting-item-title">Two-Factor Auth</div>
                                    <div class="setting-item-description">Add extra security layer</div>
                                </div>
                            </div>
                            <label class="toggle-switch">
                                <input type="checkbox" data-setting="2fa">
                                <span class="toggle-slider"></span>
                            </label>
                        </div>
                        <div class="setting-list-item">
                            <div class="setting-item-left">
                                <div class="setting-item-icon">📱</div>
                                <div class="setting-item-text">
                                    <div class="setting-item-title">Login Alerts</div>
                                    <div class="setting-item-description">Get notified of new logins</div>
                                </div>
                            </div>
                            <label class="toggle-switch">
                                <input type="checkbox" data-setting="loginAlert">
                                <span class="toggle-slider"></span>
                            </label>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>

<div class="modal-overlay" id="editProfileModal">
    <div class="modal-container">
        <div class="modal-header">
            <h3 class="modal-title">Edit Profile</h3>
            <button class="modal-close" data-close-modal>&times;</button>
        </div>
        <form id="editProfileForm" action="<?= base_url('profile/update') ?>" method="POST">
            <div class="modal-body">
                <div class="form-group">
                    <label class="form-label">Full Name</label>
                    <input type="text" class="form-input" name="name" value="<?= esc($profileData['name']) ?>" required>
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <label class="form-label">Email Address</label>
                        <input type="email" class="form-input" name="email" value="<?= esc($profileData['email']) ?>" required>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Phone Number</label>
                        <input type="tel" class="form-input" name="phone" value="<?= esc($profileData['phone']) ?>">
                    </div>
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <label class="form-label">Date of Birth</label>
                        <input type="date" class="form-input" name="dob" value="<?= esc($profileData['dob']) ?>">
                    </div>
                    <div class="form-group">
                        <label class="form-label">Gender</label>
                        <select class="form-select" name="gender">
                            <option value="Male" <?= $profileData['gender'] === 'Male' ? 'selected' : '' ?>>Male</option>
                            <option value="Female" <?= $profileData['gender'] === 'Female' ? 'selected' : '' ?>>Female</option>
                            <option value="Other" <?= $profileData['gender'] === 'Other' ? 'selected' : '' ?>>Other</option>
                        </select>
                    </div>
                </div>
                <div class="form-group">
                    <label class="form-label">Location</label>
                    <input type="text" class="form-input" name="location" value="<?= esc($profileData['location']) ?>">
                </div>
            </div>
            <div class="modal-footer">
                <button type="button" class="btn btn-secondary" data-close-modal>Cancel</button>
                <button type="submit" class="btn btn-primary">Save Changes</button>
            </div>
        </form>
    </div>
</div>

<div class="modal-overlay" id="changePasswordModal">
    <div class="modal-container">
        <div class="modal-header">
            <h3 class="modal-title">Change Password</h3>
            <button class="modal-close" data-close-modal>&times;</button>
        </div>
        <form id="changePasswordForm" action="<?= base_url('profile/change-password') ?>" method="POST">
            <div class="modal-body">
                <div class="form-group">
                    <label class="form-label">Current Password</label>
                    <input type="password" class="form-input" name="currentPassword" required>
                </div>
                <div class="form-group">
                    <label class="form-label">New Password</label>
                    <input type="password" class="form-input" name="newPassword" required>
                </div>
                <div class="form-group">
                    <label class="form-label">Confirm New Password</label>
                    <input type="password" class="form-input" name="confirmPassword" required>
                </div>
            </div>
            <div class="modal-footer">
                <button type="button" class="btn btn-secondary" data-close-modal>Cancel</button>
                <button type="submit" class="btn btn-primary">Change Password</button>
            </div>
        </form>
    </div>
</div>

<div class="toast-notification" id="toastContainer">
    <div class="toast-icon" id="toastIcon">✓</div>
    <div class="toast-message" id="toastMessage">Success</div>
    <button class="toast-close" id="toastCloseBtn">&times;</button>
</div>

<script src="<?= base_url('assets/js/profile.js') ?>" defer></script>
