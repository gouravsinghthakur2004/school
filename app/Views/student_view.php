<!-- Unified Theme System -->
<link rel="stylesheet" href="<?= base_url('assets/css/theme.css') ?>">
<!-- Page-specific styles -->
<link rel="stylesheet" href="<?= base_url('assets/css/students.css') ?>">

<div class="dashboard-content">
    <div class="page-header">
        <div class="page-header-content">
            <div class="page-title">
                <h1>👥 Students Management</h1>
                <p>Manage all student records, track attendance, and monitor academic progress</p>
            </div>
            <div class="page-header-actions">
                <a href="<?= base_url('student-registration') ?>" class="btn btn-primary">➕ Add Student</a>
            </div>
        </div>
    </div>

    <?php if (session()->getFlashdata('success')): ?>
        <div class="alert alert-success" style="margin:1rem 0;"><?= session()->getFlashdata('success') ?></div>
    <?php endif; ?>

    <div class="stats-row">
        <div class="stat-card-small">
            <div class="stat-card-small-label">Total Students</div>
            <div class="stat-card-small-value" id="stat-total">0</div>
        </div>
        <div class="stat-card-small">
            <div class="stat-card-small-label">Active Students</div>
            <div class="stat-card-small-value" id="stat-active">0</div>
        </div>
        <div class="stat-card-small">
            <div class="stat-card-small-label">Inactive Students</div>
            <div class="stat-card-small-value" id="stat-inactive">0</div>
        </div>
        <div class="stat-card-small">
            <div class="stat-card-small-label">Class 10 Students</div>
            <div class="stat-card-small-value" id="stat-class10">0</div>
        </div>
    </div>

    <div class="filter-section">
        <div class="filter-row">
            <div class="filter-group">
                <label>Search</label>
                <input type="text" id="search-input" placeholder="Search by name, email, or roll number...">
            </div>
            <div class="filter-group">
                <label>Class</label>
                <select id="class-filter">
                    <option value="">All Classes</option>
                    <option value="10-A">Class 10-A</option>
                    <option value="10-B">Class 10-B</option>
                    <option value="11-A">Class 11-A</option>
                    <option value="11-B">Class 11-B</option>
                    <option value="12-A">Class 12-A</option>
                    <option value="12-B">Class 12-B</option>
                </select>
            </div>
            <div class="filter-group">
                <label>Section</label>
                <select id="section-filter">
                    <option value="">All Sections</option>
                    <option value="A">Section A</option>
                    <option value="B">Section B</option>
                </select>
            </div>
        </div>
    </div>

    <div class="students-table-container">
        <table class="students-table">
            <thead>
                <tr>
                    <th>Student</th>
                    <th>Roll No</th>
                    <th>Class</th>
                    <th>Section</th>
                    <th>Status</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody id="students-table-body">
                </tbody>
        </table>

        <div class="pagination" id="pagination-container"></div>
    </div>
</div>

<div id="viewModal" class="modal-overlay display-none">
    <div class="modal-content modal-large">
        <div class="modal-header">
            <h3>👁️ Student Details</h3>
            <button class="modal-close" onclick="closeModal('viewModal')">✕</button>
        </div>
        <div class="modal-body" id="view-modal-body"></div>
        <div class="modal-footer">
            <button class="btn-modal btn-cancel" onclick="closeModal('viewModal')">Close</button>
        </div>
    </div>
</div>

<div id="editModal" class="modal-overlay display-none">
    <div class="modal-content modal-large">
        <div class="modal-header">
            <h3>✏️ Edit Student</h3>
            <button class="modal-close" onclick="closeModal('editModal')">✕</button>
        </div>
        <form id="edit-student-form">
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
                        <label>Roll Number</label>
                        <input type="text" name="rollNo" id="edit-rollNo">
                    </div>
                    <div class="form-group">
                        <label>Class</label>
                        <select name="class" id="edit-class">
                            <option value="10-A">Class 10-A</option>
                            <option value="10-B">Class 10-B</option>
                            <option value="11-A">Class 11-A</option>
                            <option value="11-B">Class 11-B</option>
                            <option value="12-A">Class 12-A</option>
                            <option value="12-B">Class 12-B</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label>Section</label>
                        <select name="section" id="edit-section">
                            <option value="A">Section A</option>
                            <option value="B">Section B</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label>Status</label>
                        <select name="status" id="edit-status">
                            <option value="active">Active</option>
                            <option value="inactive">Inactive</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label>Phone</label>
                        <input type="text" name="phone" id="edit-phone">
                    </div>
                    <div class="form-group">
                        <label>Date of Birth</label>
                        <input type="date" name="dob" id="edit-dob">
                    </div>
                    <div class="form-group">
                        <label>Gender</label>
                        <select name="gender" id="edit-gender">
                            <option value="Male">Male</option>
                            <option value="Female">Female</option>
                            <option value="Other">Other</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label>Blood Group</label>
                        <select name="bloodGroup" id="edit-bloodGroup">
                            <option value="A+">A+</option>
                            <option value="A-">A-</option>
                            <option value="B+">B+</option>
                            <option value="B-">B-</option>
                            <option value="AB+">AB+</option>
                            <option value="AB-">AB-</option>
                            <option value="O+">O+</option>
                            <option value="O-">O-</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label>Parent Name</label>
                        <input type="text" name="parentName" id="edit-parentName">
                    </div>
                    <div class="form-group">
                        <label>Parent Phone</label>
                        <input type="text" name="parentPhone" id="edit-parentPhone">
                    </div>
                    <div class="form-group full-width">
                        <label>Address</label>
                        <textarea name="address" id="edit-address" rows="3"></textarea>
                    </div>
                </div>
            </div>
            <div class="modal-footer">
                <button type="button" class="btn-modal btn-cancel" onclick="closeModal('editModal')">Cancel</button>
                <button type="submit" class="btn-modal btn-save">💾 Save Changes</button>
            </div>
        </form>
    </div>
</div>

<div id="deleteModal" class="modal-overlay display-none">
    <div class="modal-content modal-small">
        <div class="modal-header">
            <h3>🗑️ Delete Student</h3>
            <button class="modal-close" onclick="closeModal('deleteModal')">✕</button>
        </div>
        <div class="modal-body">
            <div class="delete-warning">
                <div class="delete-icon">⚠️</div>
                <p>Are you sure you want to delete <strong id="delete-student-name"></strong>?</p>
                <p class="delete-subtext">This action cannot be undone. All student data will be permanently removed.</p>
            </div>
        </div>
        <div class="modal-footer">
            <button class="btn-modal btn-cancel" onclick="closeModal('deleteModal')">Cancel</button>
            <button class="btn-modal btn-delete" id="confirm-delete-btn">🗑️ Delete Student</button>
        </div>
    </div>
</div>

<div id="toast-notification" class="toast-notification display-none">
    <span class="toast-icon" id="toast-icon"></span>
    <span class="toast-message" id="toast-message"></span>
</div>

<script>
    const BASE_URL = '<?= base_url() ?>';
</script>
<script src="<?= base_url('assets/js/students.js') ?>"></script>