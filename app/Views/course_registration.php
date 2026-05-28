<!-- Unified Theme System -->
<link rel="stylesheet" href="<?= base_url('assets/css/theme.css') ?>">
<!-- Page-specific styles -->
<link rel="stylesheet" href="<?= base_url('assets/css/course_registration.css') ?>">

<div class="registration-page-content">
    <div class="registration-card">

        <?php if(session()->getFlashdata('success')): ?>
            <div class="alert alert-success"><?= session()->getFlashdata('success') ?></div>
        <?php elseif(session()->getFlashdata('error')): ?>
            <div class="alert alert-danger"><?= session()->getFlashdata('error') ?></div>
        <?php endif; ?>

        <div class="registration-header">
            <div class="registration-header-icon">📚</div>
            <h1>Course Registration</h1>
            <p>Fill in the details below to add a new course</p>
        </div>

        <form id="courseRegistrationForm" class="form-content" method="POST" action="<?= base_url('courses/store') ?>">

            <div class="form-section">
                <div class="form-section-title">
                    <span>📋</span> Basic Information
                </div>
                <div class="form-grid-2">
                    <div class="form-group">
                        <label>Course Name <span class="required">*</span></label>
                        <input type="text" name="courseName" required placeholder="e.g., Mathematics" />
                    </div>
                    <div class="form-group">
                        <label>Course Code <span class="required">*</span></label>
                        <input type="text" name="courseCode" required placeholder="e.g., MATH101" maxlength="20" />
                    </div>
                    <div class="form-group">
                        <label>Department <span class="required">*</span></label>
                        <select name="department" required>
                            <option value="">Select Department</option>
                            <option value="science">Science</option>
                            <option value="mathematics">Mathematics</option>
                            <option value="english">English</option>
                            <option value="hindi">Hindi</option>
                            <option value="social-science">Social Science</option>
                            <option value="computer-science">Computer Science</option>
                            <option value="physical-education">Physical Education</option>
                            <option value="arts">Arts</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label>Level <span class="required">*</span></label>
                        <select name="level" required>
                            <option value="">Select Level</option>
                            <option value="nursery">Nursery</option>
                            <option value="primary">Primary (1-5)</option>
                            <option value="middle">Middle (6-8)</option>
                            <option value="secondary">Secondary (9-10)</option>
                            <option value="senior">Senior (11-12)</option>
                        </select>
                    </div>
                </div>
                <div class="form-group">
                    <label>Course Description</label>
                    <textarea name="description" placeholder="Brief description of the course..."></textarea>
                </div>
            </div>

            <div class="form-section">
                <div class="form-section-title">
                    <span>📖</span> Course Details
                </div>
                <div class="form-grid-2">
                    <div class="form-group">
                        <label>Assigned Teacher <span class="required">*</span></label>
                        <select name="teacher" required>
                            <option value="">Select Teacher</option>
                            <?php foreach ($teachers as $teacher): ?>
                                <option value="<?= esc($teacher) ?>"><?= esc($teacher) ?></option>
                            <?php endforeach; ?>
                        </select>
                    </div>
                    <div class="form-group">
                        <label>Credit Hours</label>
                        <input type="number" name="creditHours" placeholder="e.g., 4" min="1" max="10" value="3" />
                    </div>
                    <div class="form-group">
                        <label>Max Students Capacity</label>
                        <input type="number" name="maxCapacity" placeholder="e.g., 40" min="1" max="100" value="40" />
                    </div>
                    <div class="form-group">
                        <label>Course Duration (Weeks)</label>
                        <input type="number" name="duration" placeholder="e.g., 16" min="1" max="52" value="16" />
                    </div>
                </div>
            </div>

            <div class="form-section">
                <div class="form-section-title">
                    <span>📅</span> Schedule
                </div>
                <div class="form-grid-2">
                    <div class="form-group">
                        <label>Days per Week</label>
                        <select name="daysPerWeek">
                            <option value="5">5 days/week</option>
                            <option value="1">1 day/week</option>
                            <option value="2">2 days/week</option>
                            <option value="3">3 days/week</option>
                            <option value="4">4 days/week</option>
                            <option value="6">6 days/week</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label>Duration per Class (Minutes)</label>
                        <input type="number" name="minutesPerClass" placeholder="e.g., 45" min="15" max="180" step="5" value="45" />
                    </div>
                </div>
                <div class="form-group">
                    <label>Select Course Icon</label>
                    <div class="icon-selection" id="iconSelectionContainer">
                        <div class="icon-option selected" data-icon="📚">📚</div>
                        <div class="icon-option" data-icon="📐">📐</div>
                        <div class="icon-option" data-icon="⚛️">⚛️</div>
                        <div class="icon-option" data-icon="🧪">🧪</div>
                        <div class="icon-option" data-icon="📖">📖</div>
                        <div class="icon-option" data-icon="🔤">🔤</div>
                        <div class="icon-option" data-icon="💻">💻</div>
                        <div class="icon-option" data-icon="🧬">🧬</div>
                        <div class="icon-option" data-icon="🏛️">🏛️</div>
                        <div class="icon-option" data-icon="🌍">🌍</div>
                        <div class="icon-option" data-icon="⚽">⚽</div>
                        <div class="icon-option" data-icon="🎨">🎨</div>
                        <div class="icon-option" data-icon="🎵">🎵</div>
                        <div class="icon-option" data-icon="📈">📈</div>
                        <div class="icon-option" data-icon="⚖️">⚖️</div>
                        <div class="icon-option" data-icon="🌿">🌿</div>
                    </div>
                    <input type="hidden" name="courseIcon" id="courseIconInput" value="📚" />
                </div>
            </div>

            <div class="form-section">
                <div class="form-section-title">
                    <span>⚙️</span> Additional Settings
                </div>
                <div class="form-grid-2">
                    <div class="form-group">
                        <label>Status</label>
                        <select name="status">
                            <option value="active">Active</option>
                            <option value="inactive">Inactive</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label>Prerequisites</label>
                        <input type="text" name="prerequisites" placeholder="e.g., Basic Mathematics" />
                    </div>
                </div>
                <div class="form-group">
                    <label>Course Materials/Notes</label>
                    <textarea name="materials" placeholder="List of textbooks, materials, or resources..."></textarea>
                </div>
            </div>

            <div class="form-actions">
                <button type="button" class="btn btn-outline" id="cancelBtn">Cancel</button>
                <button type="submit" class="btn btn-primary">
                    <span style="margin-right: 0.5rem;">✓</span>Add Course
                </button>
            </div>
        </form>
    </div>
</div>

<script>const BASE_URL = '<?= base_url() ?>';</script>
<script src="<?= base_url('assets/js/course_registration.js') ?>"></script>
