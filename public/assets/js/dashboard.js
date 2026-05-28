// assets/js/dashboard.js
document.addEventListener('DOMContentLoaded', () => {
    
    // Core state datasets references
    let state = {
        students: [],
        teachers: [],
        attendanceData: {},
        feeRecords: [],
        calendarEvents: []
    };

    // Global Object configurations mapping categories color tokens
    const eventCategories = {
        holiday: { color: '#EF4444', bg: 'rgba(239, 68, 68, 0.1)', icon: '🏖️' },
        exam: { color: '#F59E0B', bg: 'rgba(245, 158, 11, 0.1)', icon: '📝' },
        activity: { color: '#10B981', bg: 'rgba(16, 185, 129, 0.1)', icon: '🎯' },
        meeting: { color: '#3B82F6', bg: 'rgba(59, 130, 246, 0.1)', icon: '👥' },
        sports: { color: '#8B5CF6', bg: 'rgba(139, 92, 246, 0.1)', icon: '⚽' },
        cultural: { color: '#EC4899', bg: 'rgba(236, 72, 153, 0.1)', icon: '🎭' },
    };

    // Functional parsing utilities mirroring logic
    const getGreeting = () => {
        const hour = new Date().getHours();
        if (hour < 12) return 'Good morning';
        if (hour < 17) return 'Good afternoon';
        return 'Good evening';
    };

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        const now = new Date();
        const diffMs = now - date;
        const diffMins = Math.floor(diffMs / 60000);
        const diffHours = Math.floor(diffMs / 3600000);
        const diffDays = Math.floor(diffMs / 86400000);

        if (diffMins < 1) return 'Just now';
        if (diffMins < 60) return `${diffMins}m ago`;
        if (diffHours < 24) return `${diffHours}h ago`;
        if (diffDays < 7) return `${diffDays}d ago`;
        return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
    };

    // Safely reads state engine out of LocalStorage
    const loadLocalStorageData = () => {
        const fetchJSON = (key) => {
            try {
                const item = localStorage.getItem(key);
                return item ? JSON.parse(item) : null;
            } catch (e) {
                console.error(`Failed to load ${key}`);
                return null;
            }
        };

        state.students = fetchJSON('studentsData') || [];
        state.teachers = fetchJSON('teachersData') || [];
        state.attendanceData = fetchJSON('attendanceData') || {};
        state.feeRecords = fetchJSON('feesData') || [];
        state.calendarEvents = fetchJSON('calendarEvents') || [];
    };

    // Aggregates statistics calculation logic
    const calculateStats = () => {
        const todayStr = new Date().toISOString().split('T')[0];
        
        // Count aggregates
        const totalStudents = state.students.length;
        const totalTeachers = state.teachers.length;
        const uniqueClasses = [...new Set(state.students.map(s => s.class))].length;

        // Attendance execution counters
        let presentCount = 0;
        let totalAttendanceRecords = 0;
        Object.keys(state.attendanceData).forEach(key => {
            if (key.startsWith(todayStr)) {
                totalAttendanceRecords++;
                if (state.attendanceData[key] === 'present') presentCount++;
            }
        });
        const attendancePercentage = totalAttendanceRecords > 0 ? Math.round((presentCount / totalAttendanceRecords) * 100) : 96;

        // Structural Financial calculation mappings
        const totalCollected = state.feeRecords.reduce((sum, r) => sum + (r.paid || 0), 0);
        const totalPending = state.feeRecords.reduce((sum, r) => sum + (r.pending || 0), 0);
        const totalOverdue = state.feeRecords.filter(r => r.status === 'overdue').reduce((sum, r) => sum + (r.pending || 0), 0);

        const upcomingEventsCount = state.calendarEvents.filter(e => e.date >= todayStr || (e.endDate && e.endDate >= todayStr)).length;

        return {
            studentsTotal: totalStudents,
            teachersTotal: totalTeachers,
            courses: uniqueClasses,
            attendancePct: attendancePercentage,
            feesCollected: totalCollected,
            feesPending: totalPending,
            feesOverdue: totalOverdue,
            eventsCount: upcomingEventsCount
        };
    };

    // Renders data counters values out directly into UI template bindings
    const updateDOMStats = (stats) => {
        document.getElementById('txtGreeting').innerText = getGreeting();
        document.getElementById('statStudents').innerText = stats.studentsTotal;
        document.getElementById('statTeachers').innerText = stats.teachersTotal;
        document.getElementById('statCourses').innerText = stats.courses;
        document.getElementById('statAttendance').innerText = `${stats.attendancePct}%`;
        document.getElementById('statFeesCollected').innerText = `₹${(stats.feesCollected / 100000).toFixed(1)}L`;
        document.getElementById('statEvents').innerText = stats.eventsCount;

        const pendingDisplayStr = stats.feesPending > 0 ? Math.round(stats.feesPending / 1000) + 'K' : '0';
        document.getElementById('lblSummary').innerText = `You have ${stats.eventsCount} upcoming events and ${pendingDisplayStr} pending fee collection.`;
        
        // Hide structural loading banners
        const loader = document.getElementById('loaderBanner');
        if(loader) loader.style.display = 'none';
    };

    // Sub-data structure generators logic for weekly timelines arrays formatting 
    const getWeeklyAttendanceData = () => {
        const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
        const today = new Date();
        const weekData = [];

        for (let i = 5; i >= 0; i--) {
            const date = new Date(today);
            date.setDate(date.getDate() - i);
            const dateStr = date.toISOString().split('T')[0];
            const dayName = days[date.getDay() === 0 ? 6 : date.getDay() - 1];

            let present = 0, total = 0;
            Object.keys(state.attendanceData).forEach(key => {
                if (key.startsWith(dateStr)) {
                    total++;
                    if (state.attendanceData[key] === 'present' || state.attendanceData[key] === 'late') present++;
                }
            });
            weekData.push({ day: dayName, percentage: total > 0 ? Math.round((present / total) * 100) : 0 });
        }
        return weekData;
    };

    const getClassPerformanceData = () => {
        const defaultClasses = ['10-A', '10-B', '11-A', '11-B', '12-A', '12-B'];
        const performanceData = [];
        const today = new Date().toISOString().split('T')[0];

        defaultClasses.forEach(cls => {
            const classStudents = state.students.filter(s => s.class === cls);
            if (classStudents.length > 0) {
                let totalPresent = 0, totalRecords = 0;
                classStudents.forEach(student => {
                    const key = `${today}-${student.id}`;
                    if (state.attendanceData[key]) {
                        totalRecords++;
                        if (state.attendanceData[key] === 'present' || state.attendanceData[key] === 'late') totalPresent++;
                    }
                });
                performanceData.push({ class: cls, score: totalRecords > 0 ? Math.round((totalPresent / totalRecords) * 100) : 85 });
            }
        });
        return performanceData.length > 0 ? performanceData : defaultClasses.map(c => ({ class: c, score: 85 }));
    };

    // Renders list items arrays into UI containers dynamically matching markup rules
    const renderListStructures = (stats) => {
        // Activity aggregation pipeline
        let activities = [];
        
        state.feeRecords.forEach(fee => {
            if (fee.paymentHistory) {
                fee.paymentHistory.forEach(payment => {
                    activities.push({
                        title: 'Fee payment received',
                        description: `₹${payment.amount.toLocaleString()} from ${fee.student}`,
                        timestamp: payment.date,
                        icon: '💰',
                        color: '#C9B8E8'
                    });
                });
            }
        });

        state.students.slice(-5).forEach(student => {
            activities.push({
                title: 'New student enrolled',
                description: `${student.name} joined ${student.class}`,
                timestamp: new Date().toISOString().split('T')[0],
                icon: '🌱',
                color: '#7EC8A3'
            });
        });

        // Safe Fallbacks descriptors fallback injection rules 
        if (activities.length === 0) {
            activities = [
                { title: 'Attendance marked', description: 'Daily attendance completed for all classes', timestamp: new Date().toISOString().split('T')[0], icon: '📝', color: '#7DB4D9' },
                { title: 'Upcoming event reminder', description: 'Annual Sports Day scheduled for next week', timestamp: new Date(Date.now() - 86400000).toISOString().split('T')[0], icon: '📅', color: '#E8C4A3' }
            ];
        }

        const activityContainer = document.getElementById('recentActivityContainer');
        activityContainer.innerHTML = activities.sort((a,b) => new Date(b.timestamp) - new Date(a.timestamp)).slice(0, 5).map(act => `
            <div class="list-row-item">
                <div class="list-row-icon" style="background: ${act.color}">${act.icon}</div>
                <div class="list-row-body">
                    <div class="list-row-title">${act.title}</div>
                    <div class="list-row-desc">${act.description}</div>
                </div>
                <div class="list-row-time">${formatDate(act.timestamp)}</div>
            </div>
        `).join('');

        // Calendar Target logic execution blocks mapping values out cleanly
        const todayStr = new Date().toISOString().split('T')[0];
        let upcoming = state.calendarEvents.filter(e => e.date >= todayStr || (e.endDate && e.endDate >= todayStr))
                            .sort((a,b) => new Date(a.date) - new Date(b.date)).slice(0, 5);

        if (upcoming.length === 0) {
            upcoming = [
                { id: 1, title: 'Winter Vacation', date: '2026-12-23', category: 'holiday' },
                { id: 2, title: 'Annual Sports Day', date: '2026-12-21', category: 'sports' },
                { id: 3, title: 'Parent-Teacher Meeting', date: '2026-12-20', category: 'meeting' },
                { id: 4, title: 'Science Exhibition', date: '2026-12-27', category: 'activity' },
                { id: 5, title: 'Christmas Celebration', date: '2026-12-24', category: 'cultural' }
            ];
        }

        const eventsContainer = document.getElementById('upcomingEventsContainer');
        eventsContainer.innerHTML = upcoming.map(evt => {
            const cat = eventCategories[evt.category] || eventCategories.activity;
            return `
                <div class="list-row-item">
                    <div class="list-row-icon" style="background: ${cat.bg}; color: ${cat.color}">${cat.icon}</div>
                    <div class="list-row-body">
                        <div class="list-row-title">${evt.title}</div>
                        <div class="list-row-desc">${new Date(evt.date).toLocaleDateString('en-IN', {day:'numeric', month:'short', year:'numeric'})}</div>
                    </div>
                </div>
            `;
        }).join('');
    };

    // ChartJS Instances Instantiation blocks layout setups mapping values
    const initChartGraphs = () => {
        if (!window.Chart) return;

        // Chart 1: Line graph setup logic parsing arrays
        const weekData = getWeeklyAttendanceData();
        new Chart(document.getElementById('attendanceChart').getContext('2d'), {
            type: 'line',
            data: {
                labels: weekData.map(d => d.day),
                datasets: [{
                    data: weekData.map(d => d.percentage),
                    borderColor: '#7EC8A3',
                    backgroundColor: 'rgba(126, 200, 163, 0.1)',
                    fill: true,
                    tension: 0.4,
                    pointBackgroundColor: '#7EC8A3',
                    pointBorderColor: '#fff',
                    pointBorderWidth: 2,
                    pointRadius: 5,
                }]
            },
            options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { y: { min: 70, max: 100, ticks: { callback: v => v + '%' } } } }
        });

        // Chart 2: Bar graph config mapping layout attributes variables
        const performanceData = getClassPerformanceData();
        new Chart(document.getElementById('performanceChart').getContext('2d'), {
            type: 'bar',
            data: {
                labels: performanceData.map(d => d.class),
                datasets: [{
                    data: performanceData.map(d => d.score),
                    backgroundColor: ['rgba(126, 200, 163, 0.8)', 'rgba(201, 184, 232, 0.8)', 'rgba(125, 180, 217, 0.8)', 'rgba(232, 196, 163, 0.8)', 'rgba(229, 115, 115, 0.8)', 'rgba(139, 92, 246, 0.8)'],
                    borderRadius: 8,
                }]
            },
            options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true, max: 100 } } }
        });

        // Chart 3: Doughnut breakdown processing setup values indicators output logs
        const collected = state.feeRecords.reduce((sum, r) => sum + (r.paid || 0), 0);
        const pendingValue = state.feeRecords.reduce((sum, r) => sum + (r.pending || 0), 0);
        const overdueValue = state.feeRecords.filter(r => r.status === 'overdue').reduce((sum, r) => sum + (r.pending || 0), 0);
        const balancePending = pendingValue - overdueValue;
        const totalSum = collected + pendingValue;

        // Parse percentages parameters out elements tags safe calculations properties
        const getPct = (val) => totalSum > 0 ? Math.round((val / totalSum) * 100) : 0;

        document.getElementById('lblFeeCollected').innerText = `₹${Math.round(collected/1000)}K`;
        document.getElementById('pctFeeCollected').innerText = `${getPct(collected)}%`;
        document.getElementById('lblFeePending').innerText = `₹${Math.round(balancePending/1000)}K`;
        document.getElementById('pctFeePending').innerText = `${getPct(balancePending)}%`;
        document.getElementById('lblFeeOverdue').innerText = `₹${Math.round(overdueValue/1000)}K`;
        document.getElementById('pctFeeOverdue').innerText = `${getPct(overdueValue)}%`;

        new Chart(document.getElementById('feeChart').getContext('2d'), {
            type: 'doughnut',
            data: {
                labels: ['Collected', 'Pending', 'Overdue'],
                datasets: [{
                    data: [collected, balancePending, overdueValue],
                    backgroundColor: ['#7EC8A3', '#C9B8E8', '#E57373'],
                    borderWidth: 0
                }]
            },
            options: { responsive: true, maintainAspectRatio: false, cutout: '70%', plugins: { legend: { position: 'bottom', labels: { padding: 15, usePointStyle: true } } } }
        });
    };

    // Setup Engine Bootstrap execution pipelines blocks sequence loops calls
    loadLocalStorageData();
    const activeStatsObject = calculateStats();
    updateDOMStats(activeStatsObject);
    renderListStructures(activeStatsObject);
    setTimeout(initChartGraphs, 150);
});