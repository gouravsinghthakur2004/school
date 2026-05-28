<!-- CSS Links -->
<link rel="stylesheet" href="<?= base_url('assets/css/theme.css') ?>">
<link rel="stylesheet" href="<?= base_url('assets/css/student-registration.css') ?>">
<link rel="stylesheet" href="<?= base_url('assets/css/student.css') ?>">

<div class="dashboard-content">
    <div class="registration-page-content">
        <div class="registration-container">
            <div class="registration-header">
                <div class="header-icon">
                    👨‍🎓
                </div>
                <h1>Student Registration</h1>
                <p class="subtitle">Complete the form to register a new student</p>
            </div>

            <!-- Progress Steps -->
            <div class="progress-steps">
                <div class="progress-line"></div>
                <div class="step active" data-step="1">
                    <div class="step-number">1</div>
                    <div class="step-label">Personal</div>
                </div>
                <div class="step" data-step="2">
                    <div class="step-number">2</div>
                    <div class="step-label">Contact</div>
                </div>
                <div class="step" data-step="3">
                    <div class="step-number">3</div>
                    <div class="step-label">Academic</div>
                </div>
                <div class="step" data-step="4">
                    <div class="step-number">4</div>
                    <div class="step-label">Parent</div>
                </div>
                <div class="step" data-step="5">
                    <div class="step-number">5</div>
                    <div class="step-label">Documents</div>
                </div>
            </div>

            <!-- Registration Form -->
            <form id="studentRegistrationForm" class="registration-form">
                <!-- Step 1: Personal Information -->
                <div class="form-step active" data-step="1">
                    <h2 class="step-title">👤 Personal Information</h2>

                    <div class="form-grid">
                        <div class="form-group">
                            <label for="fullName">Full Name *</label>
                            <div class="input-wrapper">
                                <span class="input-icon">👤</span>
                                <input type="text" id="fullName" name="fullName" required>
                            </div>
                        </div>

                        <div class="form-group">
                            <label for="dateOfBirth">Date of Birth *</label>
                            <div class="input-wrapper">
                                <span class="input-icon">📅</span>
                                <input type="date" id="dateOfBirth" name="dateOfBirth" required>
                            </div>
                        </div>

                        <div class="form-group">
                            <label for="gender">Gender *</label>
                            <div class="input-wrapper">
                                <span class="input-icon">⚧️</span>
                                <select id="gender" name="gender" required>
                                    <option value="">Select Gender</option>
                                    <option value="male">Male</option>
                                    <option value="female">Female</option>
                                    <option value="other">Other</option>
                                </select>
                            </div>
                        </div>

                        <div class="form-group">
                            <label for="studentId">Student ID</label>
                            <div class="input-wrapper">
                                <span class="input-icon">🆔</span>
                                <input type="text" id="studentId" name="studentId">
                            </div>
                        </div>

                        <div class="form-group">
                            <label for="bloodGroup">Blood Group</label>
                            <div class="input-wrapper">
                                <span class="input-icon">🩸</span>
                                <select id="bloodGroup" name="bloodGroup">
                                    <option value="">Select Blood Group</option>
                                    <option value="A+">A+</option>
                                    <option value="A-">A-</option>
                                    <option value="B+">B+</option>
                                    <option value="B-">B-</option>
                                    <option value="AB+">AB+</option>
                                    <option value="AB-">AB-</option>
                                    <option value="O+">O+</option>
                                    <option value="O-">O-</option>
                                </select>
                            </div>
                        </div>

                        <div class="form-group">
                            <label for="nationality">Nationality *</label>
                            <div class="input-wrapper">
                                <span class="input-icon">🌍</span>
                                <input type="text" id="nationality" name="nationality" required>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Step 2: Contact Information -->
                <div class="form-step" data-step="2">
                    <h2 class="step-title">📞 Contact Information</h2>

                    <div class="form-grid">
                        <div class="form-group">
                            <label for="mobileNumber">Mobile Number *</label>
                            <div class="input-wrapper">
                                <span class="input-icon">📱</span>
                                <input type="tel" id="mobileNumber" name="mobileNumber" required>
                            </div>
                        </div>

                        <div class="form-group">
                            <label for="email">Email Address *</label>
                            <div class="input-wrapper">
                                <span class="input-icon">✉️</span>
                                <input type="email" id="email" name="email" required>
                            </div>
                        </div>

                        <div class="form-group full-width">
                            <label for="address">Address *</label>
                            <div class="input-wrapper">
                                <span class="input-icon">📍</span>
                                <textarea id="address" name="address" rows="3" required></textarea>
                            </div>
                        </div>

                        <div class="form-group">
                            <label for="state">State *</label>
                            <div class="input-wrapper">
                                <span class="input-icon">🗺️</span>
                                <select id="state" name="state" required>
                                    <option value="">Select State</option>
                                    <option value="andhra-pradesh">Andhra Pradesh</option>
                                    <option value="bihar">Bihar</option>
                                    <option value="delhi">Delhi</option>
                                    <option value="gujarat">Gujarat</option>
                                    <option value="karnataka">Karnataka</option>
                                    <option value="kerala">Kerala</option>
                                    <option value="madhya-pradesh">Madhya Pradesh</option>
                                    <option value="maharashtra">Maharashtra</option>
                                    <option value="punjab">Punjab</option>
                                    <option value="rajasthan">Rajasthan</option>
                                    <option value="tamil-nadu">Tamil Nadu</option>
                                    <option value="telangana">Telangana</option>
                                    <option value="uttar-pradesh">Uttar Pradesh</option>
                                    <option value="west-bengal">West Bengal</option>
                                </select>
                            </div>
                        </div>

                        <div class="form-group">
                            <label for="city">City *</label>
                            <div class="input-wrapper">
                                <span class="input-icon">🏙️</span>
                                <select id="city" name="city" required>
                                    <option value="">Select City</option>
                                </select>
                            </div>
                        </div>

                        <div class="form-group">
                            <label for="pincode">Pincode *</label>
                            <div class="input-wrapper">
                                <span class="input-icon">📍</span>
                                <input type="text" id="pincode" name="pincode" required>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Step 3: Academic Information -->
                <div class="form-step" data-step="3">
                    <h2 class="step-title">📚 Academic Information</h2>

                    <div class="form-grid">
                        <div class="form-group">
                            <label for="class">Class *</label>
                            <div class="input-wrapper">
                                <span class="input-icon">📖</span>
                                <select id="class" name="class" required>
                                    <option value="">Select Class</option>
                                    <option value="1">Class 1</option>
                                    <option value="2">Class 2</option>
                                    <option value="3">Class 3</option>
                                    <option value="4">Class 4</option>
                                    <option value="5">Class 5</option>
                                    <option value="6">Class 6</option>
                                    <option value="7">Class 7</option>
                                    <option value="8">Class 8</option>
                                    <option value="9">Class 9</option>
                                    <option value="10">Class 10</option>
                                    <option value="11">Class 11</option>
                                    <option value="12">Class 12</option>
                                </select>
                            </div>
                        </div>

                        <div class="form-group">
                            <label for="section">Section *</label>
                            <div class="input-wrapper">
                                <span class="input-icon">🔤</span>
                                <select id="section" name="section" required>
                                    <option value="">Select Section</option>
                                    <option value="A">Section A</option>
                                    <option value="B">Section B</option>
                                    <option value="C">Section C</option>
                                    <option value="D">Section D</option>
                                </select>
                            </div>
                        </div>

                        <div class="form-group">
                            <label for="admissionNumber">Admission Number *</label>
                            <div class="input-wrapper">
                                <span class="input-icon">🎫</span>
                                <input type="text" id="admissionNumber" name="admissionNumber" required>
                            </div>
                        </div>

                        <div class="form-group">
                            <label for="admissionDate">Admission Date *</label>
                            <div class="input-wrapper">
                                <span class="input-icon">📅</span>
                                <input type="date" id="admissionDate" name="admissionDate" required>
                            </div>
                        </div>

                        <div class="form-group full-width">
                            <label for="previousSchool">Previous School</label>
                            <div class="input-wrapper">
                                <span class="input-icon">🏫</span>
                                <input type="text" id="previousSchool" name="previousSchool">
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Step 4: Parent/Guardian Information -->
                <div class="form-step" data-step="4">
                    <h2 class="step-title">👨‍👩‍👧 Parent/Guardian Information</h2>

                    <div class="form-grid">
                        <div class="form-group">
                            <label for="parentName">Parent/Guardian Name *</label>
                            <div class="input-wrapper">
                                <span class="input-icon">👤</span>
                                <input type="text" id="parentName" name="parentName" required>
                            </div>
                        </div>

                        <div class="form-group">
                            <label for="relationship">Relationship *</label>
                            <div class="input-wrapper">
                                <span class="input-icon">🔗</span>
                                <select id="relationship" name="relationship" required>
                                    <option value="">Select Relationship</option>
                                    <option value="father">Father</option>
                                    <option value="mother">Mother</option>
                                    <option value="guardian">Guardian</option>
                                    <option value="other">Other</option>
                                </select>
                            </div>
                        </div>

                        <div class="form-group">
                            <label for="parentContact">Parent Contact Number *</label>
                            <div class="input-wrapper">
                                <span class="input-icon">📞</span>
                                <input type="tel" id="parentContact" name="parentContact" required>
                            </div>
                        </div>

                        <div class="form-group">
                            <label for="parentOccupation">Parent Occupation</label>
                            <div class="input-wrapper">
                                <span class="input-icon">💼</span>
                                <input type="text" id="parentOccupation" name="parentOccupation">
                            </div>
                        </div>

                        <div class="form-group">
                            <label for="parentEmail">Parent Email</label>
                            <div class="input-wrapper">
                                <span class="input-icon">✉️</span>
                                <input type="email" id="parentEmail" name="parentEmail">
                            </div>
                        </div>

                        <div class="form-group">
                            <label for="alternateNumber">Alternate Number</label>
                            <div class="input-wrapper">
                                <span class="input-icon">📱</span>
                                <input type="tel" id="alternateNumber" name="alternateNumber">
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Step 5: Documents Upload -->
                <div class="form-step" data-step="5">
                    <h2 class="step-title">📎 Documents Upload</h2>

                    <div class="form-grid">
                        <div class="form-group">
                            <label for="photoUpload">Student Photo *</label>
                            <div class="file-upload-wrapper">
                                <span class="upload-icon">📷</span>
                                <input type="file" id="photoUpload" name="photo" accept="image/*" required>
                                <span class="file-label">Choose file</span>
                            </div>
                        </div>

                        <div class="form-group">
                            <label for="birthCertificateUpload">Birth Certificate *</label>
                            <div class="file-upload-wrapper">
                                <span class="upload-icon">📄</span>
                                <input type="file" id="birthCertificateUpload" name="birthCertificate" accept=".pdf,image/*" required>
                                <span class="file-label">Choose file</span>
                            </div>
                        </div>

                        <div class="form-group">
                            <label for="marksheetUpload">Previous Class Marksheet</label>
                            <div class="file-upload-wrapper">
                                <span class="upload-icon">📊</span>
                                <input type="file" id="marksheetUpload" name="marksheet" accept=".pdf,image/*">
                                <span class="file-label">Choose file</span>
                            </div>
                        </div>

                        <div class="form-group full-width">
                            <div class="declaration-wrapper">
                                <input type="checkbox" id="declaration" name="declaration" required>
                                <label for="declaration" class="declaration-label">
                                    I hereby declare that all the information provided above is true and correct to the best of my knowledge and belief. I understand that any false information may result in the rejection of this application or cancellation of admission. *
                                </label>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Navigation Buttons -->
                <div class="form-navigation">
                    <button type="button" class="btn btn-secondary" id="cancelBtn">Cancel</button>
                    <button type="button" class="btn btn-primary" id="nextBtn">Next</button>
                </div>
            </form>
        </div>
    </div>
</div>

<!-- Scripts -->
<script>const baseUrl = '<?= base_url() ?>';</script>
<script src="<?= base_url('assets/js/student-registration.js') ?>"></script>
