<div class="dashboard-wrapper">
    <div class="dashboard-content">
    
        <div class="welcome-card">
            <h2><span id="txtGreeting">Good morning</span>, <?= esc($currentUser['fullName'] ?? 'Admin') ?>! 🌸</h2>
            <p id="lblSummary">Loading dashboard statistics...</p>
        </div>

        <div id="loaderBanner" class="alert-banner">
            <span>⏳</span> Loading dashboard data components...
        </div>

        <div class="stats-grid">
            <div class="stat-card">
                <div class="stat-card-header"><div class="stat-card-icon">👥</div></div>
                <div class="stat-card-value" id="statStudents">0</div>
                <div class="stat-card-label">Students</div>
            </div>

            <div class="stat-card">
                <div class="stat-card-header"><div class="stat-card-icon">👨‍🏫</div></div>
                <div class="stat-card-value" id="statTeachers">0</div>
                <div class="stat-card-label">Teachers</div>
            </div>

            <div class="stat-card">
                <div class="stat-card-header"><div class="stat-card-icon">📚</div></div>
                <div class="stat-card-value" id="statCourses">0</div>
                <div class="stat-card-label">Courses</div>
            </div>

            <div class="stat-card">
                <div class="stat-card-header"><div class="stat-card-icon">✅</div></div>
                <div class="stat-card-value" id="statAttendance">0%</div>
                <div class="stat-card-label">Attendance</div>
            </div>

            <div class="stat-card">
                <div class="stat-card-header"><div class="stat-card-icon">💰</div></div>
                <div class="stat-card-value" id="statFeesCollected">₹0.0L</div>
                <div class="stat-card-label">Fees Collected</div>
            </div>

            <div class="stat-card">
                <div class="stat-card-header"><div class="stat-card-icon">📅</div></div>
                <div class="stat-card-value" id="statEvents">0</div>
                <div class="stat-card-label">Events</div>
            </div>
        </div>

        <div class="charts-row-container">
            <div class="chart-card">
                <div class="quick-actions-header">
                    <h3>Weekly Attendance</h3>
                    <div class="live-indicator"><span class="live-dot"></span>Live</div>
                </div>
                <div class="canvas-container">
                    <canvas id="attendanceChart"></canvas>
                </div>
            </div>

            <div class="chart-card">
                <div class="quick-actions-header">
                    <h3>Class Performance</h3>
                    <div class="live-indicator"><span class="live-dot"></span>Live</div>
                </div>
                <div class="canvas-container">
                    <canvas id="performanceChart"></canvas>
                </div>
            </div>
        </div>

        <div class="chart-card mb-2">
            <div class="quick-actions-header">
                <h3>Fee Collection Status</h3>
                <div class="live-indicator"><span class="live-dot"></span>Real-time</div>
            </div>
            <div class="fee-split-layout">
                <div class="canvas-container doughnut-view">
                    <canvas id="feeChart"></canvas>
                </div>
                <div class="fee-cards-column">
                    <div class="fee-badge-item badge-collected">
                        <div class="fee-badge-icon icon-collected">💰</div>
                        <div>
                            <div class="fee-badge-lbl">Collected</div>
                            <div class="fee-badge-val" id="lblFeeCollected">₹0K</div>
                        </div>
                        <div class="fee-badge-pct color-collected" id="pctFeeCollected">0%</div>
                    </div>
                    <div class="fee-badge-item badge-pending">
                        <div class="fee-badge-icon icon-pending">⏳</div>
                        <div>
                            <div class="fee-badge-lbl">Pending</div>
                            <div class="fee-badge-val" id="lblFeePending">₹0K</div>
                        </div>
                        <div class="fee-badge-pct color-pending" id="pctFeePending">0%</div>
                    </div>
                    <div class="fee-badge-item badge-overdue">
                        <div class="fee-badge-icon icon-overdue">⚠️</div>
                        <div>
                            <div class="fee-badge-lbl">Overdue</div>
                            <div class="fee-badge-val" id="lblFeeOverdue">₹0K</div>
                        </div>
                        <div class="fee-badge-pct color-overdue" id="pctFeeOverdue">0%</div>
                    </div>
                </div>
            </div>
        </div>

        <div class="quick-actions-box">
            <div class="quick-actions-header">
                <h3>Quick Actions</h3>
                <a href="#" class="action-link-btn">View All →</a>
            </div>
            <div class="quick-actions-grid">
                <a href="<?= base_url('student-registration'); ?>" class="quick-action-item">
                    <div class="quick-action-icon">➕</div>
                    <div class="quick-action-label">Add Student</div>
                </a>
                <a href="<?= base_url('attendance'); ?>" class="quick-action-item">
                    <div class="quick-action-icon">📝</div>
                    <div class="quick-action-label">Attendance</div>
                </a>
                <a href="<?= base_url('messages'); ?>" class="quick-action-item">
                    <div class="quick-action-icon">📧</div>
                    <div class="quick-action-label">Send Notice</div>
                </a>
                <a href="<?= base_url('reports'); ?>" class="quick-action-item">
                    <div class="quick-action-icon">📊</div>
                    <div class="quick-action-label">Reports</div>
                </a>
                <a href="<?= base_url('fees'); ?>" class="quick-action-item">
                    <div class="quick-action-icon">💰</div>
                    <div class="quick-action-label">Fees</div>
                </a>
                <a href="<?= base_url('calendar'); ?>" class="quick-action-item">
                    <div class="quick-action-icon">📅</div>
                    <div class="quick-action-label">Calendar</div>
                </a>
            </div>
        </div>

        <div class="quick-actions alert-banner-cta">
            <div class="cta-flex-wrapper">
                <div>
                    <h3>📊 View Detailed Analytics</h3>
                    <p>Explore comprehensive data visualization with multiple chart types and insights.</p>
                </div>
                <a href="<?= base_url('analytics'); ?>" class="btn-primary-cta">Go to Analytics →</a>
            </div>
        </div>

        <div class="dual-column-layout">
            <div class="quick-actions">
                <div class="quick-actions-header">
                    <h3>Recent Activity</h3>
                    <a href="#" class="action-link-btn">View All →</a>
                </div>
                <div id="recentActivityContainer" class="stack-list-layout"></div>
            </div>

            <div class="right-stack-split">
                <div class="quick-actions">
                    <div class="quick-actions-header">
                        <h3>Upcoming Events</h3>
                        <a href="<?= base_url('calendar'); ?>" class="action-link-btn">View Calendar →</a>
                    </div>
                    <div id="upcomingEventsContainer" class="stack-list-layout"></div>
                </div>
            </div>
        </div>

    </div>
</div>

<script src="https://cdn.jsdelivr.net/npm/chart.js@4.4.0/dist/chart.umd.min.js"></script>
<script src="<?= base_url('assets/js/dashboard.js') ?>"></script>

