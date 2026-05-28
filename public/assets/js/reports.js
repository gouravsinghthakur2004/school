document.addEventListener('DOMContentLoaded', function () {
    
    // Application Context Core Configuration
    let activeTab = 'all';
    let searchQuery = '';
    let dateRange = 'this-month';
    let selectedReportId = null;

    const tabs = [
        { id: 'all', name: 'All Reports', icon: '📊' },
        { id: 'student', name: 'Student', icon: '👨‍🎓' },
        { id: 'teacher', name: 'Teacher', icon: '👨‍🏫' },
        { id: 'academic', name: 'Academic', icon: '📚' },
        { id: 'financial', name: 'Financial', icon: '💰' },
        { id: 'attendance', name: 'Attendance', icon: '✅' },
    ];

    const reportsData = {
        student: [
            { id: 'student-list', title: 'Student Directory', description: 'Complete list of all enrolled students', icon: '👥', stats: { value1: '1,247', label1: 'Total Students', value2: '12', label2: 'Classes' }, color: 'blue', lastUpdated: 'Today', downloads: 234 },
            { id: 'student-performance', title: 'Performance Report', description: 'Academic performance and grades analysis', icon: '📈', stats: { value1: '78%', label1: 'Avg Score', value2: '82%', label2: 'Pass Rate' }, color: 'green', lastUpdated: 'Today', downloads: 156 },
            { id: 'student-attendance', title: 'Attendance Summary', description: 'Student attendance records and trends', icon: '📊', stats: { value1: '94%', label1: 'Attendance', value2: '245', label2: 'Days' }, color: 'purple', lastUpdated: 'Today', downloads: 189 },
            { id: 'student-discipline', title: 'Discipline Records', description: 'Student conduct and disciplinary actions', icon: '⚠️', stats: { value1: '15', label1: 'Cases', value2: '98%', label2: 'Compliance' }, color: 'red', lastUpdated: 'Yesterday', downloads: 45 },
            { id: 'student-achievements', title: 'Achievements & Awards', description: 'Student achievements and recognitions', icon: '🏆', stats: { value1: '127', label1: 'Awards', value2: '45', label2: 'Students' }, color: 'orange', lastUpdated: 'This week', downloads: 78 }
        ],
        teacher: [
            { id: 'teacher-directory', title: 'Teacher Directory', description: 'Complete staff information and details', icon: '👨‍🏫', stats: { value1: '89', label1: 'Teachers', value2: '8', label2: 'Departments' }, color: 'orange', lastUpdated: 'Today', downloads: 145 },
            { id: 'teacher-attendance', title: 'Staff Attendance', description: 'Teacher attendance and leave records', icon: '⏰', stats: { value1: '98%', label1: 'Attendance', value2: '5', label2: 'On Leave' }, color: 'teal', lastUpdated: 'Today', downloads: 67 },
            { id: 'teacher-workload', title: 'Workload Analysis', description: 'Teaching load and class assignments', icon: '📚', stats: { value1: '28', label1: 'Avg Hours', value2: '42', label2: 'Courses' }, color: 'purple', lastUpdated: 'This week', downloads: 89 },
            { id: 'teacher-performance', title: 'Performance Review', description: 'Teacher performance evaluations', icon: '⭐', stats: { value1: '4.5', label1: 'Avg Rating', value2: '92%', label2: 'Satisfaction' }, color: 'green', lastUpdated: 'This month', downloads: 34 }
        ],
        academic: [
            { id: 'course-report', title: 'Course Overview', description: 'All courses and subjects information', icon: '📖', stats: { value1: '48', label1: 'Courses', value2: '8', label2: 'Departments' }, color: 'purple', lastUpdated: 'Today', downloads: 201 },
            { id: 'exam-results', title: 'Examination Results', description: 'Term and final exam results summary', icon: '🎯', stats: { value1: '82%', label1: 'Pass Rate', value2: '234', label2: 'Distinctions' }, color: 'green', lastUpdated: 'Yesterday', downloads: 178 },
            { id: 'assessment-report', title: 'Assessment Analysis', description: 'Quiz, test and project performance', icon: '📊', stats: { value1: '156', label1: 'Assessments', value2: '75%', label2: 'Avg Score' }, color: 'blue', lastUpdated: 'This week', downloads: 123 },
            { id: 'homework-report', title: 'Homework Submission', description: 'Assignment completion rates', icon: '📝', stats: { value1: '89%', label1: 'Submission', value2: '1,245', label2: 'Assignments' }, color: 'orange', lastUpdated: 'Today', downloads: 156 },
            { id: 'library-report', title: 'Library Usage', description: 'Library resources and usage statistics', icon: '📚', stats: { value1: '5,234', label1: 'Books Issued', value2: '456', label2: 'Members' }, color: 'teal', lastUpdated: 'This week', downloads: 67 }
        ],
        financial: [
            { id: 'fee-collection', title: 'Fee Collection', description: 'Fee payment status and collection', icon: '💵', stats: { value1: '₹4.2L', label1: 'Collected', value2: '₹1.6L', label2: 'Pending' }, color: 'green', lastUpdated: 'Today', downloads: 234 },
            { id: 'fee-defaulters', title: 'Defaulters List', description: 'Students with pending fee payments', icon: '⚠️', stats: { value1: '45', label1: 'Defaulters', value2: '₹65K', label2: 'Overdue' }, color: 'red', lastUpdated: 'Today', downloads: 189 },
            { id: 'financial-summary', title: 'Financial Summary', description: 'Income, expenses and budget analysis', icon: '📈', stats: { value1: '+12%', label1: 'Growth', value2: '₹5.8L', label2: 'Revenue' }, color: 'blue', lastUpdated: 'This month', downloads: 67 },
            { id: 'salary-report', title: 'Salary Statement', description: 'Staff salary and payment details', icon: '💰', stats: { value1: '89', label1: 'Employees', value2: '₹2.8L', label2: 'Total' }, color: 'orange', lastUpdated: 'This month', downloads: 45 },
            { id: 'expense-report', title: 'Expense Analysis', description: 'Detailed expense breakdown', icon: '📊', stats: { value1: '₹3.2L', label1: 'Expenses', value2: '18', label2: 'Categories' }, color: 'purple', lastUpdated: 'This week', downloads: 78 }
        ],
        attendance: [
            { id: 'daily-attendance', title: 'Daily Attendance', description: 'Day-wise attendance records', icon: '📅', stats: { value1: '94%', label1: 'Today', value2: '96%', label2: 'This Week' }, color: 'green', lastUpdated: 'Today', downloads: 567 },
            { id: 'monthly-attendance', title: 'Monthly Summary', description: 'Monthly attendance overview', icon: '📊', stats: { value1: '95%', label1: 'This Month', value2: '92%', label2: 'Last Month' }, color: 'blue', lastUpdated: 'Today', downloads: 234 },
            { id: 'class-attendance', title: 'Class-wise Report', description: 'Attendance by class and section', icon: '👥', stats: { value1: '12', label1: 'Classes', value2: '94%', label2: 'Avg Rate' }, color: 'purple', lastUpdated: 'Yesterday', downloads: 189 },
            { id: 'attendance-trends', title: 'Attendance Trends', description: 'Long-term attendance patterns', icon: '📈', stats: { value1: '+3%', label1: 'Improvement', value2: '245', label2: 'Days' }, color: 'orange', lastUpdated: 'This week', downloads: 123 }
        ]
    };

    const colorClasses = {
        blue: { bg: 'rgba(59, 130, 246, 0.1)', text: '#3B82F6' },
        green: { bg: 'rgba(16, 185, 129, 0.1)', text: '#10B981' },
        purple: { bg: 'rgba(139, 92, 246, 0.1)', text: '#8B5CF6' },
        orange: { bg: 'rgba(249, 115, 22, 0.1)', text: '#F97316' },
        red: { bg: 'rgba(239, 68, 68, 0.1)', text: '#EF4444' },
        teal: { bg: 'rgba(20, 184, 166, 0.1)', text: '#14B8A6' }
    };

    // Build Overview Metric System Blocks
    const statCardsData = [
        { icon: '📄', value: '24', label: 'Report Types', trend: { value: '+3 new', positive: true }, color: 'blue' },
        { icon: '📥', value: '1,567', label: 'Downloads (This Month)', trend: { value: '+12%', positive: true }, color: 'green' },
        { icon: '⏱️', value: '2.3s', label: 'Avg Generation Time', trend: { value: '-0.5s', positive: true }, color: 'purple' },
        { icon: '📅', value: '2024-25', label: 'Academic Year', trend: null, color: 'orange' }
    ];

    // Node Referencing Initialization
    const statsOverviewContainer = document.getElementById('statsOverviewContainer');
    const tabsContainer = document.getElementById('tabsContainer');
    const reportsGridContainer = document.getElementById('reportsGridContainer');
    const reportSearchInput = document.getElementById('reportSearchInput');
    const dateRangeSelect = document.getElementById('dateRangeSelect');
    const activeCountDisplay = document.getElementById('activeCountDisplay');
    const countLabelText = document.getElementById('countLabelText');
    const clearSearchBtn = document.getElementById('clearSearchBtn');
    const modalContainer = document.getElementById('modalContainer');

    // Render Stats View Blocks
    function renderStats() {
        statsOverviewContainer.innerHTML = statCardsData.map(card => {
            const colors = colorClasses[card.color] || colorClasses.blue;
            return `
                <div class="stat-card">
                    <div class="stat-icon" style="background-color: ${colors.bg}">
                        <span style="font-size: 1.5rem;">${card.icon}</span>
                    </div>
                    <div class="stat-content">
                        <div class="stat-value">${card.value}</div>
                        <div class="stat-label">${card.label}</div>
                        ${card.trend ? `
                            <div class="stat-trend" style="color: ${card.trend.positive ? '#10B981' : '#EF4444'}">
                                ${card.trend.positive ? '↑' : '↓'} ${card.trend.value}
                            </div>
                        ` : ''}
                    </div>
                </div>
            `;
        }).join('');
    }

    // Render Selection Tabs Grid
    function renderTabs() {
        tabsContainer.innerHTML = tabs.map(tab => `
            <button class="tab-button ${activeTab === tab.id ? 'active' : ''}" data-id="${tab.id}">
                <span class="tab-icon">${tab.icon}</span>
                <span class="tab-label">${tab.name}</span>
                ${activeTab === tab.id ? '<span class="tab-indicator"></span>' : ''}
            </button>
        `).join('');

        // Attach Select Click Event Listeners
        tabsContainer.querySelectorAll('.tab-button').forEach(btn => {
            btn.addEventListener('click', function () {
                activeTab = this.getAttribute('data-id');
                renderTabs();
                renderFilteredReports();
            });
        });
    }

    // Filter Logic Handling Matrix
    function renderFilteredReports() {
        let allReports = Object.values(reportsData).flat();
        let reports = activeTab === 'all' ? allReports : (reportsData[activeTab] || []);

        if (searchQuery) {
            reports = reports.filter(r =>
                r.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                r.description.toLowerCase().includes(searchQuery.toLowerCase())
            );
            clearSearchBtn.style.display = 'block';
        } else {
            clearSearchBtn.style.display = 'none';
        }

        // Counter UI Engine
        activeCountDisplay.textContent = reports.length;
        countLabelText.textContent = `report${reports.length !== 1 ? 's' : ''} found`;

        if (reports.length === 0) {
            reportsGridContainer.innerHTML = `
                <div class="empty-state">
                    <div class="empty-icon">📊</div>
                    <h3>No reports found</h3>
                    <p>Try adjusting your search or filters</p>
                </div>
            `;
            return;
        }

        // Render Cards Grid
        reportsGridContainer.innerHTML = reports.map(report => {
            const colors = colorClasses[report.color] || colorClasses.blue;
            return `
                <div class="report-card">
                    <div class="report-card-header">
                        <div class="report-icon" style="background-color: ${colors.bg}; color: ${colors.text}">
                            ${report.icon}
                        </div>
                        <div class="report-info">
                            <h3 class="report-title">${report.title}</h3>
                            <p class="report-description">${report.description}</p>
                        </div>
                    </div>
                    <div class="report-stats">
                        <div class="report-stat-item">
                            <span class="report-stat-value" style="color: ${colors.text}">${report.stats.value1}</span>
                            <span class="report-stat-label">${report.stats.label1}</span>
                        </div>
                        <div class="report-stat-divider"></div>
                        <div class="report-stat-item">
                            <span class="report-stat-value" style="color: ${colors.text}">${report.stats.value2}</span>
                            <span class="report-stat-label">${report.stats.label2}</span>
                        </div>
                    </div>
                    <div class="report-meta">
                        <span class="report-meta-item">📅 ${report.lastUpdated}</span>
                        <span class="report-meta-item">📥 ${report.downloads} downloads</span>
                    </div>
                    <div class="report-actions">
                        <button class="btn-report btn-preview" data-id="${report.id}">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                                <circle cx="12" cy="12" r="3"></circle>
                            </svg>
                            Preview
                        </button>
                        <button class="btn-report btn-download" data-id="${report.id}" style="background-color: ${colors.text}; border-color: ${colors.text}">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                                <polyline points="7 10 12 15 17 10"></polyline>
                                <line x1="12" y1="15" x2="12" y2="3"></line>
                            </svg>
                            Download
                        </button>
                    </div>
                </div>
            `;
        }).join('');

        // Action Trigger Binding Contexts
        reportsGridContainer.querySelectorAll('.btn-preview').forEach(b => {
            b.addEventListener('click', () => handlePreview(b.getAttribute('data-id')));
        });
        reportsGridContainer.querySelectorAll('.btn-download').forEach(b => {
            b.addEventListener('click', () => handleDownload(b.getAttribute('data-id')));
        });
    }

    // Process local Data Array extraction
    function fetchStorageData(reportId) {
        let data = [];
        if (reportId.includes('student')) {
            data = localStorage.getItem('studentsData');
        } else if (reportId.includes('teacher')) {
            data = localStorage.getItem('teachersData');
        } else if (reportId.includes('course')) {
            data = localStorage.getItem('coursesData');
        } else if (reportId.includes('fee') || reportId.includes('financial')) {
            data = localStorage.getItem('feesData');
        } else if (reportId.includes('attendance')) {
            data = localStorage.getItem('attendanceData');
        }
        return data ? JSON.parse(data) : [];
    }

    // Direct Browser Download Script Function
    function handleDownload(reportId) {
        let data = fetchStorageData(reportId);
        let filename = `${reportId}-report.csv`;
        let title = reportId.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());

        if (data && (data.length > 0 || typeof data === 'object' && Object.keys(data).length > 0)) {
            // Normalize potential key/value objects from storage mapping array styles
            if (!Array.isArray(data)) {
                data = Object.entries(data).map(([k, v]) => ({ Metric: k, DataValue: v }));
            }

            const headers = Object.keys(data[0]);
            const csvContent = [
                headers.join(','),
                ...data.map(row => headers.map(header => {
                    const value = row[header];
                    if (typeof value === 'object' && value !== null) {
                        return JSON.stringify(value).replace(/"/g, '""');
                    }
                    return typeof value === 'string' && value.includes(',') ? `"${value}"` : value;
                }).join(','))
            ].join('\n');

            const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
            const link = document.createElement('a');
            link.href = URL.createObjectURL(blob);
            link.setAttribute('download', filename);
            link.style.visibility = 'hidden';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);

            showToastMessage(`Report "${title}" downloaded successfully!`, 'success');
        } else {
            showToastMessage('No data available for this report', 'warning');
        }
    }

    // Interactive Preview Layer Handler Engine
    function handlePreview(reportId) {
        selectedReportId = reportId;
        let previewData = fetchStorageData(reportId);
        let allReports = Object.values(reportsData).flat();
        let targetReport = allReports.find(r => r.id === reportId);
        let previewTitle = targetReport ? targetReport.title : 'Report Preview';

        let isObject = false;
        if (previewData && !Array.isArray(previewData) && typeof previewData === 'object') {
            previewData = Object.entries(previewData).map(([k, v]) => ({ ComponentKey: k, DataInfo: v }));
            isObject = true;
        }

        let modalHTML = `
            <div class="modal-overlay">
                <div class="modal-content modal-preview">
                    <div class="modal-header">
                        <h2>${previewTitle}</h2>
                        <button class="modal-close">✕</button>
                    </div>
                    <div class="modal-body modal-preview-body">
                        ${previewData.length > 0 ? `
                            <div class="preview-table-wrapper">
                                <table class="preview-table">
                                    <thead>
                                        <tr>
                                            ${Object.keys(previewData[0]).slice(0, 6).map(key => `
                                                <th>${key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}</th>
                                            `).join('')}
                                        </tr>
                                    </thead>
                                    <tbody>
                                        ${previewData.slice(0, 10).map(item => `
                                            <tr>
                                                ${Object.values(item).slice(0, 6).map(value => `
                                                    <td>${typeof value === 'object' ? JSON.stringify(value) : String(value || '-').substring(0, 30)}</td>
                                                `).join('')}
                                            </tr>
                                        `).join('')}
                                    </tbody>
                                </table>
                                ${previewData.length > 10 ? `
                                    <div class="preview-more">Showing 10 of ${previewData.length} records</div>
                                ` : ''}
                            </div>
                        ` : `
                            <div class="preview-empty">
                                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                                    <polyline points="14 2 14 8 20 8"></polyline>
                                </svg>
                                <p>No data available for this report</p>
                                <small>Add records to generate a preview</small>
                            </div>
                        `}
                    </div>
                    <div class="modal-footer">
                        <button class="btn-modal btn-cancel">Close</button>
                        <button class="btn-modal btn-download-modal">Download Report</button>
                    </div>
                </div>
            </div>
        `;

        modalContainer.innerHTML = modalHTML;

        // Modal Action Bindings
        const overlay = modalContainer.querySelector('.modal-overlay');
        const closeBtn = modalContainer.querySelector('.modal-close');
        const cancelBtn = modalContainer.querySelector('.btn-modal.btn-cancel');
        const modalDownloadBtn = modalContainer.querySelector('.btn-download-modal');

        const closeModal = () => { modalContainer.innerHTML = ''; selectedReportId = null; };

        overlay.addEventListener('click', closeModal);
        modalContainer.querySelector('.modal-content').addEventListener('click', (e) => e.stopPropagation());
        closeBtn.addEventListener('click', closeModal);
        cancelBtn.addEventListener('click', closeModal);
        
        if (modalDownloadBtn) {
            modalDownloadBtn.addEventListener('click', () => {
                handleDownload(selectedReportId);
                closeModal();
            });
        }
    }

    // Independent Toast Management Core Element
    function showToastMessage(message, type = 'info') {
        const toast = document.createElement('div');
        const colors = { success: '#7EC8A3', error: '#E57373', warning: '#FFB74D', info: '#7DB4D9' };

        toast.style.cssText = `
            position: fixed; top: 20px; right: 20px;
            background: ${colors[type] || colors.info}; color: white;
            padding: 1rem 1.5rem; border-radius: 10px;
            box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15); z-index: 10000;
            font-weight: 600; font-family: 'Poppins', sans-serif;
            transition: all 0.3s ease-in-out; pointer-events: none;
        `;
        toast.textContent = message;
        document.body.appendChild(toast);

        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateY(-20px)';
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }

    // Input Controller Binding Attachments
    reportSearchInput.addEventListener('input', function (e) {
        searchQuery = e.target.value;
        renderFilteredReports();
    });

    dateRangeSelect.addEventListener('change', function (e) {
        dateRange = e.target.value;
    });

    clearSearchBtn.addEventListener('click', function () {
        searchQuery = '';
        reportSearchInput.value = '';
        renderFilteredReports();
    });

    // Run Initial Processing Elements
    renderStats();
    renderTabs();
    renderFilteredReports();
});