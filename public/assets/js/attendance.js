document.addEventListener('DOMContentLoaded', () => {
    
    // APPLICATION STATE MANAGEMENT
    let state = {
        students: [],
        attendanceData: {},
        selectedDate: document.getElementById('filter-date').value,
        selectedClass: document.getElementById('filter-class').value,
        selectedStatus: document.getElementById('filter-status').value,
        searchQuery: document.getElementById('search-query').value,
        currentPage: 1,
        itemsPerPage: 8,
        unsavedChanges: false,
        saveTimeoutRef: null,
        activeStudent: null
    };

    const statusConfig = {
        present: { label: 'Present', color: '#10B981', bg: '#D1FAE5', icon: '✓' },
        absent: { label: 'Absent', color: '#EF4444', bg: '#FEE2E2', icon: '✗' },
        late: { label: 'Late', color: '#F59E0B', bg: '#FEF3C7', icon: '⏱' }
    };

    // INITIALIZATION RUNNER
    init();

    async function init() {
        loadLocalStorageData();
        await fetchStudentsData();
        setupEventListeners();
        processAttendanceInitialization();
        render();
    }

    // STATE OPERATIONS & DATA LOADERS
    function loadLocalStorageData() {
        const savedData = localStorage.getItem('attendanceData');
        if (savedData) {
            try { state.attendanceData = JSON.parse(savedData); } 
            catch (e) { console.error('Failed to load local storage data matrix'); }
        }
    }

    async function fetchStudentsData() {
        try {
            const res = await fetch(`${baseUrl}/attendance/get_students`);
            state.students = await res.json();
        } catch (e) {
            console.error("Critical error resolving dynamic client array mapping structure", e);
        }
    }

    function processAttendanceInitialization() {
        let hasNewData = false;
        state.students.forEach(student => {
            const key = `${state.selectedDate}-${student.id}`;
            if (!state.attendanceData[key]) {
                state.attendanceData[key] = 'present';
                hasNewData = true;
            }
        });
        if (hasNewData) triggerDebouncedAutoSave(true);
    }

    // AUTOMATED TIMEOUT DEBOUNCE (AUTO-SAVE)
    function triggerDebouncedAutoSave(forceImmediateStateUpdate = false) {
        state.unsavedChanges = true;
        document.getElementById('unsaved-indicator').style.display = 'inline';

        if (state.saveTimeoutRef) clearTimeout(state.saveTimeoutRef);

        state.saveTimeoutRef = setTimeout(() => {
            localStorage.setItem('attendanceData', JSON.stringify(state.attendanceData));
            state.unsavedChanges = false;
            document.getElementById('unsaved-indicator').style.display = 'none';
            if (!forceImmediateStateUpdate) {
                showToast('Attendance saved automatically', 'success');
            }
        }, 2000);
    }

    // FILTER LOGIC REPLICATION
    function getFilteredStudents() {
        return state.students.filter(student => {
            const matchClass = !state.selectedClass || student.class === state.selectedClass;
            const currentStatus = state.attendanceData[`${state.selectedDate}-${student.id}`] || 'present';
            const matchStatus = !state.selectedStatus || currentStatus === state.selectedStatus;
            const matchSearch = !state.searchQuery || 
                student.name.toLowerCase().includes(state.searchQuery.toLowerCase()) ||
                student.rollNo.toLowerCase().includes(state.searchQuery.toLowerCase());
            return matchClass && matchStatus && matchSearch;
        });
    }

    // INTERFACE RENDER CORES
    function render() {
        const filtered = getFilteredStudents();
        renderStats(filtered);
        renderTableRows(filtered);
        renderPagination(filtered.length);
    }

    function renderStats(filteredList) {
        let present = 0, absent = 0, late = 0;
        filteredList.forEach(student => {
            const status = state.attendanceData[`${state.selectedDate}-${student.id}`] || 'present';
            if (status === 'present') present++;
            if (status === 'absent') absent++;
            if (status === 'late') late++;
        });

        document.getElementById('count-present').innerText = present;
        document.getElementById('count-absent').innerText = absent;
        document.getElementById('count-late').innerText = late;

        const total = filteredList.length;
        const rate = total === 0 ? 0 : Math.round(((present + late) / total) * 100);
        document.getElementById('attendance-rate').innerText = `${rate}%`;
    }

    function renderTableRows(filteredList) {
        const tbody = document.getElementById('attendance-table-body');
        tbody.innerHTML = '';

        if (filteredList.length === 0) {
            tbody.innerHTML = `<tr><td colSpan="6">
                <div class="empty-state">
                    <div class="empty-state-icon">📋</div>
                    <div class="empty-state-text">No students found</div>
                    <div class="empty-state-subtext">Try selecting a different class or search term</div>
                </div>
            </td></tr>`;
            return;
        }

        const startIndex = (state.currentPage - 1) * state.itemsPerPage;
        const sliceData = filteredList.slice(startIndex, startIndex + state.itemsPerPage);

        sliceData.forEach(student => {
            const activeStatus = state.attendanceData[`${state.selectedDate}-${student.id}`] || 'present';
            const tr = document.createElement('tr');

            // Build Attendance Action Controls Custom UI Elements Loop
            let buttonGroupMarkup = '';
            Object.entries(statusConfig).forEach(([key, config]) => {
                const isActive = activeStatus === key;
                const style = isActive 
                    ? `background-color: ${config.color}; color: white; border-color: ${config.color};`
                    : `background-color: white; color: ${config.color}; border-color: ${config.color};`;
                
                buttonGroupMarkup += `
                    <button class="attendance-btn ${isActive ? 'active' : ''}" 
                            style="${style}" 
                            data-id="${student.id}" 
                            data-status="${key}">
                        ${config.icon} ${config.label}
                    </button>`;
            });

            tr.innerHTML = `
                <td>
                    <div class="student-info">
                        <div class="student-avatar">${student.avatar}</div>
                        <div><div class="student-name">${student.name}</div></div>
                    </div>
                </td>
                <td><span class="roll-no">${student.rollNo}</span></td>
                <td>${student.class}</td>
                <td><span class="contact-number">${student.parentContact}</span></td>
                <td><div class="attendance-buttons">${buttonGroupMarkup}</div></td>
                <td>
                    <div class="student-actions">
                        <button class="btn-icon btn-note" data-action="note" data-id="${student.id}" title="Add Note">📝</button>
                        <button class="btn-icon btn-history" data-action="history" data-id="${student.id}" title="View History">📊</button>
                    </div>
                </td>
            `;
            tbody.appendChild(tr);
        });
    }

    function renderPagination(totalItems) {
        const container = document.getElementById('pagination-container');
        container.innerHTML = '';

        if (totalItems <= state.itemsPerPage) return;

        const totalPages = Math.ceil(totalItems / state.itemsPerPage);
        
        const startItem = ((state.currentPage - 1) * state.itemsPerPage) + 1;
        const endItem = Math.min(state.currentPage * state.itemsPerPage, totalItems);

        let paginationInfo = `<div class="pagination-info">Showing ${startItem} to ${endItem} of ${totalItems} students</div>`;
        let buttonsGroupHtml = '<div class="pagination-buttons">';
        
        buttonsGroupHtml += `<button class="pagination-btn" id="p-prev" ${state.currentPage === 1 ? 'disabled' : ''}>Previous</button>`;
        
        for (let i = 1; i <= totalPages; i++) {
            buttonsGroupHtml += `<button class="pagination-btn ${state.currentPage === i ? 'active' : ''}" data-page="${i}">${i}</button>`;
        }
        
        buttonsGroupHtml += `<button class="pagination-btn" id="p-next" ${state.currentPage >= totalPages ? 'disabled' : ''}>Next</button></div>`;
        
        container.innerHTML = paginationInfo + buttonsGroupHtml;
    }

    // INTERFACE EVENT ATTRIBUTE LISTENER HOOKS
    function setupEventListeners() {
        // Filters Binding
        document.getElementById('filter-date').addEventListener('change', (e) => {
            state.selectedDate = e.target.value;
            processAttendanceInitialization();
            resetPageAndRender();
        });

        document.getElementById('filter-class').addEventListener('change', (e) => {
            state.selectedClass = e.target.value;
            resetPageAndRender();
        });

        document.getElementById('filter-status').addEventListener('change', (e) => {
            state.selectedStatus = e.target.value;
            resetPageAndRender();
        });

        document.getElementById('search-query').addEventListener('input', (e) => {
            state.searchQuery = e.target.value;
            resetPageAndRender();
        });

        // Table Event Delegation (Status Change Buttons & Modals Action Triggering)
        document.getElementById('attendance-table-body').addEventListener('click', (e) => {
            const targetBtn = e.target.closest('button');
            if (!targetBtn) return;

            const studentId = parseInt(targetBtn.getAttribute('data-id'));
            const student = state.students.find(s => s.id === studentId);

            if (targetBtn.classList.contains('attendance-btn')) {
                const newStatus = targetBtn.getAttribute('data-status');
                state.attendanceData[`${state.selectedDate}-${studentId}`] = newStatus;
                triggerDebouncedAutoSave();
                render();
            } else {
                const action = targetBtn.getAttribute('data-action');
                if (action === 'note') openNotesModal(student);
                if (action === 'history') openHistoryModal(student);
            }
        });

        // Bulk Actions Configuration
        document.getElementById('btn-all-present').addEventListener('click', () => {
            const filtered = getFilteredStudents();
            filtered.forEach(s => state.attendanceData[`${state.selectedDate}-${s.id}`] = 'present');
            triggerDebouncedAutoSave();
            render();
            showToast(`Marked ${filtered.length} students as Present`, 'success');
        });

        document.getElementById('btn-all-absent').addEventListener('click', () => {
            const filtered = getFilteredStudents();
            filtered.forEach(s => state.attendanceData[`${state.selectedDate}-${s.id}`] = 'absent');
            triggerDebouncedAutoSave();
            render();
            showToast(`Marked ${filtered.length} students as Absent`, 'warning');
        });

        // Save & Export Operations Hooks
        document.getElementById('btn-manual-save').addEventListener('click', () => {
            localStorage.setItem('attendanceData', JSON.stringify(state.attendanceData));
            if(state.saveTimeoutRef) clearTimeout(state.saveTimeoutRef);
            state.unsavedChanges = false;
            document.getElementById('unsaved-indicator').style.display = 'none';
            showToast('Attendance saved successfully!', 'success');
        });

        document.getElementById('btn-export-csv').addEventListener('click', () => {
            const filtered = getFilteredStudents();
            if(filtered.length === 0) return;

            const exportData = filtered.map(student => ({
                'Roll No': student.rollNo,
                'Name': student.name,
                'Class': student.class,
                'Date': state.selectedDate,
                'Status': state.attendanceData[`${state.selectedDate}-${student.id}`] || 'present',
                'Parent Contact': student.parentContact
            }));

            const csvContent = [
                Object.keys(exportData[0]).join(','),
                ...exportData.map(row => Object.values(row).map(v => `"${v}"`).join(','))
            ].join('\n');

            const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `attendance_${state.selectedDate}_${state.selectedClass}.csv`;
            a.click();
            URL.revokeObjectURL(url);
            showToast('Attendance exported successfully!', 'success');
        });

        // Pagination Click Events Handling Container Delegation
        document.getElementById('pagination-container').addEventListener('click', (e) => {
            if (!e.target.classList.contains('pagination-btn') || e.target.disabled) return;
            
            if (e.target.id === 'p-prev') {
                state.currentPage = Math.max(1, state.currentPage - 1);
            } else if (e.target.id === 'p-next') {
                const totalPages = Math.ceil(getFilteredStudents().length / state.itemsPerPage);
                state.currentPage = Math.min(totalPages, state.currentPage + 1);
            } else {
                state.currentPage = parseInt(e.target.getAttribute('data-page'));
            }
            render();
        });

        // Modals Structural Listeners Configuration
        document.getElementById('close-notes-modal').addEventListener('click', () => toggleModal('notes-modal', false));
        document.getElementById('cancel-notes-modal').addEventListener('click', () => toggleModal('notes-modal', false));
        document.getElementById('close-history-modal').addEventListener('click', () => toggleModal('history-modal', false));
        document.getElementById('close-history-modal-btn').addEventListener('click', () => toggleModal('history-modal', false));

        document.getElementById('btn-save-note').addEventListener('click', () => {
            if (state.activeStudent) {
                const noteKey = `note-${state.selectedDate}-${state.activeStudent.id}`;
                const txt = document.getElementById('note-text').value;
                localStorage.setItem(noteKey, txt);
                toggleModal('notes-modal', false);
                showToast('Note saved successfully!', 'success');
            }
        });

        document.getElementById('btn-close-toast').addEventListener('click', () => {
            document.getElementById('toast-container').style.display = 'none';
        });
    }

    function resetPageAndRender() {
        state.currentPage = 1;
        render();
    }

    // MODALS ENGINE WINDOW OPERATIONS
    function toggleModal(modalId, flagValue) {
        document.getElementById(modalId).style.display = flagValue ? 'flex' : 'none';
    }

    function openNotesModal(student) {
        state.activeStudent = student;
        document.getElementById('notes-modal-title').innerText = `📝 Add Note for ${student.name}`;
        document.getElementById('note-roll').innerText = student.rollNo;
        document.getElementById('note-class').innerText = student.class;
        document.getElementById('note-date').innerText = state.selectedDate;
        
        const noteKey = `note-${state.selectedDate}-${student.id}`;
        document.getElementById('note-text').value = localStorage.getItem(noteKey) || '';
        toggleModal('notes-modal', true);
    }

    function openHistoryModal(student) {
        document.getElementById('history-modal-title').innerText = `📊 Attendance History - ${student.name}`;
        document.getElementById('history-roll').innerText = student.rollNo;
        document.getElementById('history-class').innerText = student.class;

        const container = document.getElementById('history-items-container');
        container.innerHTML = '';

        const historyRecords = [];
        const today = new Date();

        for (let i = 0; i < 30; i++) {
            const loopDate = new Date(today);
            loopDate.setDate(loopDate.getDate() - i);
            const dateStr = loopDate.toISOString().split('T')[0];
            const key = `${dateStr}-${student.id}`;
            const status = state.attendanceData[key];

            if (status) {
                historyRecords.push({
                    date: dateStr,
                    status: status,
                    dayName: loopDate.toLocaleDateString('en-US', { weekday: 'short' })
                });
            }
        }

        if (historyRecords.length === 0) {
            container.innerHTML = '<div class="no-history"><p>No attendance history found for this student.</p></div>';
        } else {
            historyRecords.forEach(record => {
                const config = statusConfig[record.status];
                const item = document.createElement('div');
                item.className = 'history-item';
                item.innerHTML = `
                    <div class="history-date">
                        <span class="history-day">${record.dayName}</span>
                        <span class="history-date-text">${record.date}</span>
                    </div>
                    <div class="history-status" style="background-color: ${config.bg}; color: ${config.color};">
                        ${config.icon} ${config.label}
                    </div>
                `;
                container.appendChild(item);
            });
        }
        toggleModal('history-modal', true);
    }

    // TOAST SYSTEM RENDERING CORE ENGINE
    function showToast(message, type = 'success') {
        const toast = document.getElementById('toast-container');
        const iconEl = document.getElementById('toast-icon');
        const msgEl = document.getElementById('toast-message');

        toast.className = `toast-notification toast-${type}`;
        msgEl.innerText = message;

        const iconsMap = { success: '✓', error: '✕', warning: '⚠', info: 'ℹ' };
        iconEl.innerText = iconsMap[type] || 'ℹ';

        toast.style.display = 'flex';
        
        setTimeout(() => {
            toast.style.display = 'none';
        }, 3000);
    }
});