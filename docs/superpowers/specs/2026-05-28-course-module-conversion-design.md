# Course Module Conversion Design

**Date:** 2026-05-28
**Project:** School Management System - CodeIgniter
**Source:** React Course Module (frontend-ui-2/src/pages/)
**Target:** CodeIgniter MVC Implementation

---

## Overview

Convert the React Course Module into CodeIgniter views while maintaining the same UI/UX, styling, and functionality. Use session-based data persistence (existing approach) and enhance views to match React design patterns.

---

## Requirements Summary

- **Scope:** Core functionality + Enhanced UI
- **Data Persistence:** Session-based (temporary, matches existing implementation)
- **Approach:** Direct View Enhancement - update existing views with React-inspired UI

---

## Section 1: Course List View Enhancement

### Files to Update
- `app/Views/courses_view.php`

### Components

#### 1. Page Header
- Gradient background (existing, minor enhancement)
- Add subtle hover animation

#### 2. Stats Cards
- Total Courses, Active Courses, Total Students, Departments
- Add hover lift effect
- Improve icon/value spacing

#### 3. Filter Section
- Search input (name, code, instructor)
- Department dropdown (all departments)
- Level dropdown (Beginner, Intermediate, Advanced)
- Status dropdown (active, on-leave, inactive)
- Reset button (appears when filters active)

#### 4. Courses Table
- Course column: Icon + Name + Description
- Course icon: Gradient background (135deg, accent to secondary)
- Level badges with dynamic colors:
  - Beginner: Green (#10B981)
  - Intermediate: Orange (#F59E0B)
  - Advanced: Red (#EF4444)
- Status badges:
  - Active: Green background
  - Inactive: Red background
  - On Leave: Orange background
- Action buttons with hover states:
  - View: Blue (#3B82F6)
  - Edit: Yellow (#F59E0B)
  - Delete: Red (#EF4444)

#### 5. View Modal
- Profile header with large icon, name, code, status badge
- 2-column details grid:
  - Course Code, Department, Instructor, Level
  - Credits, Duration, Students, Status
  - Description (full width)

#### 6. Edit Modal
- 2-column form grid
- Fields: code, name, department, instructor, level, credits, duration, students, status, description
- Submit via AJAX to `/courses/update/{id}`

#### 7. Delete Modal
- Warning icon (⚠️) in alert box
- Course summary: code, department, instructor, students
- Confirm button calls `/courses/delete/{id}`

#### 8. Empty State
- Icon (📚)
- "No courses found" message
- Subtext about filters
- Clear filters button

### Data Flow
- Controller: `Courses::index()` - existing logic
- Filters: Server-side in controller
- AJAX: `getCourse()`, `update()`, `delete()` - existing

---

## Section 2: Course Registration Form Enhancement

### Files to Update
- `app/Views/course_registration.php`

### Components

#### 1. Registration Header
- Icon (📚), title, description
- Fade-in animation

#### 2. Form Section 1: Basic Information
- Course Name * (text, required)
- Course Code * (text, required, max 20 chars)
- Department * (select: science, mathematics, english, hindi, social-science, computer-science, physical-education, arts)
- Level * (select: nursery, primary, middle, secondary, senior)
- Course Description (textarea, full width)

#### 3. Form Section 2: Course Details
- Assigned Teacher * (select with teachers list)
- Credit Hours (number, default 3)
- Max Students Capacity (number, default 40)
- Course Duration in Weeks (number, default 16)

#### 4. Form Section 3: Schedule
- Days per Week (select: 1-6 days, default 5)
- Duration per Class in Minutes (number, default 45)
- Course Icon Selection (16 emoji icons in grid)

#### 5. Form Section 4: Additional Settings
- Status (select: active, inactive)
- Prerequisites (text input)
- Course Materials/Notes (textarea)

#### 6. Form Actions
- Cancel button (with confirmation dialog)
- Add Course button (with checkmark)

#### 7. Icon Selection
- 4x4 grid: 📐, ⚛️, 🧪, 📖, 🔤, 💻, 🧬, 🏛️, 🌍, ⚽, 🎨, 🎵, 📈, ⚖️, 🌿, 🚀
- Selected icon: highlighted with border
- Hidden input stores value
- JavaScript handles selection

### Form Layout
- 2-column grid for most fields
- Full width for textareas
- Section titles with emoji icons
- Consistent spacing

### Data Flow
- Submit via POST to `CourseController::store()`
- Validates required fields
- Saves to session
- Redirects to `/courses` with success message

---

## Section 3: Styling Approach

### CSS Files to Create
- `public/assets/css/courses.css`
- `public/assets/css/course_registration.css`

### Leverage Existing Theme
- Use `theme.css` variables: colors, spacing, shadows, border-radius
- No changes to `theme.css` needed

### courses.css Contents
- Page header gradient
- Stats card hover effects
- Filter section
- Course table styles
  - Course icon gradient
  - Level badge colors
  - Status badge variants
  - Action button hovers
- Modal styles
  - Overlay fade-in
  - Profile header
  - Details grid
  - Edit form grid
  - Delete warning
- Empty state
- Toast notifications

### course_registration.css Contents
- Registration card layout
- Form sections
- Form grid (2-column)
- Icon selection grid
- Form actions
- Alerts

### CSS Pattern Example
```css
/* Course icon gradient */
.course-icon {
    width: 40px;
    height: 40px;
    border-radius: 10px;
    background: linear-gradient(135deg, var(--color-accent) 0%, var(--color-secondary) 100%);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.125rem;
}

/* Level badges */
.level-badge {
    padding: 0.375rem 0.875rem;
    border-radius: 20px;
    font-size: 0.75rem;
    font-weight: 600;
    text-transform: uppercase;
}
.level-beginner { background: rgba(16, 185, 129, 0.2); color: #10B981; }
.level-intermediate { background: rgba(245, 158, 11, 0.2); color: #F59E0B; }
.level-advanced { background: rgba(239, 68, 68, 0.2); color: #EF4444; }
```

---

## Section 4: Implementation Plan

### Phase 1: Update Course List View
1. Update `courses_view.php`
   - Enhance page header
   - Improve stats cards
   - Update table with icons/badges
   - Add detailed view modal
   - Enhance edit modal
   - Enhance delete modal

### Phase 2: Update Course Registration Form
1. Update `course_registration.php`
   - Organize into 4 sections
   - Add icon selection
   - Implement 2-column grid
   - Add validation feedback

### Phase 3: Create CSS Files
1. Create `public/assets/css/courses.css`
2. Create `public/assets/css/course_registration.css`

### Phase 4: Update JavaScript
1. Update `public/assets/js/courses.js` (if needed)
2. Update `public/assets/js/course_registration.js` (if needed)

### Phase 5: Test and Verify
1. Test course listing
2. Test add/edit/delete
3. Test responsive behavior
4. Verify session persistence

---

## Files Summary

### Files to Create
- `public/assets/css/courses.css`
- `public/assets/css/course_registration.css`

### Files to Update
- `app/Views/courses_view.php`
- `app/Views/course_registration.php`
- `public/assets/js/courses.js` (if needed)
- `public/assets/js/course_registration.js` (if needed)

### Files Unchanged
- `app/Controllers/Courses.php`
- `app/Controllers/CourseController.php`
- `app/Views/layouts/dashboard_layout.php`
- `public/assets/css/theme.css`

---

## Success Criteria

1. Course list displays with proper filtering
2. Add course creates new session entry
3. View modal shows detailed course info
4. Edit modal updates course correctly
5. Delete modal removes course with confirmation
6. UI matches React theme (colors, spacing, animations)
7. Responsive design works on mobile
8. Session data persists correctly
