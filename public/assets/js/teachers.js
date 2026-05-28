// Application State Engine
let teachersState = [];
let filteredTeachers = [];
let currentPage = 1;
const itemsPerPage = 5;
let currentSelectedTeacherId = null;

// Event Bindings Initialization
document.addEventListener("DOMContentLoaded", () => {
    loadTeachersData();

    // Event listeners capturing structural input states mapping functional filter arrays
    document.getElementById('search-term').addEventListener('input', applyFiltersAndRender);
    document.getElementById('filter-department').addEventListener('change', applyFiltersAndRender);
    document.getElementById('filter-designation').addEventListener('change', applyFiltersAndRender);
    document.getElementById('filter-status').addEventListener('change', applyFiltersAndRender);
    document.getElementById('btn-reset').addEventListener('click', resetFilters);

    // Form interception payload upload engine
    document.getElementById('edit-teacher-form').addEventListener('submit', handleSaveEdit);
});

// Load original data from API or localStorage backup mirror pattern
function loadTeachersData() {
    const localSaved = localStorage.getItem('teachersData');
    if (localSaved) {
        teachersState = JSON.parse(localSaved);
        applyFiltersAndRender();
    } else {
        // Fetch initialization pattern matching backend controller JSON route hook
        fetch(API_BASE_URL)
            .then(res => res.json())
            .then(data => {
                teachersState = data;
                saveToLocalStorage();
                applyFiltersAndRender();
            })
            .catch(err => console.error("Error standardizing array stream payload fetch mapping:", err));
    }
}

function saveToLocalStorage() {
    localStorage.setItem('teachersData', JSON.stringify(teachersState));
}

// Processing array streams matching original React analytical state metrics
function applyFiltersAndRender() {
    const searchVal = document.getElementById('search-term').value.toLowerCase();
    const deptVal = document.getElementById('filter-department').value;
    const desgVal = document.getElementById('filter-designation').value;
    const statusVal = document.getElementById('filter-status').value;

    // Condition control layer mapping visual dynamic state metrics configurations
    if(searchVal || deptVal || desgVal || statusVal) {
        document.getElementById('reset-btn-container').style.display = 'block';
    } else {
        document.getElementById('reset-btn-container').style.display = 'none';
    }

    filteredTeachers = teachersState.filter(t => {
        const matchSearch = t.name.toLowerCase().includes(searchVal) || 
                            t.email.toLowerCase().includes(searchVal) || 
                            t.employeeId.toLowerCase().includes(searchVal);
        const matchDept = !deptVal || t.department === deptVal;
        const matchDesg = !desgVal || t.designation === desgVal;
        const matchStatus = !statusVal || t.status === statusVal;

        return matchSearch && matchDept && matchDesg && matchStatus;
    });

    renderStats();
    renderTable();
}

function renderStats() {
    document.getElementById('stat-total').innerText = teachersState.length;
    document.getElementById('stat-active').innerText = teachersState.filter(t => t.status === 'active').length;
    document.getElementById('stat-leave').innerText = teachersState.filter(t => t.status === 'on-leave').length;
    document.getElementById('stat-inactive').innerText = teachersState.filter(t => t.status === 'inactive').length;
}

function renderTable() {
    const tbody = document.getElementById('teachers-table-body');
    tbody.innerHTML = '';

    const totalPages = Math.ceil(filteredTeachers.length / itemsPerPage);
    if(currentPage > totalPages && totalPages > 0) currentPage = totalPages;

    const start = (currentPage - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    const itemsToDisplay = filteredTeachers.slice(start, end);

    if (itemsToDisplay.length === 0) {
        tbody.innerHTML = `<tr><td colspan="9" class="empty-state-row"><div class="empty-state">No teachers found</div></td></tr>`;
        renderPagination(0, 0);
        return;
    }

    itemsToDisplay.forEach(teacher => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>
                <div class="teacher-info">
                    <div class="teacher-avatar">${teacher.avatar}</div>
                    <div>
                        <div class="teacher-name">${teacher.name}</div>
                        <div class="teacher-email">${teacher.email}</div>
                    </div>
                </div>
            </td>
            <td>${teacher.employeeId}</td>
            <td>${teacher.department}</td>
            <td>${teacher.designation}</td>
            <td>${teacher.qualification}</td>
            <td>${teacher.experience}</td>
            <td>${teacher.contact}</td>
            <td><span class="status-badge status-${teacher.status}">${teacher.status}</span></td>
            <td>
                <div class="action-buttons">
                    <button class="btn-icon btn-view" onclick="openViewModal(${teacher.id})">👁️</button>
                    <button class="btn-icon btn-edit" onclick="openEditModal(${teacher.id})">✏️</button>
                    <button class="btn-icon btn-delete" onclick="openDeleteModal(${teacher.id})">🗑️</button>
                </div>
            </td>
        `;
        tbody.appendChild(tr);
    });

    renderPagination(filteredTeachers.length, totalPages);
}

// Pagination dynamic interface calculations logic loop
function renderPagination(totalItems, totalPages) {
    const infoContainer = document.getElementById('pagination-info');
    const buttonsContainer = document.getElementById('pagination-buttons');
    
    if(totalItems === 0) {
        infoContainer.innerText = '';
        buttonsContainer.innerHTML = '';
        return;
    }

    const startNum = (currentPage - 1) * itemsPerPage + 1;
    const endNum = Math.min(currentPage * itemsPerPage, totalItems);
    infoContainer.innerText = `Showing ${startNum} to ${endNum} of ${totalItems} teachers`;

    buttonsContainer.innerHTML = '';
    
    let prevBtn = document.createElement('button');
    prevBtn.className = 'pagination-btn';
    prevBtn.innerText = 'Previous';
    prevBtn.disabled = currentPage === 1;
    prevBtn.onclick = () => { currentPage--; applyFiltersAndRender(); };
    buttonsContainer.appendChild(prevBtn);

    for(let i=1; i<=totalPages; i++) {
        let pageBtn = document.createElement('button');
        pageBtn.className = `pagination-btn ${currentPage === i ? 'active' : ''}`;
        pageBtn.innerText = i;
        pageBtn.onclick = () => { currentPage = i; applyFiltersAndRender(); };
        buttonsContainer.appendChild(pageBtn);
    }

    let nextBtn = document.createElement('button');
    nextBtn.className = 'pagination-btn';
    nextBtn.innerText = 'Next';
    nextBtn.disabled = currentPage === totalPages;
    nextBtn.onclick = () => { currentPage++; applyFiltersAndRender(); };
    buttonsContainer.appendChild(nextBtn);
}

// Modal View Engine Methods mapping template structural contexts
function openViewModal(id) {
    const teacher = teachersState.find(t => t.id === id);
    if(!teacher) return;

    const modalBody = document.getElementById('view-modal-body');
    modalBody.innerHTML = `
        <div class="teacher-profile-header">
            <div class="teacher-profile-avatar">${teacher.avatar}</div>
            <div class="teacher-profile-info">
                <h4>${teacher.name}</h4>
                <p>${teacher.email}</p>
                <span class="status-badge status-${teacher.status}">${teacher.status}</span>
            </div>
        </div>
        <div class="teacher-details-grid" style="display:grid; grid-template-columns: 1fr 1fr; gap:10px; margin-top:15px;">
            <div><strong>Employee ID:</strong> ${teacher.employeeId}</div>
            <div><strong>Department:</strong> ${teacher.department}</div>
            <div><strong>Designation:</strong> ${teacher.designation}</div>
            <div><strong>Qualification:</strong> ${teacher.qualification}</div>
            <div><strong>Experience:</strong> ${teacher.experience}</div>
            <div><strong>Contact:</strong> ${teacher.contact}</div>
        </div>
    `;
    document.getElementById('view-modal').style.display = 'flex';
}

function openEditModal(id) {
    const teacher = teachersState.find(t => t.id === id);
    if(!teacher) return;

    document.getElementById('edit-id').value = teacher.id;
    document.getElementById('edit-name').value = teacher.name;
    document.getElementById('edit-email').value = teacher.email;
    document.getElementById('edit-empId').value = teacher.employeeId;
    document.getElementById('edit-dept').value = teacher.department;
    document.getElementById('edit-desg').value = teacher.designation;
    document.getElementById('edit-qual').value = teacher.qualification;
    document.getElementById('edit-exp').value = teacher.experience;
    document.getElementById('edit-contact').value = teacher.contact;
    document.getElementById('edit-status').value = teacher.status;

    document.getElementById('edit-modal').style.display = 'flex';
}

function handleSaveEdit(e) {
    e.preventDefault();
    const id = parseInt(document.getElementById('edit-id').value);
    
    // Mutation optimization mapping internal arrays matrix indices
    teachersState = teachersState.map(t => {
        if(t.id === id) {
            return {
                ...t,
                name: document.getElementById('edit-name').value,
                email: document.getElementById('edit-email').value,
                employeeId: document.getElementById('edit-empId').value,
                department: document.getElementById('edit-dept').value,
                designation: document.getElementById('edit-desg').value,
                qualification: document.getElementById('edit-qual').value,
                experience: document.getElementById('edit-exp').value,
                contact: document.getElementById('edit-contact').value,
                status: document.getElementById('edit-status').value
            };
        }
        return t;
    });

    saveToLocalStorage();
    applyFiltersAndRender();
    closeModal('edit-modal');
    showToastMessage('Teacher updated successfully!', 'success');
}

function openDeleteModal(id) {
    currentSelectedTeacherId = id;
    const teacher = teachersState.find(t => t.id === id);
    document.getElementById('delete-teacher-name').innerText = teacher.name;
    
    document.getElementById('confirm-delete-btn').onclick = () => {
        teachersState = teachersState.filter(t => t.id !== currentSelectedTeacherId);
        saveToLocalStorage();
        applyFiltersAndRender();
        closeModal('delete-modal');
        showToastMessage('Teacher deleted successfully!', 'success');
    };
    
    document.getElementById('delete-modal').style.display = 'flex';
}

function closeModal(id) {
    document.getElementById(id).style.display = 'none';
}

function resetFilters() {
    document.getElementById('search-term').value = '';
    document.getElementById('filter-department').value = '';
    document.getElementById('filter-designation').value = '';
    document.getElementById('filter-status').value = '';
    currentPage = 1;
    applyFiltersAndRender();
}

// Toast System Notification Components mapping actions dynamically
function showToastMessage(message, type = 'success') {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = `toast-notification toast-${type}`;
    toast.innerHTML = `
        <span class="toast-message">${message}</span>
        <button class="toast-close" onclick="this.parentElement.remove()">×</button>
    `;
    container.appendChild(toast);
    setTimeout(() => { toast.remove(); }, 3000);
}