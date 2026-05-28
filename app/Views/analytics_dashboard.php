<!-- Unified Theme System -->
<link rel="stylesheet" href="<?= base_url('assets/css/theme.css') ?>">
<!-- Page-specific styles -->
<link rel="stylesheet" href="<?= base_url('assets/css/analytics.css') ?>">

<div class="dashboard-content" style="padding: 0;">
    <div class="analytics-header">
        <h1 class="analytics-title">📊 School Analytics Dashboard</h1>
        <p class="analytics-description">Visual overview of school data and insights</p>
    </div>

    <div class="graph-tabs">
        <?php foreach ($graphTabs as $tab): ?>
            <button 
                data-tab-id="<?= $tab['id'] ?>" 
                class="graph-tab <?= $tab['id'] === 'overview' ? 'active' : '' ?>"
            >
                <span class="graph-tab-icon"><?= $tab['icon'] ?></span>
                <?= $tab['label'] ?>
            </button>
        <?php endforeach; ?>
    </div>

    <div class="stats-overview">
        <?php foreach ($statsOverview as $stat): ?>
            <div class="stat-overview-card">
                <div class="stat-overview-icon"><?= $stat['icon'] ?></div>
                <div class="stat-overview-value"><?= $stat['value'] ?></div>
                <div class="stat-overview-label"><?= $stat['label'] ?></div>
            </div>
        <?php endforeach; ?>
    </div>

    <div class="graph-section">
        <div class="graph-card">
            <div class="graph-card-header">
                <div>
                    <div class="graph-card-title">
                        <span class="graph-card-icon">👥</span>
                        Student Distribution
                    </div>
                    <div class="graph-card-subtitle">By Class Section</div>
                </div>
                <div class="graph-card-actions">
                    <button class="graph-action-btn">This Year</button>
                </div>
            </div>
            <div class="pie-chart-container">
                <div class="pie-chart pie-chart-students"></div>
                <div class="chart-legend">
                    <?php foreach ($studentDistributionData as $item): ?>
                        <div class="legend-item">
                            <div class="legend-color" style="background: <?= $item['color'] ?>;"></div>
                            <span class="legend-label"><?= $item['label'] ?></span>
                            <span class="legend-value"><?= $item['value'] ?></span>
                        </div>
                    <?php endforeach; ?>
                </div>
            </div>
        </div>

        <div class="graph-card">
            <div class="graph-card-header">
                <div>
                    <div class="graph-card-title">
                        <span class="graph-card-icon">💰</span>
                        Fee Collection Status
                    </div>
                    <div class="graph-card-subtitle">Academic Year 2025-26</div>
                </div>
                <div class="graph-card-actions">
                    <button class="graph-action-btn">Details</button>
                </div>
            </div>
            <div class="pie-chart-container">
                <div class="doughnut-chart pie-chart-fees">
                    <div class="doughnut-center">
                        <div class="doughnut-center-value">₹4.2L</div>
                        <div class="doughnut-center-label">Collected</div>
                    </div>
                </div>
                <div class="chart-legend">
                    <?php foreach ($feeStatusData as $item): ?>
                        <div class="legend-item">
                            <div class="legend-color" style="background: <?= $item['color'] ?>;"></div>
                            <span class="legend-label"><?= $item['label'] ?></span>
                            <span class="legend-value"><?= $item['value'] ?></span>
                        </div>
                    <?php endforeach; ?>
                </div>
            </div>
        </div>
    </div>

    <div class="graph-section">
        <div class="graph-card">
            <div class="graph-card-header">
                <div>
                    <div class="graph-card-title">
                        <span class="graph-card-icon">🚻</span>
                        Gender Distribution
                    </div>
                    <div class="graph-card-subtitle">Student Demographics</div>
                </div>
                <div class="graph-card-actions">
                    <button class="graph-action-btn">Filter</button>
                </div>
            </div>
            <div class="pie-chart-container">
                <div class="doughnut-chart pie-chart-gender">
                    <div class="doughnut-center">
                        <div class="doughnut-center-value">1,247</div>
                        <div class="doughnut-center-label">Total</div>
                    </div>
                </div>
                <div class="chart-legend">
                    <?php foreach ($genderData as $item): ?>
                        <div class="legend-item">
                            <div class="legend-color" style="background: <?= $item['color'] ?>;"></div>
                            <span class="legend-label"><?= $item['label'] ?></span>
                            <span class="legend-value"><?= $item['value'] ?></span>
                        </div>
                    <?php endforeach; ?>
                </div>
            </div>
        </div>

        <div class="graph-card">
            <div class="graph-card-header">
                <div>
                    <div class="graph-card-title">
                        <span class="graph-card-icon">🚌</span>
                        Transport Usage
                    </div>
                    <div class="graph-card-subtitle">Student Commute Patterns</div>
                </div>
                <div class="graph-card-actions">
                    <button class="graph-action-btn">Routes</button>
                </div>
            </div>
            <div class="pie-chart-container">
                <div class="pie-chart pie-chart-transport"></div>
                <div class="chart-legend">
                    <?php foreach ($transportData as $item): ?>
                        <div class="legend-item">
                            <div class="legend-color" style="background: <?= $item['color'] ?>;"></div>
                            <span class="legend-label"><?= $item['label'] ?></span>
                            <span class="legend-value"><?= $item['value'] ?></span>
                        </div>
                    <?php endforeach; ?>
                </div>
            </div>
        </div>
    </div>

    <div class="graph-section full-width-graph">
        <div class="graph-card">
            <div class="graph-card-header">
                <div>
                    <div class="graph-card-title">
                        <span class="graph-card-icon">👥</span>
                        Class-wise Student Strength
                    </div>
                    <div class="graph-card-subtitle">Current Academic Year</div>
                </div>
                <div class="graph-card-actions">
                    <button class="graph-action-btn">Export</button>
                    <button class="graph-action-btn">Filter</button>
                </div>
            </div>
            <div class="bar-chart-container">
                <?php foreach ($classStrengthData as $item): ?>
                    <div class="bar-chart-row">
                        <div class="bar-chart-label"><?= $item['label'] ?></div>
                        <div class="bar-chart-track">
                            <div class="<?= $getColorClass($item['color']) ?>" style="--bar-width: <?= $item['value'] ?>;">
                                <?= $item['value'] ?>
                            </div>
                        </div>
                    </div>
                <?php endforeach; ?>
            </div>
        </div>
    </div>

    <div class="graph-section">
        <div class="graph-card">
            <div class="graph-card-header">
                <div>
                    <div class="graph-card-title">
                        <span class="graph-card-icon">💰</span>
                        Monthly Fee Collection
                    </div>
                    <div class="graph-card-subtitle">Last 6 Months</div>
                </div>
                <div class="graph-card-actions">
                    <button class="graph-action-btn">Year</button>
                </div>
            </div>
            <div class="vertical-bar-chart">
                <?php foreach ($monthlyFeeData as $item): ?>
                    <div class="vertical-bar">
                        <div class="vertical-bar-track">
                            <div class="vertical-bar-fill" style="--bar-height: <?= $item['height'] ?>; background: linear-gradient(180deg, <?= $item['color'] ?>, <?= $item['color'] ?>DD);"></div>
                        </div>
                        <div class="vertical-bar-value"><?= $item['value'] ?></div>
                        <div class="vertical-bar-label"><?= $item['label'] ?></div>
                    </div>
                <?php endforeach; ?>
            </div>
        </div>

        <div class="graph-card">
            <div class="graph-card-header">
                <div>
                    <div class="graph-card-title">
                        <span class="graph-card-icon">📚</span>
                        Subject-wise Performance
                    </div>
                    <div class="graph-card-subtitle">Average Scores by Subject</div>
                </div>
                <div class="graph-card-actions">
                    <button class="graph-action-btn">Class</button>
                </div>
            </div>
            <div class="vertical-bar-chart">
                <?php foreach ($subjectPerformanceData as $item): ?>
                    <div class="vertical-bar">
                        <div class="vertical-bar-track">
                            <div class="vertical-bar-fill" style="--bar-height: <?= $item['height'] ?>; background: linear-gradient(180deg, <?= $item['color'] ?>, <?= $item['color'] ?>DD);"></div>
                        </div>
                        <div class="vertical-bar-value"><?= $item['value'] ?></div>
                        <div class="vertical-bar-label"><?= $item['label'] ?></div>
                    </div>
                <?php endforeach; ?>
            </div>
        </div>
    </div>

    <div class="graph-section full-width-graph">
        <div class="graph-card">
            <div class="graph-card-header">
                <div>
                    <div class="graph-card-title">
                        <span class="graph-card-icon">📈</span>
                        Attendance Trends
                    </div>
                    <div class="graph-card-subtitle">Weekly Attendance Over Time</div>
                </div>
                <div class="graph-card-actions">
                    <button class="graph-action-btn">Month</button>
                    <button class="graph-action-btn">Year</button>
                </div>
            </div>
            <div class="line-chart-container">
                <svg class="line-chart-svg" viewBox="0 0 800 200">
                    <line class="line-chart-grid" x1="50" y1="20" x2="50" y2="180"/>
                    <line class="line-chart-grid" x1="190" y1="20" x2="190" y2="180"/>
                    <line class="line-chart-grid" x1="330" y1="20" x2="330" y2="180"/>
                    <line class="line-chart-grid" x1="470" y1="20" x2="470" y2="180"/>
                    <line class="line-chart-grid" x1="610" y1="20" x2="610" y2="180"/>
                    <line class="line-chart-grid" x1="750" y1="20" x2="750" y2="180"/>

                    <text class="line-chart-label" x="10" y="30">100%</text>
                    <text class="line-chart-label" x="20" y="80">80%</text>
                    <text class="line-chart-label" x="20" y="130">60%</text>
                    <text class="line-chart-label" x="20" y="180">40%</text>

                    <text class="line-chart-label" x="50" y="195">Week 1</text>
                    <text class="line-chart-label" x="190" y="195">Week 2</text>
                    <text class="line-chart-label" x="330" y="195">Week 3</text>
                    <text class="line-chart-label" x="470" y="195">Week 4</text>
                    <text class="line-chart-label" x="610" y="195">Week 5</text>
                    <text class="line-chart-label" x="750" y="195">Week 6</text>

                    <path class="line-chart-area" fill="#7EC8A3" d="M50,60 L190,50 L330,55 L470,45 L610,40 L750,48 L750,180 L50,180 Z"/>
                    <path class="line-chart-line" stroke="#7EC8A3" d="M50,60 L190,50 L330,55 L470,45 L610,40 L750,48"/>

                    <?php foreach ($attendanceTrendsData as $index => $item): 
                        $x = 50 + $index * 140; ?>
                        <circle class="line-chart-point" stroke="#7EC8A3" cx="<?= $x ?>" cy="<?= $item['y'] ?>"/>
                        <text class="line-chart-value" x="<?= $x ?>" y="<?= $item['y'] - 10 ?>"><?= $item['value'] ?></text>
                    <?php endforeach; ?>
                </svg>
            </div>
        </div>
    </div>

    <div class="graph-section">
        <div class="graph-card">
            <div class="graph-card-header">
                <div>
                    <div class="graph-card-title">
                        <span class="graph-card-icon">🎓</span>
                        Admission Trends
                    </div>
                    <div class="graph-card-subtitle">New Enrollments (Last 6 Months)</div>
                </div>
                <div class="graph-card-actions">
                    <button class="graph-action-btn">Year</button>
                </div>
            </div>
            <div class="line-chart-container">
                <svg class="line-chart-svg" viewBox="0 0 380 200">
                    <line class="line-chart-grid" x1="30" y1="20" x2="30" y2="180"/>
                    <line class="line-chart-grid" x1="100" y1="20" x2="100" y2="180"/>
                    <line class="line-chart-grid" x1="170" y1="20" x2="170" y2="180"/>
                    <line class="line-chart-grid" x1="240" y1="20" x2="240" y2="180"/>
                    <line class="line-chart-grid" x1="310" y1="20" x2="310" y2="180"/>

                    <text class="line-chart-label" x="5" y="30">120</text>
                    <text class="line-chart-label" x="5" y="80">80</text>
                    <text class="line-chart-label" x="5" y="130">40</text>
                    <text class="line-chart-label" x="10" y="180">0</text>

                    <text class="line-chart-label" x="20" y="195">Nov</text>
                    <text class="line-chart-label" x="90" y="195">Dec</text>
                    <text class="line-chart-label" x="160" y="195">Jan</text>
                    <text class="line-chart-label" x="230" y="195">Feb</text>
                    <text class="line-chart-label" x="300" y="195">Mar</text>

                    <path class="line-chart-area" fill="#C9B8E8" d="M30,100 L100,80 L170,110 L240,60 L310,50 L310,180 L30,180 Z"/>
                    <path class="line-chart-line" stroke="#C9B8E8" d="M30,100 L100,80 L170,110 L240,60 L310,50"/>

                    <?php foreach ($admissionTrendsData as $index => $item): 
                        $x = 30 + $index * 70; ?>
                        <circle class="line-chart-point" stroke="#C9B8E8" cx="<?= $x ?>" cy="<?= $item['y'] ?>"/>
                        <text class="line-chart-value" x="<?= $x ?>" y="<?= $item['y'] - 10 ?>"><?= $item['value'] ?></text>
                    <?php endforeach; ?>
                </svg>
            </div>
        </div>

        <div class="graph-card">
            <div class="graph-card-header">
                <div>
                    <div class="graph-card-title">
                        <span class="graph-card-icon">📊</span>
                        Performance Trends
                    </div>
                    <div class="graph-card-subtitle">Average Scores Over Time</div>
                </div>
                <div class="graph-card-actions">
                    <button class="graph-action-btn">Subject</button>
                </div>
            </div>
            <div class="line-chart-container">
                <svg class="line-chart-svg" viewBox="0 0 380 200">
                    <line class="line-chart-grid" x1="30" y1="20" x2="30" y2="180"/>
                    <line class="line-chart-grid" x1="100" y1="20" x2="100" y2="180"/>
                    <line class="line-chart-grid" x1="170" y1="20" x2="170" y2="180"/>
                    <line class="line-chart-grid" x1="240" y1="20" x2="240" y2="180"/>
                    <line class="line-chart-grid" x1="310" y1="20" x2="310" y2="180"/>

                    <text class="line-chart-label" x="5" y="30">100%</text>
                    <text class="line-chart-label" x="5" y="80">75%</text>
                    <text class="line-chart-label" x="5" y="130">50%</text>
                    <text class="line-chart-label" x="10" y="180">25%</text>

                    <text class="line-chart-label" x="20" y="195">Jan</text>
                    <text class="line-chart-label" x="90" y="195">Feb</text>
                    <text class="line-chart-label" x="160" y="195">Mar</text>
                    <text class="line-chart-label" x="230" y="195">Apr</text>
                    <text class="line-chart-label" x="300" y="195">May</text>

                    <path class="line-chart-area" fill="#7DB4D9" d="M30,70 L100,60 L170,50 L240,55 L310,45 L310,180 L30,180 Z"/>
                    <path class="line-chart-line" stroke="#7DB4D9" d="M30,70 L100,60 L170,50 L240,55 L310,45"/>

                    <?php foreach ($performanceTrendsData as $index => $item): 
                        $x = 30 + $index * 70; ?>
                        <circle class="line-chart-point" stroke="#7DB4D9" cx="<?= $x ?>" cy="<?= $item['y'] ?>"/>
                        <text class="line-chart-value" x="<?= $x ?>" y="<?= $item['y'] - 10 ?>"><?= $item['value'] ?></text>
                    <?php endforeach; ?>
                </svg>
            </div>
        </div>
    </div>

    <div class="graph-section full-width-graph">
        <div class="graph-card" style="background: linear-gradient(135deg, var(--color-primary-pale) 0%, var(--color-accent-light) 100%);">
            <div class="graph-card-header">
                <div>
                    <div class="graph-card-title">
                        <span class="graph-card-icon">💰</span>
                        Revenue Summary
                    </div>
                    <div class="graph-card-subtitle">Academic Year 2025-26</div>
                </div>
            </div>
            <div class="revenue-grid">
                <div class="revenue-item">
                    <div class="revenue-val primary">₹8.5L</div>
                    <div class="revenue-lbl">Total Revenue</div>
                </div>
                <div class="revenue-item">
                    <div class="revenue-val accent">₹4.2L</div>
                    <div class="revenue-lbl">Fees Collected</div>
                </div>
                <div class="revenue-item">
                    <div class="revenue-val red">₹1.6L</div>
                    <div class="revenue-lbl">Pending</div>
                </div>
                <div class="revenue-item">
                    <div class="revenue-val secondary">₹2.7L</div>
                    <div class="revenue-lbl">Other Income</div>
                </div>
            </div>
        </div>
    </div>
</div>

<script src="<?= base_url('assets/js/analytics.js') ?>"></script>