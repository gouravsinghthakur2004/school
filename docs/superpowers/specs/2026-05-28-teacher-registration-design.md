# Teacher Registration Module Design Specification

**Date:** 2026-05-28
**Project:** School Management System - CodeIgniter
**Source:** React frontend-ui-2 Teacher Registration flow conversion

---

## Overview

Convert the existing React Teacher Registration multi-step flow into CodeIgniter, maintaining identical UI/UX and functionality while integrating with the existing dashboard system.

---

## Architecture

### File Structure

```
app/
├── Controllers/
│   └── TeachersController.php (add: processRegistration())
├── Views/
│   └── teacher_registration.php (new)

public/assets/
├── css/
│   └── student-registration.css (reuse - already exists)
└── js/
    └── teacher-registration.js (new)
```

**Files to Create:**
- `app/Views/teacher_registration.php`
- `public/assets/js/teacher-registration.js`

**Files to Modify:**
- `app/Controllers/TeachersController.php`
- `app/Config/Routes.php`

**Files to Reuse:**
- `public/assets/css/student-registration.css` (shared with student registration)

### Technical Approach

**Multi-step form with JavaScript handling:**
- One view file with all 5 steps
- JavaScript handles step transitions and validation
- Session stores form data if needed
- AJAX submission on final step

**Why this approach:**
- Proven pattern from Student Registration implementation
- Maintains consistency across registration modules
- Easier to maintain with shared CSS
- Progressive enhancement fallback

---

## 5-Step Teacher Registration Flow

### Step 1: Personal Information
**Fields:**
- firstName (required) - Text input
- lastName (required) - Text input
- dateOfBirth (required) - Date picker
- gender (required) - Select: Male, Female, Other
- bloodGroup (optional) - Select: A+, A-, B+, B-, AB+, AB-, O+, O-
- maritalStatus (optional) - Select: Single, Married, Divorced, Widowed

### Step 2: Contact Information
**Fields:**
- email (required) - Email input
- phone (required) - Phone input
- emergencyContactName (optional) - Text input
- emergencyContactNumber (optional) - Phone input
- addressLine1 (required) - Text input
- addressLine2 (optional) - Text input
- city (required) - Text input
- state (required) - Text input
- pincode (required) - Text input, 6 digits

### Step 3: Professional Information
**Fields:**
- department (required) - Select: Science, Mathematics, English, Hindi, Social Science, Computer Science, Physical Education, Arts
- designation (required) - Select: Principal, Vice Principal, Head Teacher, Senior Teacher, Teacher, Assistant Teacher
- qualification (required) - Text input
- specialization (optional) - Text input
- experience (required) - Number input, years
- previousOrganization (optional) - Text input
- subjects (optional) - Text input (comma-separated)

### Step 4: Employment & Bank Details
**Fields:**
- employmentType (required) - Select: Permanent, Contract, Temporary, Probation
- dateOfJoining (required) - Date picker
- employeeId (optional) - Text input, auto-generated if empty
- aadhaarNumber (optional) - Text input, 12 digits
- panNumber (optional) - Text input, 10 characters
- bankName (optional) - Text input
- accountNumber (optional) - Text input
- ifscCode (optional) - Text input, 11 characters
- accountType (optional) - Select: Savings, Current

### Step 5: Documents Upload
**Required Documents:**
- profilePhoto (required) - File upload, max 2MB, JPG/PNG
- resume (required) - File upload, max 5MB, PDF/DOC/DOCX
- idProof (required) - File upload, max 5MB, PDF/Image

**Optional Documents:**
- educationCertificates (optional) - File upload, max 10MB, PDF/Image, multiple files allowed
- experienceCertificate (optional) - File upload, max 5MB, PDF/Image
- otherDocuments (optional) - File upload, any format, multiple files allowed

---

## UI/UX Components

### Progress Indicator
```
○ Personal  ━━○ Contact  ━━○ Professional  ━━○ Employment  ━━○ Docs
   1           2              3               4             5
```

**States:**
- Inactive: White circle, beige border
- Active: Blue gradient, shadow, scale 1.1
- Completed: Green background, checkmark ✓

**Progress Line:** Fills from left based on current step

### Form Cards
- Icon + Title (e.g., "👤 Personal Information")
- Description text below title
- 2-column grid on desktop, 1-column on mobile
- Required fields marked with asterisk (*)

### Input Fields
**Styling:** (reused from student-registration.css)
- Border radius: 12px
- Border: 2px solid var(--color-beige)
- Focus: blue border with shadow
- Smooth transitions

**Required Indicator:** Red asterisk (*)

### Navigation Buttons
**Bottom Bar Layout:**
```
┌──────────────────────────────────────┐
│  ← Previous      Next Step →        │
└──────────────────────────────────────┘
```

**Variations:**
- Step 1: No Previous button (only Cancel)
- Steps 2-4: Previous + Next Step
- Step 5: Previous + Register Teacher

### Document Upload Areas
**Layout:** 3-column grid for required docs, 3-column for optional

**Upload Cards:**
- Icon (📷, 📄, 🪪, 🎓, 💼, 📁)
- Click to upload functionality
- File size limits displayed
- Visual feedback when uploaded (green background)
- Show uploaded file size

---

## JavaScript Functionality

### State Management
```javascript
let currentStep = 1;
const totalSteps = 5;
const uploadedFiles = {
  profilePhoto: null,
  resume: null,
  idProof: null,
  educationCertificates: null,
  experienceCertificate: null,
  otherDocuments: null
};
```

### Core Functions

**Navigation:**
- `showStep(stepNumber)` - Shows/hides step content
- `updateProgressIndicator(stepNumber)` - Updates progress UI
- `updateNavigationButtons(stepNumber)` - Controls button visibility
- `handleNext()` - Validates and advances
- `handleBack()` - Returns to previous step

**Validation:**
- `validateCurrentStep()` - Checks required fields per step
- Required fields per step:
  - Step 1: firstName, lastName, dateOfBirth, gender
  - Step 2: email, phone, addressLine1, city, state, pincode
  - Step 3: department, designation, qualification, experience
  - Step 4: employmentType, dateOfJoining
  - Step 5: profilePhoto, resume, idProof
- Focus on first error field
- Toast notification for validation errors

**Special Features:**
- `generateEmployeeId()` - Auto-generate EMP{timestamp} format
- `setDefaultDate()` - Set date of joining to today
- `handleFileUpload()` - File upload with size validation (2-5MB depending on document type)
- `combineNames()` - Create fullName from firstName + lastName

**Form Submission:**
- `handleSubmit(e)` - AJAX POST to `/teachers/process-registration`
- Collect all form data
- Combine firstName and lastName into fullName
- Show loading state
- Display success toast with teacher name
- Redirect to `/teachers` after success

---

## Server-Side Processing

### Controller Methods

**TeachersController::processRegistration()**
- Handles POST submission
- Validates all form fields
- Generates employee ID if not provided
- Creates teacher record with fullName combination
- Saves to session (mock database)
- Returns JSON response

### Validation Rules
```php
$rules = [
    'firstName' => 'required|min_length[2]|max_length[50]',
    'lastName' => 'required|min_length[2]|max_length[50]',
    'email' => 'required|valid_email|max_length[100]|is_unique[teachers.email]',
    'phone' => 'required|regex_match[/^[\d\s\+]+$/]|min_length[10]',
    'dateOfBirth' => 'required|valid_date[Y-m-d]',
    'gender' => 'required|in_list[male,female,other]',
    'addressLine1' => 'required|max_length[255]',
    'city' => 'required|max_length[100]',
    'state' => 'required|max_length[50]',
    'pincode' => 'required|exact_length[6]|numeric',
    'department' => 'required|in_list[science,mathematics,english,hindi,social-science,computer-science,physical-education,arts]',
    'designation' => 'required|in_list[principal,vice-principal,head-teacher,senior-teacher,teacher,assistant-teacher]',
    'qualification' => 'required|max_length[100]',
    'experience' => 'required|numeric|greater_than_equal_to[0]|less_than_equal_to[50]',
    'employmentType' => 'required|in_list[permanent,contract,temporary,probation]',
    'dateOfJoining' => 'required|valid_date[Y-m-d]',
];
```

### Data Structure
```php
$teacher = [
    'id' => time(),
    'employeeId' => $employeeId ?: 'EMP' . time(),
    'firstName' => $data['firstName'],
    'lastName' => $data['lastName'],
    'fullName' => $data['firstName'] . ' ' . $data['lastName'],
    'email' => $data['email'],
    'phone' => $data['phone'],
    'dateOfBirth' => $data['dateOfBirth'],
    'gender' => $data['gender'],
    'bloodGroup' => $data['bloodGroup'] ?? '',
    'maritalStatus' => $data['maritalStatus'] ?? '',
    'emergencyContactName' => $data['emergencyContactName'] ?? '',
    'emergencyContactNumber' => $data['emergencyContactNumber'] ?? '',
    'addressLine1' => $data['addressLine1'],
    'addressLine2' => $data['addressLine2'] ?? '',
    'city' => $data['city'],
    'state' => $data['state'],
    'pincode' => $data['pincode'],
    'department' => $data['department'],
    'designation' => $data['designation'],
    'qualification' => $data['qualification'],
    'specialization' => $data['specialization'] ?? '',
    'experience' => $data['experience'],
    'previousOrganization' => $data['previousOrganization'] ?? '',
    'subjects' => $data['subjects'] ?? '',
    'employmentType' => $data['employmentType'],
    'dateOfJoining' => $data['dateOfJoining'],
    'employeeId' => $data['employeeId'] ?? '',
    'aadhaarNumber' => $data['aadhaarNumber'] ?? '',
    'panNumber' => $data['panNumber'] ?? '',
    'bankName' => $data['bankName'] ?? '',
    'accountNumber' => $data['accountNumber'] ?? '',
    'ifscCode' => $data['ifscCode'] ?? '',
    'accountType' => $data['accountType'] ?? '',
    'status' => 'active',
    'avatar' => strtoupper(substr($data['firstName'], 0, 1) . substr($data['lastName'], 0, 1)),
    'createdAt' => date('Y-m-d H:i:s')
];
```

---

## Routes & Integration

### Routes Configuration
```php
// app/Config/Routes.php

$routes->get('teacher-registration', 'TeachersController::register');
$routes->post('teachers/process-registration', 'TeachersController::processRegistration');
```

Note: The route for teacher registration likely already exists.

### Integration Points

**1. Sidebar Navigation**
- "Teachers" menu item already exists
- "Add Teacher" button in teacher_view.php should link to `/teacher-registration`

**2. Theme Integration**
```
dashboard_layout.php
  → loads theme.css (unified theme)
  → loads student-registration.css (shared multi-step styles)
  → renders teacher_registration.php content
```

**3. Navigation Flow**
```
/teachers (list page)
  ↓ click "Add Teacher"
/teacher-registration (multi-step form)
  ↓ submit form
/teachers (back to list with new teacher)
```

**4. Session Storage**
- Uses existing `teachersData` session key
- Compatible with existing teacher list functionality
- New teacher added to existing array

**5. No Breaking Changes**
- Existing teacher list page unchanged
- Existing teacher data structure enhanced (adds firstName/lastName)
- Simply adds new registration flow

---

## Implementation Checklist

### Phase 1: Controller & Routes
- [ ] Add POST route for form processing
- [ ] Add processRegistration() method to TeachersController
- [ ] Implement validation rules
- [ ] Implement teacher creation logic
- [ ] Test controller response

### Phase 2: View Creation
- [ ] Create teacher_registration.php with 5 steps
- [ ] Add progress indicator with 5 steps
- [ ] Add all form fields for each step
- [ ] Add navigation buttons
- [ ] Add document upload areas
- [ ] Include script references

### Phase 3: JavaScript Logic
- [ ] Create teacher-registration.js
- [ ] Implement state management
- [ ] Implement step navigation
- [ ] Implement per-step validation
- [ ] Implement employee ID generation
- [ ] Implement file upload handling (6 types)
- [ ] Implement form submission via AJAX
- [ ] Implement toast notifications

### Phase 4: Testing
- [ ] Test complete registration flow
- [ ] Test each step's validation
- [ ] Test file uploads (all 6 types)
- [ ] Test responsive design
- [ ] Test teacher appears in list after registration
- [ ] Verify integration with existing system

---

## Key Differences from Student Registration

| Field Category | Student Registration | Teacher Registration |
|----------------|-------------------|-------------------|
| **Name Fields** | fullName | firstName + lastName |
| **Contact** | Mobile, email, address | Email, phone, emergency contact, address |
| **Step 3** | Class, section, admission | Department, designation, qualification, experience |
| **Step 4** | Parent details | Employment + bank details |
| **Step 5** | 3 documents | 6 documents (3 required, 3 optional) |
| **ID Format** | BA{year}{####} | EMP{timestamp} |
| **Auto-field** | admissionNumber (on load) | employeeId (if empty) |

---

## CSS Styling

**Reused from Student Registration:**
- All progress step styling
- Form grid layouts
- Input field styling with focus states
- Button styling (Previous, Next Step, Register)
- Responsive breakpoints
- Animation classes

**No new CSS file needed** - the existing `student-registration.css` provides all required styling for multi-step forms.

---

## File Upload Handling

**Required Documents:**
- profilePhoto - Max 2MB, JPG/PNG
- resume - Max 5MB, PDF/DOC/DOCX
- idProof - Max 5MB, PDF/Image

**Optional Documents:**
- educationCertificates - Max 10MB, PDF/Image, multiple allowed
- experienceCertificate - Max 5MB, PDF/Image
- otherDocuments - Any format, multiple allowed

**Upload Logic:**
- Click upload area → opens file picker
- Validate file size before processing
- Show uploaded file size in UI
- Add visual "uploaded" class to upload area
- Handle multiple files for educationCertificates and otherDocuments

---

## Design Principles

**YAGNI (You Aren't Gonna Need It):**
- No auto-save draft for MVP
- No file preview thumbnails
- No multi-file progress tracking
- Basic toast notifications sufficient

**Progressive Enhancement:**
- Core functionality works without JavaScript
- Enhanced experience with JavaScript
- Graceful degradation

**Isolation & Clarity:**
- Single purpose per file
- Well-defined interfaces
- Easy to test independently
- Clear responsibilities

---

## Success Criteria

✅ Fully functional 5-step teacher registration
✅ Same UI/UX as React version
✅ All 6 document upload types working
✅ Per-step validation functioning
✅ Auto-generated employee IDs
✅ Responsive design (desktop, tablet, mobile)
✅ Integrates with existing dashboard
✅ No breaking changes to existing features
✅ Professional, modern appearance
✅ Reuses existing CSS (DRY principle)

---

## Future Enhancements (Out of Scope)

- Auto-save draft to session
- Document preview thumbnails
- Email verification for teacher email
- Duplicate Aadhaar/PAN checking
- Digital signature for declaration
- Employment contract generation
- Integration with HR portal
