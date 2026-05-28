<!-- Unified Theme System -->
<link rel="stylesheet" href="<?= base_url('assets/css/theme.css') ?>">
<!-- Page-specific styles -->
<link rel="stylesheet" href="<?= base_url('assets/css/attendance.css') ?>">

<div class="dashboard-content">
    <div class="page-header">
        <div class="page-header-content">
            <div class="page-title">
                <h1>✅ Attendance Management</h1>
                <p>Track daily attendance, generate reports, and monitor student presence</p>
            </div>
        </div>
    </div>

    <div class="stats-row-attendance">
        <div class="stat-card-attendance stat-present">
            <div class="stat-icon">✓</div>
            <div class="stat-content">
                <div class="stat-value" id="count-present">0</div>
                <div class="stat-label">Present</div>
            </div>
        </div>
        <div class="stat-card-attendance stat-absent">
            <div class="stat-icon">✗</div>
            <div class="stat-content">
                <div class="stat-value" id="count-absent">0</div>
                <div class="stat-label">Absent</div>
            </div>
        </div>
        <div class="stat-card-attendance stat-late">
            <div class="stat-icon">⏱</div>
            <div class="stat-content">
                <div class="stat-value" id="count-late">0</div>
                <div class="stat-label">Late</div>
            </div>
        </div>
        <div class="stat-card-attendance stat-percentage">
            <div class="stat-icon">📊</div>
            <div class="stat-content">
                <div class="stat-value" id="attendance-rate">0%</div>
                <div class="stat-label">Attendance Rate</div>
            </div>
        </div>
    </div>

    <div class="filter-section">
        <div class="filter-row">
            <div class="filter-group">
                <label for="filter-date">Date</label>
                <input type="date" id="filter-date" max="<?= date('Y-m-d') ?>" value="<?= date('Y-m-d') ?>">
            </div>
            <div class="filter-group">
                <label for="filter-class">Class</label>
                <select id="filter-class">
                    <option value="10-A" selected>Class 10-A</option>
                    <option value="10-B">Class 10-B</option>
                    <option value="11-A">Class 11-A</option>
                    <option value="11-B">Class 11-B</option>
                    <option value="12-A">Class 12-A</option>
                    <option value="12-B">Class 12-B</option>
                </select>
            </div>
            <div class="filter-group">
                <label for="filter-status">Status Filter</label>
                <select id="filter-status">
                    <option value="">All Status</option>
                    <option value="present">Present</option>
                    <option value="absent">Absent</option>
                    <option value="late">Late</option>
                </select>
            </div>
            <div class="filter-group">
                <label for="search-query">Search</label>
                <input type="text" id="search-query" placeholder="Search by name or roll no...">
            </div>
            <div class="filter-group">
                <label>&nbsp;</label>
                <div class="bulk-actions">
                    <button type="button" class="btn-bulk btn-bulk-present" id="btn-all-present">✓ All Present</button>
                    <button type="button" class="btn-bulk btn-bulk-absent" id="btn-all-absent">✗ All Absent</button>
                </div>
            </div>
        </div>
        <div class="action-row">
            <button class="btn-action btn-save" id="btn-manual-save">💾 Save Attendance</button>
            <button class="btn-action btn-export" id="btn-export-csv">📥 Export CSV</button>
            <span class="unsaved-indicator" id="unsaved-indicator" style="display: none;">💾 Unsaved changes...</span>
        </div>
    </div>

    <div class="attendance-table-container">
        <table class="attendance-table">
            <thead>
                <tr>
                    <th>Student</th>
                    <th>Roll No</th>
                    <th>Class</th>
                    <th>Parent Contact</th>
                    <th>Attendance</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody id="attendance-table-body">
                </tbody>
        </table>

        <div class="pagination" id="pagination-container"></div>
    </div>
</div>

<div class="modal-overlay" id="notes-modal" style="display: none;">
    <div class="modal-content">
        <div class="modal-header">
            <h3 id="notes-modal-title">📝 Add Note</h3>
            <button class="modal-close" id="close-notes-modal">✕</button>
        </div>
        <div class="modal-body">
            <div class="note-info">
                <p><strong>Roll No:</strong> <span id="note-roll"></span></p>
                <p><strong>Class:</strong> <span id="note-class"></span></p>
                <p><strong>Date:</strong> <span id="note-date"></span></p>
            </div>
            <textarea class="note-textarea" id="note-text" placeholder="Add a note about this student's attendance..." rows="5"></textarea>
        </div>
        <div class="modal-footer">
            <button class="btn-modal btn-cancel" id="cancel-notes-modal">Cancel</button>
            <button class="btn-modal btn-save-note" id="btn-save-note">💾 Save Note</button>
        </div>
    </div>
</div>

<div class="modal-overlay" id="history-modal" style="display: none;">
    <div class="modal-content modal-large">
        <div class="modal-header">
            <h3 id="history-modal-title">📊 Attendance History</h3>
            <button class="modal-close" id="close-history-modal">✕</button>
        </div>
        <div class="modal-body">
            <div class="history-info">
                <p><strong>Roll No:</strong> <span id="history-roll"></span></p>
                <p><strong>Class:</strong> <span id="history-class"></span></p>
            </div>
            <div class="history-list" id="history-items-container">
                </div>
        </div>
        <div class="modal-footer">
            <button class="btn-modal btn-cancel" id="close-history-modal-btn">Close</button>
        </div>
    </div>
</div>

<div class="toast-notification" id="toast-container" style="display: none;">
    <span class="toast-icon" id="toast-icon"></span>
    <span class="toast-message" id="toast-message"></span>
    <button class="toast-close" id="btn-close-toast">×</button>
</div>

<script>
    const baseUrl = '<?= base_url() ?>';
</script>
<script src="<?= base_url('assets/js/attendance.js') ?>"></script>
