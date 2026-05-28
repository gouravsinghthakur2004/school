document.addEventListener('DOMContentLoaded', () => {
    
    // 1. CALENDAR STATE MODEL CONTROL OBJECT
    const state = {
        currentDate: new Date(),
        selectedDate: null,
        viewMode: 'month',
        events: [],
        categories: {
            holiday: { name: 'Holiday', color: '#EF4444', bg: '#FEE2E2', icon: '🏖️' },
            exam: { name: 'Exam', color: '#F59E0B', bg: '#FEF3C7', icon: '📝' },
            activity: { name: 'Activity', color: '#10B981', bg: '#D1FAE5', icon: '🎯' },
            meeting: { name: 'Meeting', color: '#3B82F6', bg: '#DBEAFE', icon: '👥' },
            sports: { name: 'Sports', color: '#8B5CF6', bg: '#EDE9FE', icon: '⚽' },
            cultural: { name: 'Cultural', color: '#EC4899', bg: '#FCE7F3', icon: '🎭' }
        },
        monthNames: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
        dayNames: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
    };

    // 2. DOM INTERFACE CACHE REGISTRY
    const dom = {
        calendarContainer: document.getElementById('calendarContainer'),
        calendarTitle: document.getElementById('calendarTitle'),
        legendContainer: document.getElementById('legendContainer'),
        eventModal: document.getElementById('eventModal'),
        modalTitleText: document.getElementById('modalTitleText'),
        eventForm: document.getElementById('eventFormElement'),
        formEventId: document.getElementById('formEventId'),
        formTitle: document.getElementById('formTitle'),
        formCategory: document.getElementById('formCategory'),
        formDate: document.getElementById('formDate'),
        formTime: document.getElementById('formTime'),
        formEndDate: document.getElementById('formEndDate'),
        formAllDay: document.getElementById('formAllDay'),
        formDescription: document.getElementById('formDescription'),
        formReminder: document.getElementById('formReminder'),
        formRepeat: document.getElementById('formRepeat'),
        btnDeleteEvent: document.getElementById('btnDeleteEvent'),
        toastBox: document.getElementById('toastBox'),
        
        // Navigation Hooks
        btnPrevMonth: document.getElementById('btnPrevMonth'),
        btnNextMonth: document.getElementById('btnNextMonth'),
        btnToday: document.getElementById('btnToday'),
        btnOpenAddModal: document.getElementById('btnOpenAddModal'),
        btnCloseModal: document.getElementById('btnCloseModal'),
        btnCancelModal: document.getElementById('btnCancelModal'),
        toggleMonth: document.getElementById('toggleMonth'),
        toggleWeek: document.getElementById('toggleWeek'),
        
        // Metric Indicators
        statTotal: document.getElementById('statTotal'),
        statUpcoming: document.getElementById('statUpcoming'),
        statHolidays: document.getElementById('statHolidays'),
        statExams: document.getElementById('statExams'),
        statActivities: document.getElementById('statActivities')
    };

    // 3. CORE INITIALIZATION ENGINE 
    async function init() {
        buildCategoryInterfaces();
        setupGlobalEventListeners();
        await fetchEventsFromBackend();
        render();
    }

    // 4. API HANDLERS (Asynchronous Communication Matrix)
    async function fetchEventsFromBackend() {
        try {
            const response = await fetch(`${BASE_URL}/api/events`);
            state.events = await response.json();
        } catch (e) {
            showToast('Failed to load events data structural payloads', 'error');
        }
    }

    async function handleFormSubmit(e) {
        e.preventDefault();
        
        const id = dom.formEventId.value;
        const payload = {
            title: dom.formTitle.value,
            category: dom.formCategory.value,
            date: dom.formDate.value,
            time: dom.formTime.value,
            endDate: dom.formEndDate.value,
            allDay: dom.formAllDay.checked,
            description: dom.formDescription.value,
            reminder: dom.formReminder.checked,
            repeat: dom.formRepeat.checked
        };

        try {
            if (id) {
                // PUT Request Mutation
                const response = await fetch(`${BASE_URL}/api/events/${id}`, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(payload)
                });
                if(response.ok) showToast('Event updated successfully!');
            } else {
                // POST Request Mutation
                const response = await fetch(`${BASE_URL}/api/events`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(payload)
                });
                if(response.ok) showToast('Event added successfully!');
            }
            closeModal();
            await fetchEventsFromBackend();
            render();
        } catch (err) {
            showToast('Error persisting server runtime instructions', 'error');
        }
    }

    async function handleDeleteEvent() {
        const id = dom.formEventId.value;
        if (!id) return;

        try {
            const response = await fetch(`${BASE_URL}/api/events/${id}`, { method: 'DELETE' });
            if (response.ok) {
                showToast('Event deleted successfully!');
                closeModal();
                await fetchEventsFromBackend();
                render();
            }
        } catch (e) {
            showToast('Could not securely clear row mapping data values', 'error');
        }
    }

    // 5. RENDERING INTERFACES (DOM Construction Engines)
    function render() {
        updateMetricCounters();
        dom.calendarContainer.innerHTML = '';

        if (state.viewMode === 'month') {
            renderMonthView();
        } else {
            renderWeekView();
        }
    }

    function renderMonthView() {
        const year = state.currentDate.getFullYear();
        const month = state.currentDate.getMonth();
        
        dom.calendarTitle.innerText = `${state.monthNames[month]} ${year}`;

        // Inject Days Headers
        let html = `<div class="calendar-days-header">`;
        state.dayNames.forEach(day => html += `<div class="day-name">${day}</div>`);
        html += `</div><div class="calendar-grid">`;

        // Empty block iterations 
        const firstDayIndex = new Date(year, month, 1).getDay();
        for (let i = 0; i < firstDayIndex; i++) {
            html += `<div class="calendar-day empty"></div>`;
        }

        // Days execution bounds
        const totalDays = new Date(year, month + 1, 0).getDate();
        const today = new Date();

        for (let day = 1; day <= totalDays; day++) {
            const dateStr = formatDateKey(year, month, day);
            const isToday = (day === today.getDate() && month === today.getMonth() && year === today.getFullYear());
            const dayEvents = getEventsForDate(dateStr);

            html += `
                <div class="calendar-day ${isToday ? 'today' : ''}" data-date="${dateStr}">
                    <div class="day-number">
                        ${day}
                        ${isToday ? '<span class="today-indicator"></span>' : ''}
                    </div>
                    <div class="day-events">
            `;

            dayEvents.slice(0, 3).forEach(event => {
                const cat = state.categories[event.category];
                html += `
                    <div class="event-chip" data-id="${event.id}" style="background-color: ${cat.bg}; color: ${cat.color}">
                        <span class="event-icon">${cat.icon}</span>
                        <span class="event-title">${event.title}</span>
                    </div>
                `;
            });

            if (dayEvents.length > 3) {
                html += `<div class="more-events">+${dayEvents.length - 3} more</div>`;
            }

            html += `</div></div>`;
        }

        html += `</div>`;
        dom.calendarContainer.innerHTML = html;

        // Attach listeners dynamically to layout slots
        dom.calendarContainer.querySelectorAll('.calendar-day:not(.empty)').forEach(el => {
            el.addEventListener('click', () => openAddModal(el.getAttribute('data-date')));
        });

        dom.calendarContainer.querySelectorAll('.event-chip').forEach(el => {
            el.addEventListener('click', (e) => {
                e.stopPropagation();
                openEditModal(el.getAttribute('data-id'));
            });
        });
    }

    function renderWeekView() {
        const startOfWeek = getStartOfWeek(state.currentDate);
        const year = startOfWeek.getFullYear();
        const month = startOfWeek.getMonth();
        
        dom.calendarTitle.innerText = `Week of ${state.monthNames[month]} ${startOfWeek.getDate()}, ${year}`;

        let html = `<div class="week-view"><div class="week-header">`;
        
        const weekDates = [];
        for (let i = 0; i < 7; i++) {
            const d = new Date(startOfWeek);
            d.setDate(startOfWeek.getDate() + i);
            weekDates.push(d);
            
            const isToday = d.toDateString() === new Date().toDateString();
            html += `
                <div class="week-day-header ${isToday ? 'today' : ''}">
                    <div class="week-day-name">${state.dayNames[d.getDay()]}</div>
                    <div class="week-day-date">${d.getDate()}</div>
                </div>
            `;
        }
        html += `</div><div class="week-events">`;

        weekDates.forEach(date => {
            const dateStr = formatDateKey(date.getFullYear(), date.getMonth(), date.getDate());
            const dayEvents = getEventsForDate(dateStr);

            html += `<div class="week-day-events" data-date="${dateStr}">`;
            
            if(dayEvents.length === 0) {
                html += `<div class="no-events" style="font-size:11px; color:#9CA3AF; text-align:center; padding-top:12px;">No events</div>`;
            } else {
                dayEvents.forEach(event => {
                    const cat = state.categories[event.category];
                    html += `
                        <div class="week-event-card" data-id="${event.id}" style="background-color: ${cat.bg}; border-color: ${cat.color}">
                            <span class="week-event-icon">${cat.icon}</span>
                            <div class="week-event-content">
                                <div class="week-event-title" style="font-weight:600;">${event.title}</div>
                                ${event.time ? `<div class="week-event-time" style="font-size:10px; color:#6B7280;">${event.time}</div>` : ''}
                            </div>
                        </div>
                    `;
                });
            }
            html += `</div>`;
        });

        html += `</div></div>`;
        dom.calendarContainer.innerHTML = html;

        dom.calendarContainer.querySelectorAll('.week-day-events').forEach(el => {
            el.addEventListener('click', () => openAddModal(el.getAttribute('data-date')));
        });

        dom.calendarContainer.querySelectorAll('.week-event-card').forEach(el => {
            el.addEventListener('click', (e) => {
                e.stopPropagation();
                openEditModal(el.getAttribute('data-id'));
            });
        });
    }

    // 6. UTILITY MATRIX METRICS
    function updateMetricCounters() {
        const todayStr = formatDateKey(new Date().getFullYear(), new Date().getMonth(), new Date().getDate());
        
        const total = state.events.length;
        const upcoming = state.events.filter(e => e.date >= todayStr || (e.endDate && e.endDate >= todayStr)).length;
        
        const counts = { holiday: 0, exam: 0, activity: 0 };
        state.events.forEach(e => { if(counts[e.col] !== undefined || counts[e.category] !== undefined) counts[e.category]++; });

        dom.statTotal.innerText = total;
        dom.statUpcoming.innerText = upcoming;
        dom.statHolidays.innerText = counts.holiday || 0;
        dom.statExams.innerText = counts.exam || 0;
        dom.statActivities.innerText = counts.activity || 0;
    }

    // 7. DIALOG LIFECYCLE MANAGEMENT MODALS
    function openAddModal(dateStr) {
        dom.eventForm.reset();
        dom.formEventId.value = '';
        dom.formDate.value = dateStr;
        dom.modalTitleText.innerText = 'Add New Event';
        dom.btnDeleteEvent.style.display = 'none';
        dom.eventModal.classList.add('show');
    }

    function openEditModal(id) {
        const event = state.events.find(e => e.id == id);
        if (!event) return;

        dom.formEventId.value = event.id;
        dom.formTitle.value = event.title;
        dom.formCategory.value = event.category;
        dom.formDate.value = event.date;
        dom.formTime.value = event.time || '';
        dom.formEndDate.value = event.endDate || '';
        dom.formAllDay.checked = event.allDay;
        dom.formDescription.value = event.description || '';
        dom.formReminder.checked = event.reminder || false;
        dom.formOriginalRepeat = event.repeat || false;

        dom.modalTitleText.innerText = 'Edit Event';
        dom.btnDeleteEvent.style.display = 'block';
        dom.eventModal.classList.add('show');
    }

    function closeModal() { dom.eventModal.classList.remove('show'); }

    // 8. HELPERS
    function formatDateKey(y, m, d) { return `${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`; }
    
    function getEventsForDate(dateKey) {
        return state.events.filter(event => {
            if (event.endDate) return dateKey >= event.date && dateKey <= event.endDate;
            return event.date === dateKey;
        });
    }

    function getStartOfWeek(date) {
        const d = new Date(date);
        const day = d.getDay();
        const diff = d.getDate() - day;
        return new Date(d.setDate(diff));
    }

    function buildCategoryInterfaces() {
        let optionsHtml = '';
        let legendHtml = '';
        
        Object.entries(state.categories).forEach(([key, value]) => {
            optionsHtml += `<option value="${key}">${value.icon} ${value.name}</option>`;
            legendHtml += `
                <div class="legend-item">
                    <span class="legend-icon" style="background-color: ${value.bg}; color: ${value.color}">${value.icon}</span>
                    <span class="legend-label">${value.name}</span>
                </div>
            `;
        });
        dom.formCategory.innerHTML = optionsHtml;
        dom.legendContainer.innerHTML = legendHtml;
    }

    function showToast(msg, type = 'success') {
        dom.toastBox.innerText = msg;
        dom.toastBox.className = `toast-notification ${type === 'error' ? 'error' : ''} show`;
        setTimeout(() => dom.toastBox.classList.remove('show'), 3000);
    }

    function setupGlobalEventListeners() {
        dom.btnPrevMonth.addEventListener('click', () => {
            if (state.viewMode === 'month') state.currentDate.setMonth(state.currentDate.getMonth() - 1);
            else state.currentDate.setDate(state.currentDate.getDate() - 7);
            render();
        });
        dom.btnNextMonth.addEventListener('click', () => {
            if (state.viewMode === 'month') state.currentDate.setMonth(state.currentDate.getMonth() + 1);
            else state.currentDate.setDate(state.currentDate.getDate() + 7);
            render();
        });
        dom.btnToday.addEventListener('click', () => { state.currentDate = new Date(); render(); });
        dom.btnOpenAddModal.addEventListener('click', () => openAddModal(formatDateKey(new Date().getFullYear(), new Date().getMonth(), new Date().getDate())));
        dom.btnCloseModal.addEventListener('click', closeModal);
        dom.btnCancelModal.addEventListener('click', closeModal);
        dom.eventModal.addEventListener('click', (e) => { if(e.target === dom.eventModal) closeModal(); });
        dom.eventForm.addEventListener('submit', handleFormSubmit);
        dom.btnDeleteEvent.addEventListener('click', handleDeleteEvent);
        
        dom.toggleMonth.addEventListener('click', () => {
            state.viewMode = 'month';
            dom.toggleMonth.classList.add('active');
            dom.toggleWeek.classList.remove('active');
            render();
        });
        dom.toggleWeek.addEventListener('click', () => {
            state.viewMode = 'week';
            dom.toggleWeek.classList.add('active');
            dom.toggleMonth.classList.remove('active');
            render();
        });

        dom.formAllDay.addEventListener('change', (e) => {
            dom.formTime.disabled = e.target.checked;
            if(e.target.checked) dom.formTime.value = '';
        });
    }

    // Fire application runtime engine execution line
    init();
});