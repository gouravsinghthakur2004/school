<header class="dashboard-header">
    <button id="sidebarToggle" class="sidebar-toggle" aria-label="Toggle sidebar" title="Toggle Sidebar">
        ◀
    </button>
    
    <div class="dashboard-header-left">
        <h1><?= esc($title ?? 'Dashboard') ?></h1>
    </div>
    
    <div class="dashboard-header-right">
        <div class="academic-year-selector">
            <button id="academicYearBtn" class="academic-year-btn" title="Select Academic Year">
                <span class="academic-icon">📅</span>
                <span id="currentAcademicYearText" class="academic-year-text">2024-25</span>
                <span class="academic-badge">Current</span>
                <span class="dropdown-arrow">▼</span>
            </button>
            
            <div id="academicYearDropdown" class="academic-year-dropdown">
                <div class="academic-year-header">
                    <span>📅 Select Academic Year</span>
                    <button class="close-dropdown" id="closeAcademicDropdown">✕</button>
                </div>
                <?php foreach ($academicYears as $year): ?>
                    <div class="academic-year-option" data-year="<?= esc($year['year']) ?>" data-date="<?= esc($year['date']) ?>" data-label="<?= esc($year['label']) ?>">
                        <span class="academic-year-option-icon"><?= $year['current'] ? '⭐' : '📊' ?></span>
                        <div class="academic-year-option-text">
                            <div class="academic-year-option-label"><?= esc($year['label']) ?></div>
                            <div class="academic-year-option-date"><?= esc($year['date']) ?></div>
                        </div>
                        <span class="academic-year-option-check">Select</span>
                    </div>
                <?php endforeach; ?>
                <div class="academic-year-footer">
                    <span>💡 Changing academic year will refresh all data</span>
                </div>
            </div>
        </div>

        <button id="themeToggleBtn" class="theme-toggle" title="Toggle theme">
            🌙
        </button>

        <div class="notification-wrapper">
            <button id="notificationBell" class="notification-bell" title="Notifications">
                🔔
                <span id="notificationCountBadge" class="notification-badge" style="display: none;">0</span>
            </button>

            <div id="notificationDropdown" class="notification-dropdown">
                <div class="notification-header">
                    <h4>Notifications</h4>
                    <button id="markAllReadBtn" class="mark-all-read">Mark all read</button>
                </div>
                <div id="notificationListContainer" class="notification-list"></div>
                <div class="notification-footer">
                    <a href="#" id="clearAllNotificationsBtn">Clear all</a>
                </div>
            </div>
        </div>

        <div class="header-user">
            <div class="header-user-avatar" id="headerUserAvatar"><?= esc($user_initials) ?></div>
            <span class="header-user-name" id="headerUserName"><?= esc($user_display_name) ?></span>
        </div>

        <button id="headerLogoutBtn" class="logout-btn" title="Logout">
            <span class="logout-btn-icon">🚪</span>
            <span>Logout</span>
        </button>
    </div>
</header>
