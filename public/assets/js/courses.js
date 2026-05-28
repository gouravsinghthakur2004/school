// Modal Visibility Handlers
function openModal(id) { document.getElementById(id).style.display = 'flex'; }
function closeModal(id) { document.getElementById(id).style.display = 'none'; }

// Toast Alert System
function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    const msgContainer = document.getElementById('toastMessage');
    msgContainer.textContent = message;
    toast.className = `toast-notification toast-${type} show`;
    setTimeout(() => { toast.classList.remove('show'); }, 3000);
}

// Fetch and Render Single View Data via AJAX
async function openViewModal(id) {
    try {
        // Show loading state
        document.getElementById('viewModalBody').innerHTML = '<div class="loading-spinner" style="text-align:center;padding:2rem;">Loading...</div>';
        openModal('viewModal');

        const response = await fetch(`${baseUrl}/courses/getCourse/${id}`);
        if (!response.ok) throw new Error('Course not found');
        const course = await response.json();

        // Get level color for badge
        const levelColors = {
            'Beginner': '#10B981',
            'Intermediate': '#F59E0B',
            'Advanced': '#EF4444',
            'All Levels': '#8B5CF6'
        };
        const levelColor = levelColors[course.level] || '#6B7280';

        // Get status badge class
        const statusClasses = {
            'active': 'status-active',
            'inactive': 'status-inactive',
            'on-leave': 'status-on-leave'
        };
        const statusClass = statusClasses[course.status] || '';
        const statusLabel = course.status === 'on-leave' ? 'On Leave' :
                            course.status.charAt(0).toUpperCase() + course.status.slice(1);

        // Create safe HTML structure first
        const modalBody = document.getElementById('viewModalBody');
        modalBody.innerHTML = `
            <div class="course-profile-header">
                <div class="course-profile-icon">📖</div>
                <div class="course-profile-info">
                    <h4 class="course-name-display"></h4>
                    <p class="course-code-display"></p>
                    <span class="status-badge ${statusClass} status-display"></span>
                </div>
            </div>
            <div class="course-details-grid">
                <div class="detail-item"><span class="detail-label">Course Code</span><span class="detail-value code-display"></span></div>
                <div class="detail-item"><span class="detail-label">Department</span><span class="detail-value department-display"></span></div>
                <div class="detail-item"><span class="detail-label">Instructor</span><span class="detail-value instructor-display"></span></div>
                <div class="detail-item"><span class="detail-label">Level</span><span class="detail-value level-display"></span></div>
                <div class="detail-item"><span class="detail-label">Credits</span><span class="detail-value credits-display"></span></div>
                <div class="detail-item"><span class="detail-label">Duration</span><span class="detail-value duration-display"></span></div>
                <div class="detail-item"><span class="detail-label">Students Enrolled</span><span class="detail-value students-display"></span></div>
                <div class="detail-item"><span class="detail-label">Status</span><span class="detail-value status-value-display"></span></div>
                <div class="detail-item full-width"><span class="detail-label">Description</span><span class="detail-value description-display"></span></div>
            </div>
        `;

        // Safely set text content for user data
        modalBody.querySelector('.course-name-display').textContent = course.name;
        modalBody.querySelector('.course-code-display').textContent = course.code;
        modalBody.querySelector('.status-display').textContent = statusLabel;
        modalBody.querySelector('.code-display').textContent = course.code;
        modalBody.querySelector('.department-display').textContent = course.department;
        modalBody.querySelector('.instructor-display').textContent = course.instructor;
        modalBody.querySelector('.credits-display').textContent = course.credits;
        modalBody.querySelector('.duration-display').textContent = course.duration;
        modalBody.querySelector('.students-display').textContent = course.students;
        modalBody.querySelector('.status-value-display').textContent = statusLabel;
        modalBody.querySelector('.description-display').textContent = course.description;

        // Handle level badge separately (safe HTML structure)
        const levelBadge = modalBody.querySelector('.level-display');
        levelBadge.innerHTML = `<span class="level-badge" style="background: ${levelColor}20; color: ${levelColor}">${course.level}</span>`;
    } catch (error) {
        closeModal('viewModal');
        showToast('Failed to load course details', 'error');
        console.error(error);
    }
}

// Load dataset directly into form bindings
async function openEditModal(id) {
    const response = await fetch(`${baseUrl}/courses/getCourse/${id}`);
    const course = await response.json();
    
    document.getElementById('edit_id').value = course.id;
    document.getElementById('edit_code').value = course.code;
    document.getElementById('edit_name').value = course.name;
    document.getElementById('edit_department').value = course.department;
    document.getElementById('edit_instructor').value = course.instructor;
    document.getElementById('edit_credits').value = course.credits;
    document.getElementById('edit_duration').value = course.duration;
    document.getElementById('edit_students').value = course.students;
    document.getElementById('edit_status').value = course.status;
    document.getElementById('edit_description').value = course.description;
    
    openModal('editModal');
}

// Submit via Async POST Request
async function submitEditForm(event) {
    event.preventDefault();
    const form = document.getElementById('editForm');
    const formData = new FormData(form);
    const id = document.getElementById('edit_id').value;

    const response = await fetch(`${baseUrl}/courses/update/${id}`, {
        method: 'POST',
        body: formData
    });
    const result = await response.json();
    
    if(result.success) {
        closeModal('editModal');
        showToast(result.message, 'success');
        setTimeout(() => location.reload(), 1000); // Reload row details seamlessly
    } else {
        showToast(result.message, 'error');
    }
}

// Attach Action Hooks dynamically to Deletion confirmation
function openDeleteModal(id) {
    openModal('deleteModal');
    document.getElementById('confirmDeleteBtn').onclick = async function() {
        const response = await fetch(`${baseUrl}/courses/delete/${id}`, { method: 'POST' });
        const result = await response.json();
        if(result.success) {
            closeModal('deleteModal');
            document.getElementById(`row-${id}`).remove();
            showToast(result.message, 'success');
        } else {
            showToast(result.message, 'error');
        }
    };
}