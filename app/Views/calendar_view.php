<!-- Unified Theme System -->
<link rel="stylesheet" href="<?= base_url('assets/css/theme.css') ?>">
<!-- Page-specific styles -->
<link rel="stylesheet" href="<?= base_url('assets/css/calendar.css') ?>">

<div class="calendar-page">

    <div class="calendar-header">
        <div class="header-left">
            <h1 class="header-title">📅 School Calendar</h1>
            <p class="header-subtitle">Events, holidays, exams, and activities</p>
        </div>
        <div class="header-actions">
            <button class="btn-today" id="btnToday">Today</button>
            <button class="btn-add-event" id="btnOpenAddModal">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <line x1="12" y1="5" x2="12" y2="19"></line>
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                </svg>
                Add Event
            </button>
        </div>
    </div>

    <div class="stats-row">
        <div class="stat-card-small">
            <div class="stat-card-small-label">Total Events</div>
            <div class="stat-card-small-value" id="statTotal">0</div>
        </div>
        <div class="stat-card-small">
            <div class="stat-card-small-label">Upcoming</div>
            <div class="stat-card-small-value" id="statUpcoming">0</div>
        </div>
        <div class="stat-card-small">
            <div class="stat-card-small-label">Holidays</div>
            <div class="stat-card-small-value" id="statHolidays">0</div>
        </div>
        <div class="stat-card-small">
            <div class="stat-card-small-label">Exams</div>
            <div class="stat-card-small-value" id="statExams">0</div>
        </div>
        <div class="stat-card-small">
            <div class="stat-card-small-label">Activities</div>
            <div class="stat-card-small-value" id="statActivities">0</div>
        </div>
    </div>

    <div class="calendar-nav">
        <button class="nav-btn" id="btnPrevMonth">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="15 18 9 12 15 6"></polyline>
            </svg>
        </button>
        <div class="nav-title">
            <h2 id="calendarTitle">Month Year</h2>
        </div>
        <button class="nav-btn" id="btnNextMonth">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="9 18 15 12 9 6"></polyline>
            </svg>
        </button>
    </div>

    <div class="view-toggle">
        <button class="toggle-btn active" id="toggleMonth">Month</button>
        <button class="toggle-btn" id="toggleWeek">Week</button>
    </div>

    <div class="calendar-container" id="calendarContainer"></div>

    <div class="calendar-legend">
        <h3 class="legend-title">Event Categories</h3>
        <div class="legend-items" id="legendContainer"></div>
    </div>
</div>

<div class="modal-overlay" id="eventModal">
    <div class="event-modal">
        <div class="modal-header">
            <h2 id="modalTitleText">Add New Event</h2>
            <button class="modal-close" id="btnCloseModal">✕</button>
        </div>
        <form id="eventFormElement">
            <input type="hidden" id="formEventId" value="">
            <div class="modal-body">
                <div class="event-form">
                    <div class="form-row">
                        <div class="form-group">
                            <label>Event Title *</label>
                            <input type="text" id="formTitle" class="form-input" required placeholder="Enter event title">
                        </div>
                        <div class="form-group">
                            <label>Category *</label>
                            <select id="formCategory" class="form-select"></select>
                        </div>
                    </div>
                    <div class="form-row">
                        <div class="form-group">
                            <label>Date *</label>
                            <input type="date" id="formDate" class="form-input" required>
                        </div>
                        <div class="form-group">
                            <label>Time</label>
                            <input type="time" id="formTime" class="form-input">
                        </div>
                    </div>
                    <div class="form-row">
                        <div class="form-group">
                            <label>End Date (Optional)</label>
                            <input type="date" id="formEndDate" class="form-input">
                        </div>
                        <div class="form-group checkbox-group">
                            <label>
                                <input type="checkbox" id="formAllDay" checked> All Day Event
                            </label>
                        </div>
                    </div>
                    <div class="form-group">
                        <label>Description</label>
                        <textarea id="formDescription" class="form-textarea" rows="3" placeholder="Enter event description"></textarea>
                    </div>
                    <div class="form-row">
                        <div class="form-group checkbox-group">
                            <label>
                                <input type="checkbox" id="formReminder"> Reminder
                            </label>
                        </div>
                        <div class="form-group checkbox-group">
                            <label>
                                <input type="checkbox" id="formRepeat"> Repeat Event
                            </label>
                        </div>
                    </div>
                </div>
            </div>
            <div class="modal-footer">
                <button type="button" class="btn-modal btn-delete" id="btnDeleteEvent" style="display:none; background-color:#EF4444; color:white; margin-right:auto;">Delete</button>
                <button type="button" class="btn-modal btn-cancel" id="btnCancelModal">Cancel</button>
                <button type="submit" class="btn-modal btn-save">Save Event</button>
            </div>
        </form>
    </div>
</div>

<div class="toast-notification" id="toastBox">Notification Message</div>

<script>
    // Injects environmental variables across assets safely
    const BASE_URL = '<?= base_url() ?>';
</script>
<script src="<?= base_url('assets/js/calendar.js') ?>"></script>
