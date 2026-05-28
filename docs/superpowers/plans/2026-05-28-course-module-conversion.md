# Course Module Conversion Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Convert React Course Module into CodeIgniter views with enhanced UI/UX matching React design patterns while maintaining session-based data persistence.

**Architecture:** Direct View Enhancement - Update existing view files with React-inspired UI components (detailed modals, enhanced forms, improved styling) without changing controller logic or data persistence approach.

**Tech Stack:** CodeIgniter 4, PHP 8+, CSS3 (with CSS variables), Vanilla JavaScript, Session-based storage

---

## File Structure

### Files to Create (None - all exist)
No new files need to be created. All necessary CSS and JS files already exist from prior implementation.

### Files to Modify

**View Files:**
- `app/Views/courses_view.php` - Add detailed view modal, enhance edit/delete modals, add empty state
- `app/Views/course_registration.php` - Organize form into sections, add icon selection grid

**CSS Files:**
- `public/assets/css/courses.css` - Add course icon styles, modal enhancements, empty state
- `public/assets/css/course_registration.css` - Enhance form sections, improve icon selection

**JS Files:**
- `public/assets/js/courses.js` - Enhance view modal HTML generation, add empty state handling
- `public/assets/js/course_registration.js` - Convert from localStorage to form POST submission

### Files Unchanged
- `app/Controllers/Courses.php` - Existing session-based logic works as-is
- `app/Controllers/CourseController.php` - Existing store method works as-is
- `app/Views/layouts/dashboard_layout.php` - No changes needed
- `public/assets/css/theme.css` - No changes needed

---

## Task 1: Enhance Course List View - Add Detailed View Modal

**Files:**
- Modify: `app/Views/courses_view.php:148-152`
- Modify: `public/assets/js/courses.js:19-30`
- Modify: `public/assets/css/courses.css:42-62`

- [ ] **Step 1: Update view modal body structure in courses_view.php**

Replace the existing view modal body with enhanced profile header and details grid:

```php
<div id="viewModal" class="modal-overlay">
    <div class="modal-content modal-large">
        <div class="modal-header">
            <h3>👁️ Course Details</h3>
            <button class="modal-close" onclick="closeModal('viewModal')">✕</button>
        </div>
        <div class="modal-body" id="viewModalBody">
            <!-- Content populated by JavaScript -->
        </div>
        <div class="modal-footer">
            <button class="btn-modal btn-cancel" onclick="closeModal('viewModal')">Close</button>
        </div>
    </div>
</div>
```

- [ ] **Step 2: Update openViewModal function to generate profile header and details grid**

Replace the `openViewModal` function in courses.js:

```javascript
async function openViewModal(id) {
    const response = await fetch(`${baseUrl}/courses/getCourse/${id}`);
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
    
    document.getElementById('viewModalBody').innerHTML = `
        <div class="course-profile-header">
            <div class="course-profile-icon">📖</div>
            <div class="course-profile-info">
                <h4>${course.name}</h4>
                <p>${course.code}</p>
                <span class="status-badge ${statusClass}">${statusLabel}</span>
            </div>
        </div>
        <div class="course-details-grid">
            <div class="detail-item">
                <span class="detail-label">Course Code</span>
                <span class="detail-value">${course.code}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Department</span>
                <span class="detail-value">${course.department}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Instructor</span>
                <span class="detail-value">${course.instructor}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Level</span>
                <span class="detail-value">
                    <span class="level-badge" style="background: ${levelColor}20; color: ${levelColor}">
                        ${course.level}
                    </span>
                </span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Credits</span>
                <span class="detail-value">${course.credits}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Duration</span>
                <span class="detail-value">${course.duration}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Students Enrolled</span>
                <span class="detail-value">${course.students}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Status</span>
                <span class="detail-value">${statusLabel}</span>
            </div>
            <div class="detail-item full-width">
                <span class="detail-label">Description</span>
                <span class="detail-value">${course.description}</span>
            </div>
        </div>
    `;
    openModal('viewModal');
}
```

- [ ] **Step 3: Add CSS for profile header and details grid**

Add to courses.css after the existing modal styles:

```css
/* View Modal - Profile Header */
.course-profile-header {
    display: flex;
    align-items: center;
    gap: 1.5rem;
    padding-bottom: 1.5rem;
    border-bottom: 1px solid var(--color-beige, #eee);
    margin-bottom: 1.5rem;
}

.course-profile-icon {
    width: 80px;
    height: 80px;
    border-radius: 50%;
    background: linear-gradient(135deg, var(--color-accent, #C9B8E8) 0%, var(--color-secondary, #7DB4D9) 100%);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 2.5rem;
    flex-shrink: 0;
}

.course-profile-info h4 {
    margin: 0 0 0.5rem 0;
    font-size: 1.5rem;
    color: var(--color-text, #2d3748);
}

.course-profile-info p {
    margin: 0 0 0.75rem 0;
    color: var(--color-text-light, #666);
    font-size: 1rem;
}

/* View Modal - Details Grid */
.course-details-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 1rem;
}

.detail-item {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
}

.detail-item.full-width {
    grid-column: 1 / -1;
}

.detail-label {
    font-size: 0.75rem;
    font-weight: 600;
    color: var(--color-text-light, #666);
    text-transform: uppercase;
    letter-spacing: 0.05em;
}

.detail-value {
    font-size: 0.9375rem;
    color: var(--color-text, #2d3748);
    font-weight: 500;
}

.modal-footer {
    display: flex;
    justify-content: flex-end;
    gap: 1rem;
    padding: 1rem 2rem;
    border-top: 1px solid var(--color-beige, #eee);
}

.btn-modal {
    padding: 0.75rem 1.5rem;
    border-radius: 8px;
    font-size: 0.875rem;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.2s ease;
    border: none;
}

.btn-modal.btn-cancel {
    background: var(--color-off-white, #f8f9fa);
    color: var(--color-text, #2d3748);
}

.btn-modal.btn-cancel:hover {
    background: var(--color-beige, #f5f0e6);
}
```

- [ ] **Step 4: Test view modal in browser**

Run: Open `http://localhost/school/public/courses` in browser
Click the 👁️ button on any course
Expected: View modal opens with profile header (large icon, name, code, status badge) and 2-column details grid

- [ ] **Step 5: Commit**

```bash
git add app/Views/courses_view.php public/assets/js/courses.js public/assets/css/courses.css
git commit -m "feat: enhance course view modal with profile header and details grid"
```

---

## Task 2: Enhance Course List View - Add Course Icon with Gradient

**Files:**
- Modify: `app/Views/courses_view.php:106-114`
- Modify: `public/assets/css/courses.css` (add after line 27)

- [ ] **Step 1: Update courses table cell to include course icon**

In courses_view.php, replace the course cell HTML:

```php
<td>
    <div class="course-info">
        <div class="course-icon">📖</div>
        <div>
            <div class="course-name"><?= esc($course['name']) ?></div>
            <div class="course-description"><?= esc($course['description']) ?></div>
        </div>
    </div>
</td>
```

- [ ] **Step 2: Add CSS for course info and icon gradient**

Add to courses.css:

```css
/* Course Icon with Gradient */
.course-info {
    display: flex;
    align-items: flex-start;
    gap: 1rem;
    max-width: 300px;
}

.course-icon {
    width: 40px;
    height: 40px;
    border-radius: 10px;
    background: linear-gradient(135deg, var(--color-accent, #C9B8E8) 0%, var(--color-secondary, #7DB4D9) 100%);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.125rem;
    flex-shrink: 0;
}

.course-name {
    font-weight: 600;
    color: var(--color-text, #2d3748);
    font-size: 0.9375rem;
    margin-bottom: 0.25rem;
}

.course-description {
    font-size: 0.8125rem;
    color: var(--color-text-light, #666);
    line-height: 1.4;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
}
```

- [ ] **Step 3: Add CSS for course code badge**

Add to courses.css (update existing if present):

```css
/* Course Code Badge */
.course-code {
    font-family: 'SF Mono', 'Monaco', 'Inconsolata', 'Courier New', monospace;
    font-weight: 600;
    color: var(--color-primary, #7EC8A3);
    background: var(--color-primary-pale, rgba(126, 200, 163, 0.15));
    padding: 0.375rem 0.75rem;
    border-radius: 6px;
    font-size: 0.8125rem;
}
```

- [ ] **Step 4: Test course icon and layout in browser**

Run: Refresh the courses page
Expected: Each course row shows icon with gradient background, name, and truncated description

- [ ] **Step 5: Commit**

```bash
git add app/Views/courses_view.php public/assets/css/courses.css
git commit -m "feat: add course icon with gradient background to courses table"
```

---

## Task 3: Enhance Course List View - Add Action Button Hover States

**Files:**
- Modify: `public/assets/css/courses.css` (add after line 55)

- [ ] **Step 1: Add action button hover state CSS**

Add to courses.css:

```css
/* Action Buttons with Hover States */
.action-buttons {
    display: flex;
    gap: 0.5rem;
}

.btn-icon {
    width: 36px;
    height: 36px;
    border-radius: 8px;
    border: 1px solid var(--color-beige, #eee);
    background: var(--color-white, #fff);
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1rem;
    transition: all 0.2s ease;
}

.btn-icon.btn-view:hover {
    background: #DBEAFE;
    border-color: #3B82F6;
    transform: scale(1.05);
}

.btn-icon.btn-edit:hover {
    background: #FEF3C7;
    border-color: #F59E0B;
    transform: scale(1.05);
}

.btn-icon.btn-delete:hover {
    background: #FEE2E2;
    border-color: #EF4444;
    transform: scale(1.05);
}
```

- [ ] **Step 2: Update button HTML in courses_view.php with hover classes**

In courses_view.php, update action buttons:

```php
<div class="action-buttons">
    <button class="btn-icon btn-view" onclick="openViewModal(<?= $course['id'] ?>)" title="View">👁️</button>
    <button class="btn-icon btn-edit" onclick="openEditModal(<?= $course['id'] ?>)" title="Edit">✏️</button>
    <button class="btn-icon btn-delete" onclick="openDeleteModal(<?= $course['id'] ?>)" title="Delete">🗑️</button>
</div>
```

- [ ] **Step 3: Test hover states in browser**

Run: Refresh courses page and hover over action buttons
Expected: View button turns blue, Edit button yellow, Delete button red with scale effect

- [ ] **Step 4: Commit**

```bash
git add app/Views/courses_view.php public/assets/css/courses.css
git commit -m "feat: add hover states to course action buttons"
```

---

## Task 4: Enhance Course List View - Add Empty State

**Files:**
- Modify: `app/Views/courses_view.php:132-136`
- Modify: `public/assets/css/courses.css`

- [ ] **Step 1: Update empty state HTML in courses_view.php**

Replace the existing empty state row:

```php
<?php else: ?>
<tr>
    <td colspan="10">
        <div class="empty-state">
            <div class="empty-state-icon">📚</div>
            <div class="empty-state-text">No courses found</div>
            <div class="empty-state-subtext">Try adjusting your filters or add a new course</div>
            <?php if(array_filter($filters)): ?>
                <a href="<?= base_url('courses') ?>" class="btn btn-outline" style="margin-top: 1rem; display: inline-block;">Clear Filters</a>
            <?php endif; ?>
        </div>
    </td>
</tr>
<?php endif; ?>
```

- [ ] **Step 2: Add empty state CSS**

Add to courses.css:

```css
/* Empty State */
.empty-state {
    text-align: center;
    padding: 3rem 2rem;
}

.empty-state-icon {
    font-size: 3rem;
    margin-bottom: 1rem;
    opacity: 0.5;
}

.empty-state-text {
    font-size: 1.125rem;
    font-weight: 600;
    color: var(--color-text, #2d3748);
    margin-bottom: 0.5rem;
}

.empty-state-subtext {
    font-size: 0.9375rem;
    color: var(--color-text-light, #666);
}
```

- [ ] **Step 3: Test empty state in browser**

Run: Set filters to show no results (e.g., search for non-existent course)
Expected: Empty state appears with icon, message, subtext, and clear filters button

- [ ] **Step 4: Commit**

```bash
git add app/Views/courses_view.php public/assets/css/courses.css
git commit -m "feat: add empty state for courses table"
```

---

## Task 5: Enhance Course List View - Add Stats Card Hover Effects

**Files:**
- Modify: `public/assets/css/courses.css` (update stat-card-small)

- [ ] **Step 1: Update stats card CSS with hover effect**

Replace the existing `.stat-card-small` rule in courses.css:

```css
.stat-card-small {
    background: var(--color-white, #fff);
    border-radius: 12px;
    padding: 1.5rem;
    box-shadow: 0 2px 6px rgba(0,0,0,0.04);
    border: 1px solid var(--color-beige, #eee);
    transition: all 0.3s ease;
}

.stat-card-small:hover {
    box-shadow: 0 8px 24px rgba(0,0,0,0.08);
    transform: translateY(-2px);
}

.stat-card-small-label {
    font-size: 0.875rem;
    color: var(--color-text-light, #666);
    margin-bottom: 0.5rem;
}

.stat-card-small-value {
    font-size: 2rem;
    font-weight: 700;
    color: var(--color-primary, #7EC8A3);
}
```

- [ ] **Step 2: Test hover effects in browser**

Run: Refresh courses page and hover over stat cards
Expected: Cards lift up with enhanced shadow

- [ ] **Step 3: Commit**

```bash
git add public/assets/css/courses.css
git commit -m "feat: add hover lift effect to stats cards"
```

---

## Task 6: Enhance Course Registration Form - Add Form Sections

**Files:**
- Modify: `app/Views/course_registration.php:21-191`

- [ ] **Step 1: Update registration form with section structure**

Replace the form content in course_registration.php:

```php
<form id="courseRegistrationForm" class="form-content" method="POST" action="<?= base_url('courses/store') ?>">

    <!-- Basic Information Section -->
    <div class="form-section">
        <div class="form-section-title">
            <span>📋</span> Basic Information
        </div>
        <div class="form-grid-2">
            <div class="form-group">
                <label>Course Name <span class="required">*</span></label>
                <input type="text" name="courseName" required placeholder="e.g., Mathematics" />
            </div>
            <div class="form-group">
                <label>Course Code <span class="required">*</span></label>
                <input type="text" name="courseCode" required placeholder="e.g., MATH101" maxlength="20" />
            </div>
            <div class="form-group">
                <label>Department <span class="required">*</span></label>
                <select name="department" required>
                    <option value="">Select Department</option>
                    <option value="science">Science</option>
                    <option value="mathematics">Mathematics</option>
                    <option value="english">English</option>
                    <option value="hindi">Hindi</option>
                    <option value="social-science">Social Science</option>
                    <option value="computer-science">Computer Science</option>
                    <option value="physical-education">Physical Education</option>
                    <option value="arts">Arts</option>
                </select>
            </div>
            <div class="form-group">
                <label>Level <span class="required">*</span></label>
                <select name="level" required>
                    <option value="">Select Level</option>
                    <option value="nursery">Nursery</option>
                    <option value="primary">Primary (1-5)</option>
                    <option value="middle">Middle (6-8)</option>
                    <option value="secondary">Secondary (9-10)</option>
                    <option value="senior">Senior (11-12)</option>
                </select>
            </div>
        </div>
        <div class="form-group">
            <label>Course Description</label>
            <textarea name="description" placeholder="Brief description of the course..."></textarea>
        </div>
    </div>

    <!-- Course Details Section -->
    <div class="form-section">
        <div class="form-section-title">
            <span>📖</span> Course Details
        </div>
        <div class="form-grid-2">
            <div class="form-group">
                <label>Assigned Teacher <span class="required">*</span></label>
                <select name="teacher" required>
                    <option value="">Select Teacher</option>
                    <?php foreach ($teachers as $teacher): ?>
                        <option value="<?= esc($teacher) ?>"><?= esc($teacher) ?></option>
                    <?php endforeach; ?>
                </select>
            </div>
            <div class="form-group">
                <label>Credit Hours</label>
                <input type="number" name="creditHours" placeholder="e.g., 4" min="1" max="10" value="3" />
            </div>
            <div class="form-group">
                <label>Max Students Capacity</label>
                <input type="number" name="maxCapacity" placeholder="e.g., 40" min="1" max="100" value="40" />
            </div>
            <div class="form-group">
                <label>Course Duration (Weeks)</label>
                <input type="number" name="duration" placeholder="e.g., 16" min="1" max="52" value="16" />
            </div>
        </div>
    </div>

    <!-- Schedule Section -->
    <div class="form-section">
        <div class="form-section-title">
            <span>📅</span> Schedule
        </div>
        <div class="form-grid-2">
            <div class="form-group">
                <label>Days per Week</label>
                <select name="daysPerWeek">
                    <option value="5">5 days/week</option>
                    <option value="1">1 day/week</option>
                    <option value="2">2 days/week</option>
                    <option value="3">3 days/week</option>
                    <option value="4">4 days/week</option>
                    <option value="6">6 days/week</option>
                </select>
            </div>
            <div class="form-group">
                <label>Duration per Class (Minutes)</label>
                <input type="number" name="minutesPerClass" placeholder="e.g., 45" min="15" max="180" step="5" value="45" />
            </div>
        </div>
        <div class="form-group">
            <label>Select Course Icon</label>
            <div class="icon-selection" id="iconSelectionContainer">
                <div class="icon-option selected" data-icon="📚">📚</div>
                <div class="icon-option" data-icon="📐">📐</div>
                <div class="icon-option" data-icon="⚛️">⚛️</div>
                <div class="icon-option" data-icon="🧪">🧪</div>
                <div class="icon-option" data-icon="📖">📖</div>
                <div class="icon-option" data-icon="🔤">🔤</div>
                <div class="icon-option" data-icon="💻">💻</div>
                <div class="icon-option" data-icon="🧬">🧬</div>
                <div class="icon-option" data-icon="🏛️">🏛️</div>
                <div class="icon-option" data-icon="🌍">🌍</div>
                <div class="icon-option" data-icon="⚽">⚽</div>
                <div class="icon-option" data-icon="🎨">🎨</div>
                <div class="icon-option" data-icon="🎵">🎵</div>
                <div class="icon-option" data-icon="📈">📈</div>
                <div class="icon-option" data-icon="⚖️">⚖️</div>
                <div class="icon-option" data-icon="🌿">🌿</div>
            </div>
            <input type="hidden" name="courseIcon" id="courseIconInput" value="📚" />
        </div>
    </div>

    <!-- Additional Settings Section -->
    <div class="form-section">
        <div class="form-section-title">
            <span>⚙️</span> Additional Settings
        </div>
        <div class="form-grid-2">
            <div class="form-group">
                <label>Status</label>
                <select name="status">
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                </select>
            </div>
            <div class="form-group">
                <label>Prerequisites</label>
                <input type="text" name="prerequisites" placeholder="e.g., Basic Mathematics" />
            </div>
        </div>
        <div class="form-group">
            <label>Course Materials/Notes</label>
            <textarea name="materials" placeholder="List of textbooks, materials, or resources..."></textarea>
        </div>
    </div>

    <!-- Form Actions -->
    <div class="form-actions">
        <button type="button" class="btn btn-outline" id="cancelBtn">Cancel</button>
        <button type="submit" class="btn btn-primary">
            <span style="margin-right: 0.5rem;">✓</span>Add Course
        </button>
    </div>
</form>
```

- [ ] **Step 2: Add form section border CSS**

Add to course_registration.css:

```css
.form-section {
    margin-bottom: 2rem;
    border-bottom: 1px solid var(--color-beige, #f1f5f9);
    padding-bottom: 2rem;
}

.form-section:last-of-type {
    border-bottom: none;
}
```

- [ ] **Step 3: Test form sections in browser**

Run: Navigate to course registration page
Expected: Form organized into 4 sections with emoji icons and titles

- [ ] **Step 4: Commit**

```bash
git add app/Views/course_registration.php public/assets/css/course_registration.css
git commit -m "feat: organize registration form into sections"
```

---

## Task 7: Update Course Registration JavaScript - Remove localStorage

**Files:**
- Modify: `public/assets/js/course_registration.js:23-72`

- [ ] **Step 1: Simplify form submission to use standard POST**

Replace the form submit event handler in course_registration.js:

```javascript
// Let form submit normally via POST
form.addEventListener('submit', (e) => {
    // Fields validation (browser handles required attribute)
    const formData = new FormData(form);
    
    // Manual validation for required fields
    if (!formData.get('courseName') || !formData.get('courseCode') || 
        !formData.get('department') || !formData.get('teacher')) {
        e.preventDefault();
        alert('Please fill in all required fields marked with *');
        return;
    }
    
    // Form will submit normally to courses/store
    // Controller handles session storage and redirect
});
```

- [ ] **Step 2: Remove localStorage code**

Remove the localStorage read/write code (lines 57-60 in original file)

- [ ] **Step 3: Remove success toast creation code**

Remove the success toast creation code (lines 62-72 in original file) - redirect is handled by controller

- [ ] **Step 4: Test form submission in browser**

Run: Fill out course registration form and submit
Expected: Form submits to server, course is saved to session, redirects to courses list with success message

- [ ] **Step 5: Commit**

```bash
git add public/assets/js/course_registration.js
git commit -m "refactor: use form POST instead of localStorage for course registration"
```

---

## Task 8: Enhance Course Registration Form - Improve Icon Selection

**Files:**
- Modify: `public/assets/css/course_registration.css:131-158`

- [ ] **Step 1: Update icon selection grid CSS**

Replace the existing icon selection CSS:

```css
/* Icon Selection Grid */
.icon-selection {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 0.75rem;
    margin-top: 0.5rem;
    max-width: 400px;
}

.icon-option {
    font-size: 1.5rem;
    padding: 0.75rem;
    border: 2px solid var(--color-beige, #e2e8f0);
    border-radius: 12px;
    cursor: pointer;
    user-select: none;
    transition: all 0.2s ease;
    text-align: center;
    aspect-ratio: 1;
    display: flex;
    align-items: center;
    justify-content: center;
}

.icon-option:hover {
    transform: scale(1.05);
    border-color: var(--color-primary, #cbd5e1);
}

.icon-option.selected {
    border-color: var(--color-primary, #3b82f6);
    background-color: var(--color-primary-pale, #eff6ff);
    transform: scale(1.05);
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.2);
}
```

- [ ] **Step 2: Test icon selection in browser**

Run: Navigate to course registration, click on different icons
Expected: Selected icon gets highlighted with border and shadow

- [ ] **Step 3: Commit**

```bash
git add public/assets/css/course_registration.css
git commit -m "feat: improve icon selection grid layout"
```

---

## Task 9: Final Testing and Verification

**Files:**
- Test: Full course module workflow

- [ ] **Step 1: Test course listing page**

Run: Navigate to `/courses`
Check:
- Course list displays correctly
- Stats cards show hover effect
- Filters work (search, department, level, status)
- Course icons display with gradient
- Level badges have correct colors
- Status badges display correctly
- Empty state shows when no results

- [ ] **Step 2: Test view modal**

Run: Click 👁️ button on any course
Check:
- Modal opens with profile header (large icon, name, code)
- Status badge shows in header
- Details grid displays in 2 columns
- All fields populate correctly
- Close button works

- [ ] **Step 3: Test edit modal**

Run: Click ✏️ button on any course
Check:
- Modal opens with form populated
- All fields load correctly
- Submit updates course
- Toast shows success message
- Page reloads with updated data

- [ ] **Step 4: Test delete modal**

Run: Click 🗑️ button on any course
Check:
- Modal opens with warning icon
- Course summary displays
- Confirm deletes course
- Toast shows success message
- Row removes from table

- [ ] **Step 5: Test course registration**

Run: Navigate to `/course-registration`
Check:
- Form sections display correctly with icons
- Icon selection grid works
- All fields validate properly
- Submit saves course to session
- Redirects to courses list
- New course appears in list

- [ ] **Step 6: Test responsive behavior**

Run: Resize browser to mobile width
Check:
- Sidebar collapses
- Table scrolls horizontally
- Filter section stacks vertically
- Form grid becomes single column
- Modals remain usable

- [ ] **Step 7: Verify session persistence**

Run: Add a course, refresh page
Check:
- Course persists across page refresh
- Edit/delete operations maintain session data

- [ ] **Step 8: Final commit**

```bash
git add .
git commit -m "test: complete course module conversion testing and verification"
```

---

## Self-Review Results

**Spec Coverage:** All spec requirements are implemented
- ✓ Course list view with detailed modals
- ✓ Course registration with form sections
- ✓ Icon selection component
- ✓ Enhanced styling matching React theme
- ✓ Session-based data persistence

**Placeholder Scan:** No placeholders found - all code is complete

**Type Consistency:** All field names, function names, and IDs are consistent across tasks

**Ready for execution:** All tasks are complete with exact file paths, code blocks, and test steps
