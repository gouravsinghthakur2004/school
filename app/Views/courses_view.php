<!-- Unified Theme System -->
<link rel="stylesheet" href="<?= base_url('assets/css/theme.css') ?>">
<!-- Page-specific styles -->
<link rel="stylesheet" href="<?= base_url('assets/css/courses.css') ?>">

<div class="dashboard-content">
    <div class="page-header">
        <div class="page-header-content">
            <div class="page-title">
                <h1>📚 Courses Management</h1>
                <p>Manage academic programs, subjects, and course materials</p>
            </div>
            <div class="page-header-actions">
                <a href="<?= base_url('course-registration') ?>" class="btn btn-primary"><span>➕</span> Add Course</a>
            </div>
        </div>
    </div>

    <?php if(session()->getFlashdata('success')): ?>
        <div class="alert alert-success"><?= session()->getFlashdata('success') ?></div>
    <?php elseif(session()->getFlashdata('error')): ?>
        <div class="alert alert-danger"><?= session()->getFlashdata('error') ?></div>
    <?php endif; ?>

    <div class="stats-row">
        <div class="stat-card-small">
            <div class="stat-card-small-label">Total Courses</div>
            <div class="stat-card-small-value"><?= $total_courses ?></div>
        </div>
        <div class="stat-card-small">
            <div class="stat-card-small-label">Active Courses</div>
            <div class="stat-card-small-value"><?= $active_courses ?></div>
        </div>
        <div class="stat-card-small">
            <div class="stat-card-small-label">Total Students</div>
            <div class="stat-card-small-value"><?= number_format($total_students) ?></div>
        </div>
        <div class="stat-card-small">
            <div class="stat-card-small-label">Departments</div>
            <div class="stat-card-small-value"><?= $total_depts ?></div>
        </div>
    </div>

    <div class="filter-section">
        <form method="GET" action="<?= base_url('courses') ?>" class="filter-row">
            <div class="filter-group">
                <label>Search</label>
                <input type="text" name="search" placeholder="Search by name, code..." value="<?= esc($filters['search']) ?>">
            </div>
            <div class="filter-group">
                <label>Department</label>
                <select name="department" onchange="this.form.submit()">
                    <option value="">All Departments</option>
                    <?php 
                    $depts = ["Mathematics", "Science", "English", "Hindi", "Social Science", "Computer Science", "Physical Education", "Arts"];
                    foreach($depts as $d): ?>
                        <option value="<?= $d ?>" <?= $filters['department'] == $d ? 'selected' : '' ?>><?= $d ?></option>
                    <?php endforeach; ?>
                </select>
            </div>
            <div class="filter-group">
                <label>Level</label>
                <select name="level" onchange="this.form.submit()">
                    <option value="">All Levels</option>
                    <option value="Beginner" <?= $filters['level'] == 'Beginner' ? 'selected' : '' ?>>Beginner</option>
                    <option value="Intermediate" <?= $filters['level'] == 'Intermediate' ? 'selected' : '' ?>>Intermediate</option>
                    <option value="Advanced" <?= $filters['level'] == 'Advanced' ? 'selected' : '' ?>>Advanced</option>
                </select>
            </div>
            <div class="filter-group">
                <label>Status</label>
                <select name="status" onchange="this.form.submit()">
                    <option value="">All Status</option>
                    <option value="active" <?= $filters['status'] == 'active' ? 'selected' : '' ?>>Active</option>
                    <option value="inactive" <?= $filters['status'] == 'inactive' ? 'selected' : '' ?>>Inactive</option>
                    <option value="on-leave" <?= $filters['status'] == 'on-leave' ? 'selected' : '' ?>>On Leave</option>
                </select>
            </div>
            <?php if(array_filter($filters)): ?>
                <div class="filter-group">
                    <label>&nbsp;</label>
                    <a href="<?= base_url('courses') ?>" class="btn btn-outline">🔄 Reset</a>
                </div>
            <?php endif; ?>
        </form>
    </div>

    <div class="courses-table-container">
        <table class="courses-table">
            <thead>
                <tr>
                    <th>Course</th>
                    <th>Code</th>
                    <th>Department</th>
                    <th>Instructor</th>
                    <th>Level</th>
                    <th>Credits</th>
                    <th>Duration</th>
                    <th>Students</th>
                    <th>Status</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
                <?php if(!empty($courses)): foreach($courses as $course): ?>
                <tr id="row-<?= $course['id'] ?>">
                    <td>
                        <div class="course-info">
                            <div class="course-icon">📖</div>
                            <div>
                                <div class="course-name"><?= esc($course['name']) ?></div>
                                <div class="course-description"><?= esc($course['description']) ?></div>
                            </div>
                        </div>
                    </td>
                    <td><span class="course-code"><?= esc($course['code']) ?></span></td>
                    <td><?= esc($course['department']) ?></td>
                    <td><?= esc($course['instructor']) ?></td>
                    <td><span class="level-badge level-<?= strtolower(str_replace(' ', '-', $course['level'])) ?>"><?= esc($course['level']) ?></span></td>
                    <td><?= esc($course['credits']) ?></td>
                    <td><?= esc($course['duration']) ?></td>
                    <td><span class="students-count"><?= esc($course['students']) ?></span></td>
                    <td><span class="status-badge status-<?= $course['status'] ?>"><?= ucfirst($course['status']) ?></span></td>
                    <td>
                        <div class="action-buttons">
                            <button class="btn-icon btn-view" onclick="openViewModal(<?= $course['id'] ?>)" title="View">👁️</button>
                            <button class="btn-icon btn-edit" onclick="openEditModal(<?= $course['id'] ?>)" title="Edit">✏️</button>
                            <button class="btn-icon btn-delete" onclick="openDeleteModal(<?= $course['id'] ?>)" title="Delete">🗑️</button>
                        </div>
                    </td>
                </tr>
                <?php endforeach; else: ?>
                <tr>
                    <td colspan="10">
                        <div class="empty-state">
                            <div class="empty-state-icon">📚</div>
                            <div class="empty-state-text">No courses found</div>
                            <div class="empty-state-subtext">Try adjusting your filters or add a new course</div>
                            <?php if(array_filter($filters)): ?>
                                <a href="<?= base_url('courses') ?>" class="btn btn-outline" style="margin-top: 1rem; display: inline-block;">Clear Filters</a>
                            <?php endif; ?>
                        </div>
                    </td>
                </tr>
                <?php endif; ?>
            </tbody>
        </table>

        <?php if (!empty($pager)): ?>
            <div class="pagination-container">
                <?= $pager->links('default', 'default_full') ?>
            </div>
        <?php endif; ?>
    </div>
</div>

<div id="viewModal" class="modal-overlay">
    <div class="modal-content modal-large">
        <div class="modal-header">
            <h3>👁️ Course Details</h3>
            <button class="modal-close" onclick="closeModal('viewModal')">✕</button>
        </div>
        <div class="modal-body" id="viewModalBody">
            <!-- Content populated by JavaScript -->
        </div>
        <div class="modal-footer">
            <button class="btn-modal btn-cancel" onclick="closeModal('viewModal')">Close</button>
        </div>
    </div>
</div>

<div id="editModal" class="modal-overlay">
    <div class="modal-content modal-large">
        <div class="modal-header"><h3>✏️ Edit Course</h3><button class="modal-close" onclick="closeModal('editModal')">✕</button></div>
        <form id="editForm" onsubmit="submitEditForm(event)">
            <input type="hidden" name="id" id="edit_id">
            <div class="modal-body edit-form-grid">
                <div class="form-group"><label>Course Code</label><input type="text" name="code" id="edit_code"></div>
                <div class="form-group"><label>Course Name</label><input type="text" name="name" id="edit_name"></div>
                <div class="form-group">
                    <label>Department</label>
                    <select name="department" id="edit_department">
                        <option value="Mathematics">Mathematics</option>
                        <option value="Science">Science</option>
                        <option value="Computer Science">Computer Science</option>
                    </select>
                </div>
                <div class="form-group"><label>Instructor</label><input type="text" name="instructor" id="edit_instructor"></div>
                <div class="form-group"><label>Credits</label><input type="number" name="credits" id="edit_credits"></div>
                <div class="form-group"><label>Duration</label><input type="text" name="duration" id="edit_duration"></div>
                <div class="form-group"><label>Students</label><input type="number" name="students" id="edit_students"></div>
                <div class="form-group">
                    <label>Status</label>
                    <select name="status" id="edit_status">
                        <option value="active">Active</option>
                        <option value="on-leave">On Leave</option>
                        <option value="inactive">Inactive</option>
                    </select>
                </div>
                <div class="form-group full-width"><label>Description</label><textarea name="description" id="edit_description" rows="3"></textarea></div>
            </div>
            <div class="modal-footer">
                <button type="button" class="btn-modal btn-cancel" onclick="closeModal('editModal')">Cancel</button>
                <button type="submit" class="btn-modal btn-save">💾 Save Changes</button>
            </div>
        </form>
    </div>
</div>

<div id="deleteModal" class="modal-overlay">
    <div class="modal-content modal-small">
        <div class="modal-header"><h3>🗑️ Delete Course</h3><button class="modal-close" onclick="closeModal('deleteModal')">✕</button></div>
        <div class="modal-body">
            <p>Are you sure you want to completely remove this course?</p>
        </div>
        <div class="modal-footer">
            <button class="btn-modal btn-cancel" onclick="closeModal('deleteModal')">Cancel</button>
            <button class="btn-modal btn-delete" id="confirmDeleteBtn">Delete</button>
        </div>
    </div>
</div>

<div id="toast" class="toast-notification">
    <span class="toast-message" id="toastMessage"></span>
</div>

<script>const baseUrl = '<?= base_url() ?>';</script>
<script src="<?= base_url('assets/js/courses.js') ?>"></script>
</body>
</html>