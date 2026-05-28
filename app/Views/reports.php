<!-- Unified Theme System -->
<link rel="stylesheet" href="<?= base_url('assets/css/theme.css') ?>">
<!-- Page-specific styles -->
<link rel="stylesheet" href="<?= base_url('assets/css/reports.css') ?>">

<div class="reports-page">
    <div class="reports-header">
        <div class="header-content">
            <h1 class="header-title">📊 Reports & Analytics</h1>
            <p class="header-subtitle">Generate, view, and download comprehensive reports</p>
        </div>
        <div class="header-actions">
            <button class="btn-schedule">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                    <line x1="16" y1="2" x2="16" y2="6"></line>
                    <line x1="8" y1="2" x2="8" y2="6"></line>
                    <line x1="3" y1="10" x2="21" y2="10"></line>
                </svg>
                Schedule Reports
            </button>
        </div>
    </div>

    <div class="stats-overview" id="statsOverviewContainer"></div>

    <div class="reports-tabs" id="tabsContainer"></div>

    <div class="reports-filters">
        <div class="filter-search">
            <svg class="search-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="11" cy="11" r="8"></circle>
                <path d="m21 21-4.35-4.35"></path>
            </svg>
            <input type="text" id="reportSearchInput" placeholder="Search reports...">
        </div>

        <div class="filter-group">
            <select id="dateRangeSelect" class="filter-select">
                <option value="today">Today</option>
                <option value="this-week">This Week</option>
                <option value="this-month" selected>This Month</option>
                <option value="last-month">Last Month</option>
                <option value="this-term">This Term</option>
                <option value="this-year">This Year</option>
            </select>
        </div>
    </div>

    <div class="reports-count">
        <span class="count-number" id="activeCountDisplay">0</span>
        <span class="count-label" id="countLabelText">reports found</span>
        <button class="clear-search" id="clearSearchBtn" style="display: none;">Clear search</button>
    </div>

    <div class="reports-grid" id="reportsGridContainer"></div>

    <div class="tips-section">
        <h3 class="tips-title">💡 Quick Tips</h3>
        <div class="tips-grid">
            <div class="tip-card">
                <div class="tip-icon">🚀</div>
                <div class="tip-content">
                    <h4>Fast Generation</h4>
                    <p>Reports generate in under 3 seconds with real-time data</p>
                </div>
            </div>
            <div class="tip-card">
                <div class="tip-icon">📑</div>
                <div class="tip-content">
                    <h4>Multiple Formats</h4>
                    <p>Export as PDF, Excel, or CSV for your convenience</p>
                </div>
            </div>
            <div class="tip-card">
                <div class="tip-icon">📧</div>
                <div class="tip-content">
                    <h4>Email Reports</h4>
                    <p>Schedule automatic reports to be sent via email</p>
                </div>
            </div>
            <div class="tip-card">
                <div class="tip-icon">📊</div>
                <div class="tip-content">
                    <h4>Custom Filters</h4>
                    <p>Apply filters to generate reports for specific data</p>
                </div>
            </div>
        </div>
    </div>
</div>

<div id="modalContainer"></div>

<script src="<?= base_url('js/reports.js') ?>"></script>