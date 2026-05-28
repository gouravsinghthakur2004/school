document.addEventListener('DOMContentLoaded', function () {
    // === INITIAL ARCHITECTURE REPLICATING STATES ===
    let state = {
        sidebarCollapsed: localStorage.getItem('sidebarCollapsed') === 'true',
        theme: localStorage.getItem('theme') || 'light',
        academicYear: localStorage.getItem('academicYear') || '2024-25',
        currentUser: null,
        notifications: [
            { id: '1', icon: '🌱', title: 'New enrollment', message: 'Emma Johnson joined Class 10-A', timestamp: Date.now(), read: false },
            { id: '2', icon: '💰', title: 'Fee received', message: '₹25,000 from Rajesh Kumar', timestamp: Date.now() - 900000, read: false },
            { id: '3', icon: '📝', title: 'Assignment submitted', message: 'Physics project from Class 12-B', timestamp: Date.now() - 1800000, read: true }
        ]
    };

    // === DOM SELECTORS ===
    const body = document.body;
    const dashboardContainer = document.querySelector('.dashboard') || document.querySelector('.dashboard-wrapper');
    const sidebarToggle = document.getElementById('sidebarToggle');
    const themeToggleBtn = document.getElementById('themeToggleBtn');
    const academicYearBtn = document.getElementById('academicYearBtn');
    const academicYearDropdown = document.getElementById('academicYearDropdown');
    const currentAcademicYearText = document.getElementById('currentAcademicYearText');
    const closeAcademicDropdown = document.getElementById('closeAcademicDropdown');
    const notificationBell = document.getElementById('notificationBell');
    const notificationDropdown = document.getElementById('notificationDropdown');
    const notificationListContainer = document.getElementById('notificationListContainer');
    const notificationCountBadge = document.getElementById('notificationCountBadge');
    const markAllReadBtn = document.getElementById('markAllReadBtn');
    const clearAllNotificationsBtn = document.getElementById('clearAllNotificationsBtn');
    const globalToast = document.getElementById('globalToast');
    const sidebarLogoutBtn = document.getElementById('sidebarLogoutBtn');
    const headerLogoutBtn = document.getElementById('headerLogoutBtn');

    // === INITIATE LIFECYCLE COMPONENT ===
    init();

    function init() {
        // Hydrate LocalStorage user identity state
        const savedUser = localStorage.getItem('currentUser');
        if (savedUser) {
            try {
                state.currentUser = JSON.parse(savedUser);
                updateUserDOM();
            } catch (e) {
                console.error('Failed to parse identity structure.');
            }
        }

        // Hydrate notifications array structure
        const savedNotifications = localStorage.getItem('notifications');
        if (savedNotifications) {
            try { state.notifications = JSON.parse(savedNotifications); } 
            catch (e) { console.error('Failed processing storage array fallback.'); }
        }

        // Setup persistent UI values
        if (state.sidebarCollapsed) {
            dashboardContainer?.classList.add('sidebar-collapsed');
            if(sidebarToggle) sidebarToggle.innerText = '▶';
        }
        if (state.theme === 'dark') {
            body.classList.add('dark-theme');
            if(themeToggleBtn) themeToggleBtn.innerText = '☀️';
        }
        if(currentAcademicYearText) currentAcademicYearText.innerText = state.academicYear;

        renderNotifications();
        setupEventListeners();
        startLiveNotificationUpdates();
        
        // Bootstrapping interactive charts safely checking canvas existence
        if (typeof Chart !== 'undefined') {
            createDashboardCharts();
        }
    }

    // === INTERACTIVE LAYOUT EVENT HANDLERS ===
    function setupEventListeners() {
        // Sidebar collapse trigger
        sidebarToggle?.addEventListener('click', function () {
            state.sidebarCollapsed = !state.sidebarCollapsed;
            localStorage.setItem('sidebarCollapsed', state.sidebarCollapsed);
            dashboardContainer?.classList.toggle('sidebar-collapsed');
            sidebarToggle.innerText = state.sidebarCollapsed ? '▶' : '◀';
            showToast(state.sidebarCollapsed ? 'Sidebar collapsed' : 'Sidebar expanded', 'info');
        });

        // Theme modifier trigger
        themeToggleBtn?.addEventListener('click', function () {
            state.theme = state.theme === 'light' ? 'dark' : 'light';
            localStorage.setItem('theme', state.theme);
            body.classList.toggle('dark-theme');
            themeToggleBtn.innerText = state.theme === 'light' ? '🌙' : '☀️';
            showToast(`Switched to ${state.theme} mode`, 'success');
        });

        // Dropdown toggles
        academicYearBtn?.addEventListener('click', function (e) {
            e.stopPropagation();
            academicYearDropdown?.classList.toggle('show');
        });

        closeAcademicDropdown?.addEventListener('click', function (e) {
            e.stopPropagation();
            academicYearDropdown?.classList.remove('show');
        });

        notificationBell?.addEventListener('click', function (e) {
            e.stopPropagation();
            notificationDropdown?.classList.toggle('show');
        });

        // Selection elements loop binding inside view containers
        document.querySelectorAll('.academic-year-option').forEach(option => {
            option.addEventListener('click', function () {
                const selectedYear = this.getAttribute('data-year');
                state.academicYear = selectedYear;
                localStorage.setItem('academicYear', selectedYear);
                if(currentAcademicYearText) currentAcademicYearText.innerText = selectedYear;
                academicYearDropdown?.classList.remove('show');
                showToast(`Switched to ${selectedYear} academic year`, 'success');
                
                // Active options UI check sync
                document.querySelectorAll('.academic-year-option').forEach(opt => opt.classList.remove('active'));
                this.classList.add('active');
            });
        });

        // Global layout dismissal handlers
        document.addEventListener('click', function (e) {
            if (!e.target.closest('.academic-year-selector')) {
                academicYearDropdown?.classList.remove('show');
            }
            if (!e.target.closest('.notification-bell') && !e.target.closest('.notification-dropdown')) {
                notificationDropdown?.classList.remove('show');
            }
        });

        // Action operations inside notification center array
        markAllReadBtn?.addEventListener('click', function () {
            state.notifications = state.notifications.map(n => ({ ...n, read: true }));
            syncAndRenderNotifications();
            showToast('All notifications marked as read', 'success');
        });

        clearAllNotificationsBtn?.addEventListener('click', function (e) {
            e.preventDefault();
            state.notifications = [];
            syncAndRenderNotifications();
            notificationDropdown?.classList.remove('show');
            showToast('All notifications cleared', 'success');
        });

        // Unified layout session logouts
        [sidebarLogoutBtn, headerLogoutBtn].forEach(btn => {
            btn?.addEventListener('click', handleLogoutSession);
        });

        document.getElementById('toastCloseBtn')?.addEventListener('click', function () {
            if(globalToast) globalToast.style.display = 'none';
        });
    }

    // === STATE WRAPPERS AND ACTIONS MANAGEMENT ===
    function syncAndRenderNotifications() {
        localStorage.setItem('notifications', JSON.stringify(state.notifications));
        renderNotifications();
    }

    function renderNotifications() {
        if (!notificationListContainer) return;
        notificationListContainer.innerHTML = '';

        const unreadCount = state.notifications.filter(n => !n.read).length;
        if (unreadCount > 0) {
            notificationCountBadge.style.display = 'flex';
            notificationCountBadge.innerText = unreadCount > 9 ? '9+' : unreadCount;
        } else {
            notificationCountBadge.style.display = 'none';
        }

        if (state.notifications.length === 0) {
            notificationListContainer.innerHTML = '<div class="no-notifications">No notifications</div>';
            return;
        }

        state.notifications.forEach(notif => {
            const item = document.createElement('div');
            item.className = `notification-item ${notif.read ? '' : 'unread'}`;
            item.innerHTML = `
                <div class="notification-icon">${notif.icon}</div>
                <div class="notification-content">
                    <div class="notification-title">${notif.title}</div>
                    <div class="notification-message">${notif.message}</div>
                    <div class="notification-time">${new Date(notif.timestamp).toLocaleTimeString()}</div>
                </div>
                <button class="notification-delete" data-id="${notif.id}">×</button>
            `;

            // Intercept reading marker sequence via items grouping trigger
            item.addEventListener('click', function() {
                notif.read = true;
                syncAndRenderNotifications();
            });

            item.querySelector('.notification-delete').addEventListener('click', function (e) {
                e.stopPropagation();
                state.notifications = state.notifications.filter(n => n.id !== notif.id);
                syncAndRenderNotifications();
            });

            notificationListContainer.appendChild(item);
        });
    }

    function updateUserDOM() {
        const nameNode = document.getElementById('headerUserName');
        const avatarNode = document.getElementById('headerUserAvatar');
        if (state.currentUser) {
            const name = state.currentUser.fullName || state.currentUser.email || 'User';
            if(nameNode) nameNode.innerText = name;
            if(avatarNode && state.currentUser.fullName) {
                avatarNode.innerText = state.currentUser.fullName.substring(0, 2).toUpperCase();
            }
        }
    }

    function handleLogoutSession() {
        if (confirm('Are you sure you want to logout?')) {
            showToast('Logging out...', 'info');
            setTimeout(() => {
                localStorage.removeItem('token');
                localStorage.removeItem('currentUser');
                localStorage.removeItem('isLoggedIn');
                window.location.href = window.location.origin + '/'; // Route root redirect fallback matching react hook
            }, 500);
        }
    }

    // === LIVE NOTIFICATION TIMEOUT/INTERVAL FEED STREAMERS ===
    function startLiveNotificationUpdates() {
        setTimeout(() => {
            const newNotif = {
                id: Date.now().toString(),
                icon: '🌱',
                title: 'New enrollment',
                message: 'Student joined Class 10-A',
                timestamp: Date.now(),
                read: false
            };
            state.notifications.unshift(newNotif);
            syncAndRenderNotifications();
            showToast('🌱 New student enrolled: Emma Johnson', 'info');
        }, 5000);

        setInterval(() => {
            const updates = [
                { icon: '💰', title: 'Fee received', message: '₹5,000 collected' },
                { icon: '📝', title: 'Assignment', message: 'Homework submitted' },
                { icon: '✅', title: 'Attendance', message: 'Class marked present' }
            ];
            const randomUpdate = updates[Math.floor(Math.random() * updates.length)];
            const newNotif = {
                id: Date.now().toString(),
                icon: randomUpdate.icon,
                title: randomUpdate.title,
                message: randomUpdate.message,
                timestamp: Date.now(),
                read: false
            };
            state.notifications.unshift(newNotif);
            if (state.notifications.length > 10) state.notifications.pop();
            syncAndRenderNotifications();
        }, 12000);
    }

    // === TOAST NOTIFICATION CONTROLLER ===
    function showToast(message, type = 'info') {
        if (!globalToast) return;
        const msgSlot = document.getElementById('toastMessageSlot');
        const iconSlot = document.getElementById('toastIconSlot');
        
        if(msgSlot) msgSlot.innerText = message;
        
        // Define Icon Types
        const icons = { success: '✓', error: '✕', warning: '⚠', info: 'ℹ' };
        if(iconSlot) iconSlot.innerText = icons[type] || 'ℹ';

        globalToast.className = `toast-notification toast-${type}`;
        globalToast.style.display = 'flex';

        setTimeout(() => {
            globalToast.style.display = 'none';
        }, 4000);
    }

    // === HOOK CHART RENDER MECHANICS ===
    function createDashboardCharts() {
        const attendanceCtx = document.getElementById('attendanceChart');
        if (attendanceCtx) {
            new Chart(attendanceCtx, {
                type: 'line',
                data: {
                    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
                    datasets: [{
                        label: 'Attendance Rate',
                        data: [95, 92, 96, 94, 97, 85],
                        borderColor: '#7EC8A3',
                        backgroundColor: 'rgba(126, 200, 163, 0.1)',
                        borderWidth: 3,
                        fill: true,
                        tension: 0.4,
                        pointBackgroundColor: '#7EC8A3',
                        pointBorderColor: '#fff',
                        pointBorderWidth: 2,
                        pointRadius: 5
                    }]
                },
                options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } } }
            });
        }

        const performanceCtx = document.getElementById('performanceChart');
        if (performanceCtx) {
            new Chart(performanceCtx, {
                type: 'bar',
                data: {
                    labels: ['Class 10-A', 'Class 10-B', 'Class 11-A', 'Class 11-B', 'Class 12-A'],
                    datasets: [{
                        label: 'Average Score',
                        data: [78, 85, 72, 88, 82],
                        backgroundColor: ['#7EC8A3', '#C9B8E8', '#7DB4D9', '#A5D9B8', '#E0D5F2'],
                        borderRadius: 8
                    }]
                },
                options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } } }
            });
        }

        const feeCtx = document.getElementById('feeChart');
        if (feeCtx) {
            new Chart(feeCtx, {
                type: 'doughnut',
                data: {
                    labels: ['Collected', 'Pending', 'Overdue'],
                    datasets: [{
                        data: [65, 25, 10],
                        backgroundColor: ['#7EC8A3', '#C9B8E8', '#E57373'],
                        borderWidth: 0
                    }]
                },
                options: { responsive: true, maintainAspectRatio: false, cutout: '65%', plugins: { legend: { position: 'bottom' } } }
            });
        }
    }
});