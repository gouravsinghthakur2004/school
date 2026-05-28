<!-- Unified Theme System -->
<link rel="stylesheet" href="<?= base_url('assets/css/theme.css') ?>">
<!-- Page-specific styles -->
<link rel="stylesheet" href="<?= base_url('assets/css/teachers.css'); ?>">

<div class="dashboard-content">
        <div class="page-header">
            <div class="page-header-content">
                <div class="page-title">
                    <h1>👨‍🏫 Teacher Management</h1>
                    <p>Manage all faculty records, track assignments, and monitor performance</p>
                </div>
                <div class="page-header-actions">
                    <a href="<?= base_url('teacher-registration'); ?>" class="btn btn-primary">
                        <span>➕</span> Add Teacher
                    </a>
                </div>
            </div>
        </div>

        <div class="stats-row">
            <div class="stat-card-small">
                <div class="stat-card-small-label">Total Teachers</div>
                <div class="stat-card-small-value" id="stat-total">0</div>
            </div>
            <div class="stat-card-small">
                <div class="stat-card-small-label">Active Teachers</div>
                <div class="stat-card-small-value" id="stat-active">0</div>
            </div>
            <div class="stat-card-small">
                <div class="stat-card-small-label">On Leave</div>
                <div class="stat-card-small-value" id="stat-leave" style="color: #FFB74D;">0</div>
            </div>
            <div class="stat-card-small">
                <div class="stat-card-small-label">Inactive</div>
                <div class="stat-card-small-value" id="stat-inactive" style="color: #E57373;">0</div>
            </div>
        </div>

        <div class="filter-section">
            <div class="filter-row">
                <div class="filter-group">
                    <label>Search</label>
                    <input type="text" id="search-term" placeholder="Search by name, email, or ID...">
                </div>
                <div class="filter-group">
                    <label>Department</label>
                    <select id="filter-department">
                        <option value="">All Departments</option>
                        <option value="Science">Science</option>
                        <option value="Mathematics">Mathematics</option>
                        <option value="English">English</option>
                        <option value="Hindi">Hindi</option>
                        <option value="Social Science">Social Science</option>
                        <option value="Computer Science">Computer Science</option>
                        <option value="Physical Education">Physical Education</option>
                        <option value="Arts">Arts</option>
                    </select>
                </div>
                <div class="filter-group">
                    <label>Designation</label>
                    <select id="filter-designation">
                        <option value="">All Designations</option>
                        <option value="Principal">Principal</option>
                        <option value="Vice Principal">Vice Principal</option>
                        <option value="Head Teacher">Head Teacher</option>
                        <option value="Senior Teacher">Senior Teacher</option>
                        <option value="Teacher">Teacher</option>
                        <option value="Assistant Teacher">Assistant Teacher</option>
                    </select>
                </div>
                <div class="filter-group">
                    <label>Status</label>
                    <select id="filter-status">
                        <option value="">All Status</option>
                        <option value="active">Active</option>
                        <option value="on-leave">On Leave</option>
                        <option value="inactive">Inactive</option>
                    </select>
                </div>
                <div class="filter-group" id="reset-btn-container" style="flex: '0 0 auto'; display: none;">
                    <label>&nbsp;</label>
                    <button type="button" class="btn btn-outline" id="btn-reset" style="padding: 0.75rem 1.5rem; font-size: 0.875rem; height: 46px;">
                        🔄 Reset
                    </button>
                </div>
            </div>
        </div>

        <div class="teachers-table-container">
            <table class="teachers-table">
                <thead>
                    <tr>
                        <th>Teacher</th>
                        <th>Employee ID</th>
                        <th>Department</th>
                        <th>Designation</th>
                        <th>Qualification</th>
                        <th>Experience</th>
                        <th>Contact</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody id="teachers-table-body">
                    </tbody>
            </table>

            <div class="pagination" id="pagination-container">
                <div class="pagination-info" id="pagination-info"></div>
                <div class="pagination-buttons" id="pagination-buttons"></div>
            </div>
        </div>
    </div>

    <?php if (session()->getFlashdata('success')): ?>
        <div class="alert alert-success" style="margin:1rem 0;"><?= session()->getFlashdata('success') ?></div>
    <?php endif; ?>

    <div id="view-modal" class="modal-overlay" style="display: none;">
        <div class="modal-content modal-large">
            <div class="modal-header">
                <h3>👁️ Teacher Details</h3>
                <button class="modal-close" onclick="closeModal('view-modal')">✕</button>
            </div>
            <div class="modal-body" id="view-modal-body"></div>
            <div class="modal-footer">
                <button class="btn-modal btn-cancel" onclick="closeModal('view-modal')">Close</button>
            </div>
        </div>
    </div>

    <div id="edit-modal" class="modal-overlay" style="display: none;">
        <div class="modal-content modal-large">
            <div class="modal-header">
                <h3>✏️ Edit Teacher</h3>
                <button class="modal-close" onclick="closeModal('edit-modal')">✕</button>
            </div>
            <form id="edit-teacher-form">
                <div class="modal-body">
                    <input type="hidden" name="id" id="edit-id">
                    <div class="edit-form-grid">
                        <div class="form-group">
                            <label>Full Name</label>
                            <input type="text" name="name" id="edit-name">
                        </div>
                        <div class="form-group">
                            <label>Email</label>
                            <input type="email" name="email" id="edit-email">
                        </div>
                        <div class="form-group">
                            <label>Employee ID</label>
                            <input type="text" name="employeeId" id="edit-empId">
                        </div>
                        <div class="form-group">
                            <label>Department</label>
                            <select name="department" id="edit-dept">
                                <option value="Science">Science</option>
                                <option value="Mathematics">Mathematics</option>
                                <option value="English">English</option>
                                <option value="Hindi">Hindi</option>
                                <option value="Computer Science">Computer Science</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label>Designation</label>
                            <select name="designation" id="edit-desg">
                                <option value="Senior Teacher">Senior Teacher</option>
                                <option value="Head Teacher">Head Teacher</option>
                                <option value="Teacher">Teacher</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label>Qualification</label>
                            <input type="text" name="qualification" id="edit-qual">
                        </div>
                        <div class="form-group">
                            <label>Experience</label>
                            <input type="text" name="experience" id="edit-exp">
                        </div>
                        <div class="form-group">
                            <label>Contact</label>
                            <input type="text" name="contact" id="edit-contact">
                        </div>
                        <div class="form-group">
                            <label>Status</label>
                            <select name="status" id="edit-status">
                                <option value="active">Active</option>
                                <option value="on-leave">On Leave</option>
                                <option value="inactive">Inactive</option>
                            </select>
                        </div>
                    </div>
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn-modal btn-cancel" onclick="closeModal('edit-modal')">Cancel</button>
                    <button type="submit" class="btn-modal btn-save">💾 Save Changes</button>
                </div>
            </form>
        </div>
    </div>

    <div id="delete-modal" class="modal-overlay" style="display: none;">
        <div class="modal-content modal-small">
            <div class="modal-header">
                <h3>🗑️ Delete Teacher</h3>
                <button class="modal-close" onclick="closeModal('delete-modal')">✕</button>
            </div>
            <div class="modal-body">
                <div class="delete-warning">
                    <div class="delete-icon">⚠️</div>
                    <p>Are you sure you want to delete <strong id="delete-teacher-name"></strong>?</p>
                    <p class="delete-subtext">This action cannot be undone.</p>
                </div>
            </div>
            <div class="modal-footer">
                <button class="btn-modal btn-cancel" onclick="closeModal('delete-modal')">Cancel</button>
                <button class="btn-modal btn-delete" id="confirm-delete-btn">🗑️ Delete Teacher</button>
            </div>
        </div>
    </div>

    <script>
        const API_BASE_URL = '<?= base_url('api/teachers'); ?>';
    </script>
    <script src="<?= base_url('assets/js/teachers.js'); ?>"></script>