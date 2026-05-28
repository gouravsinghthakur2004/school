// Local cache state tracking
let localStudentsCache = [];
let activeStudentId = null;
let currentActivePage = 1;

document.addEventListener('DOMContentLoaded', () => {
    loadStudentsTable();

    // Event hooks replacing React hooks array configurations
    document.getElementById('search-input').addEventListener('input', () => { currentActivePage = 1; loadStudentsTable(); });
    document.getElementById('class-filter').addEventListener('change', () => { currentActivePage = 1; loadStudentsTable(); });
    document.getElementById('section-filter').addEventListener('change', () => { currentActivePage = 1; loadStudentsTable(); });

    // Handle structural updates submission
    document.getElementById('edit-student-form').addEventListener('submit', handleEditFormSubmit);
    document.getElementById('confirm-delete-btn').addEventListener('click', executeConfirmedDelete);
});

async function loadStudentsTable() {
    const search = document.getElementById('search-input').value;
    const classFilter = document.getElementById('class-filter').value;
    const sectionFilter = document.getElementById('section-filter').value;

    const queryParams = new URLSearchParams({
        search: search,
        class: classFilter,
        section: sectionFilter,
        page: currentActivePage
    });

    try {
        const response = await fetch(`${BASE_URL}/students/fetch?${queryParams.toString()}`);
        const data = await response.json();

        localStudentsCache = data.students;
        renderTableRows(data.students);
        updateDashboardStats(data.stats);
        renderPagination(data.pagination);
    } catch (error) {
        console.error("Error connecting payload configuration properties structure:", error);
    }
}

function renderTableRows(students) {
    const tbody = document.getElementById('students-table-body');
    tbody.innerHTML = '';

    if(students.length === 0) {
        tbody.innerHTML = `<tr><td colspan="6" style="text-align:center; padding:2rem;">No students found matching current filters.</td></tr>`;
        return;
    }

    students.forEach(student => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>
                <div class="student-info">
                    <div class="student-avatar">${student.avatar}</div>
                    <div>
                        <div class="student-name">${student.name}</div>
                        <div class="student-email">${student.email}</div>
                    </div>
                </div>
            </td>
            <td>${student.rollNo}</td>
            <td>${student.class}</td>
            <td>${student.section}</td>
            <td>
                <span class="status-badge status-${student.status}">
                    ${student.status.charAt(0).toUpperCase() + student.status.slice(1)}
                </span>
            </td>
            <td>
                <div class="action-buttons">
                    <button class="btn-icon btn-view" onclick="openViewModal(${student.id})">👁️</button>
                    <button class="btn-icon btn-edit" onclick="openEditModal(${student.id})">✏️</button>
                    <button class="btn-icon btn-delete" onclick="openDeleteModal(${student.id}, '${student.name.replace(/'/g, "\\'")}')">🗑️</button>
                </div>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

function updateDashboardStats(stats) {
    document.getElementById('stat-total').innerText = stats.total;
    document.getElementById('stat-active').innerText = stats.active;
    document.getElementById('stat-inactive').innerText = stats.inactive;
    document.getElementById('stat-class10').innerText = stats.class10;
}

function renderPagination(meta) {
    const container = document.getElementById('pagination-container');
    container.innerHTML = '';

    if (meta.totalPages <= 1) return;

    const infoDiv = document.createElement('div');
    infoDiv.className = 'pagination-info';
    infoDiv.innerText = `Showing ${meta.startItem} to ${meta.endItem} of ${meta.totalItems} students`;
    container.appendChild(infoDiv);

    const buttonsDiv = document.createElement('div');
    buttonsDiv.className = 'pagination-buttons';

    // Previous Button
    const prevBtn = document.createElement('button');
    prevBtn.className = 'pagination-btn';
    prevBtn.innerText = 'Previous';
    prevBtn.disabled = meta.currentPage === 1;
    prevBtn.onclick = () => { currentActivePage--; loadStudentsTable(); };
    buttonsDiv.appendChild(prevBtn);

    // Page Number Buttons Loop logic matching calculation array metrics configuration
    for (let i = 1; i <= meta.totalPages; i++) {
        const pageBtn = document.createElement('button');
        pageBtn.className = `pagination-btn ${meta.currentPage === i ? 'active' : ''}`;
        pageBtn.innerText = i;
        pageBtn.onclick = () => { currentActivePage = i; loadStudentsTable(); };
        buttonsDiv.appendChild(pageBtn);
    }

    // Next Button
    const nextBtn = document.createElement('button');
    nextBtn.className = 'pagination-btn';
    nextBtn.innerText = 'Next';
    nextBtn.disabled = meta.currentPage === meta.totalPages;
    nextBtn.onclick = () => { currentActivePage++; loadStudentsTable(); };
    buttonsDiv.appendChild(nextBtn);

    container.appendChild(buttonsDiv);
}

// Modal Operation Trigger Context Handlers
function openViewModal(id) {
    const student = localStudentsCache.find(s => s.id == id);
    if (!student) return;

    const viewBody = document.getElementById('view-modal-body');
    viewBody.innerHTML = `
        <div class="student-profile-header">
            <div class="student-profile-avatar">${student.avatar}</div>
            <div class="student-profile-info">
                <h4>${student.name}</h4>
                <p>${student.email}</p>
                <span class="status-badge status-${student.status}">${student.status}</span>
            </div>
        </div>
        <div class="student-details-grid">
            <div class="detail-item"><span class="detail-label">Roll Number</span><span class="detail-value">${student.rollNo}</span></div>
            <div class="detail-item"><span class="detail-label">Class</span><span class="detail-value">${student.class}</span></div>
            <div class="detail-item"><span class="detail-label">Section</span><span class="detail-value">${student.section}</span></div>
            <div class="detail-item"><span class="detail-label">Phone</span><span class="detail-value">${student.phone}</span></div>
            <div class="detail-item"><span class="detail-label">Date of Birth</span><span class="detail-value">${student.dob}</span></div>
            <div class="detail-item"><span class="detail-label">Gender</span><span class="detail-value">${student.gender}</span></div>
            <div class="detail-item"><span class="detail-label">Blood Group</span><span class="detail-value">${student.bloodGroup}</span></div>
            <div class="detail-item"><span class="detail-label">Parent Name</span><span class="detail-value">${student.parentName}</span></div>
            <div class="detail-item"><span class="detail-label">Parent Phone</span><span class="detail-value">${student.parentPhone}</span></div>
            <div class="detail-item full-width"><span class="detail-label">Address</span><span class="detail-value">${student.address}</span></div>
        </div>
    `;
    showModal('viewModal');
}

function openEditModal(id) {
    const student = localStudentsCache.find(s => s.id == id);
    if (!student) return;

    document.getElementById('edit-id').value = student.id;
    document.getElementById('edit-name').value = student.name;
    document.getElementById('edit-email').value = student.email;
    document.getElementById('edit-rollNo').value = student.rollNo;
    document.getElementById('edit-class').value = student.class;
    document.getElementById('edit-section').value = student.section;
    document.getElementById('edit-status').value = student.status;
    document.getElementById('edit-phone').value = student.phone;
    document.getElementById('edit-dob').value = student.dob;
    document.getElementById('edit-gender').value = student.gender;
    document.getElementById('edit-bloodGroup').value = student.bloodGroup;
    document.getElementById('edit-parentName').value = student.parentName;
    document.getElementById('edit-parentPhone').value = student.parentPhone;
    document.getElementById('edit-address').value = student.address;

    showModal('editModal');
}

async function handleEditFormSubmit(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const formObj = Object.fromEntries(formData.entries());

    try {
        const response = await fetch(`${BASE_URL}/students/update`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(formObj)
        });
        const result = await response.json();
        if(result.status === 'success') {
            closeModal('editModal');
            loadStudentsTable();
            triggerToast(result.message, 'success');
        }
    } catch (err) {
        console.error("Save modification errors:", err);
    }
}

function openDeleteModal(id, name) {
    activeStudentId = id;
    document.getElementById('delete-student-name').innerText = name;
    showModal('deleteModal');
}

async function executeConfirmedDelete() {
    if (!activeStudentId) return;
    try {
        const response = await fetch(`${BASE_URL}/students/delete`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ id: activeStudentId })
        });
        const result = await response.json();
        if(result.status === 'success') {
            closeModal('deleteModal');
            loadStudentsTable();
            triggerToast(result.message, 'success');
        }
    } catch (err) {
        console.error("Execution removal context handling logic exceptions:", err);
    }
}

// Visibility Context Helpers
function showModal(id) { document.getElementById(id).classList.remove('display-none'); }
function closeModal(id) { document.getElementById(id).classList.add('display-none'); }

function triggerToast(msg, type = 'success') {
    const toast = document.getElementById('toast-notification');
    const msgElement = document.getElementById('toast-message');
    const iconElement = document.getElementById('toast-icon');

    const icons = { success: '✓', error: '✕', warning: '⚠', info: 'ℹ' };
    iconElement.innerText = icons[type] || '✓';
    msgElement.innerText = msg;
    
    toast.className = `toast-notification toast-${type}`;
    setTimeout(() => { toast.className = 'toast-notification display-none'; }, 3000);
}