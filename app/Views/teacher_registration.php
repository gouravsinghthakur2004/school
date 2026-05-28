<!-- CSS Links -->
<link rel="stylesheet" href="<?= base_url('assets/css/theme.css') ?>">
<link rel="stylesheet" href="<?= base_url('assets/css/student-registration.css') ?>">
<link rel="stylesheet" href="<?= base_url('assets/css/teacher_registration.css') ?>">

<div class="dashboard-content">
    <div class="registration-page-content">
        <div class="registration-container">
            <div class="registration-header">
                <div class="header-icon">
                    👨‍🏫
                </div>
                <h1>Teacher Registration</h1>
                <p class="subtitle">Complete the form to register a new teacher</p>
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
                    <div class="step-label">Professional</div>
                </div>
                <div class="step" data-step="4">
                    <div class="step-number">4</div>
                    <div class="step-label">Employment</div>
                </div>
                <div class="step" data-step="5">
                    <div class="step-number">5</div>
                    <div class="step-label">Documents</div>
                </div>
            </div>

            <!-- Registration Form -->
            <form id="teacherRegistrationForm" class="registration-form" action="<?= base_url('teachers/processRegistration') ?>" method="post" enctype="multipart/form-data">
                <!-- Step 1: Personal Information -->
                <div class="form-step active" data-step="1">
                    <h2 class="step-title">👤 Personal Information</h2>

                    <div class="form-grid">
                        <div class="form-group">
                            <label for="firstName">First Name *</label>
                            <div class="input-wrapper">
                                <span class="input-icon">👤</span>
                                <input type="text" id="firstName" name="firstName" required>
                            </div>
                        </div>

                        <div class="form-group">
                            <label for="lastName">Last Name *</label>
                            <div class="input-wrapper">
                                <span class="input-icon">👤</span>
                                <input type="text" id="lastName" name="lastName" required>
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
                            <label for="maritalStatus">Marital Status *</label>
                            <div class="input-wrapper">
                                <span class="input-icon">💍</span>
                                <select id="maritalStatus" name="maritalStatus" required>
                                    <option value="">Select Marital Status</option>
                                    <option value="single">Single</option>
                                    <option value="married">Married</option>
                                    <option value="divorced">Divorced</option>
                                    <option value="widowed">Widowed</option>
                                </select>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Step 2: Contact Information -->
                <div class="form-step" data-step="2">
                    <h2 class="step-title">📞 Contact Information</h2>

                    <div class="form-grid">
                        <div class="form-group">
                            <label for="email">Email Address *</label>
                            <div class="input-wrapper">
                                <span class="input-icon">✉️</span>
                                <input type="email" id="email" name="email" required>
                            </div>
                        </div>

                        <div class="form-group">
                            <label for="phone">Phone Number *</label>
                            <div class="input-wrapper">
                                <span class="input-icon">📱</span>
                                <input type="tel" id="phone" name="phone" required>
                            </div>
                        </div>

                        <div class="form-group">
                            <label for="emergencyContactName">Emergency Contact Name *</label>
                            <div class="input-wrapper">
                                <span class="input-icon">👨‍👩‍👧</span>
                                <input type="text" id="emergencyContactName" name="emergencyContactName" required>
                            </div>
                        </div>

                        <div class="form-group">
                            <label for="emergencyContactNumber">Emergency Contact Number *</label>
                            <div class="input-wrapper">
                                <span class="input-icon">📞</span>
                                <input type="tel" id="emergencyContactNumber" name="emergencyContactNumber" required>
                            </div>
                        </div>

                        <div class="form-group full-width">
                            <label for="addressLine1">Address Line 1 *</label>
                            <div class="input-wrapper">
                                <span class="input-icon">📍</span>
                                <input type="text" id="addressLine1" name="addressLine1" required>
                            </div>
                        </div>

                        <div class="form-group full-width">
                            <label for="addressLine2">Address Line 2</label>
                            <div class="input-wrapper">
                                <span class="input-icon">🏠</span>
                                <input type="text" id="addressLine2" name="addressLine2">
                            </div>
                        </div>

                        <div class="form-group">
                            <label for="city">City *</label>
                            <div class="input-wrapper">
                                <span class="input-icon">🏙️</span>
                                <input type="text" id="city" name="city" required>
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
                            <label for="pincode">Pincode *</label>
                            <div class="input-wrapper">
                                <span class="input-icon">📍</span>
                                <input type="text" id="pincode" name="pincode" required>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Step 3: Professional Information -->
                <div class="form-step" data-step="3">
                    <h2 class="step-title">💼 Professional Information</h2>

                    <div class="form-grid">
                        <div class="form-group">
                            <label for="department">Department *</label>
                            <div class="input-wrapper">
                                <span class="input-icon">📚</span>
                                <select id="department" name="department" required>
                                    <option value="">Select Department</option>
                                    <option value="science">Science</option>
                                    <option value="mathematics">Mathematics</option>
                                    <option value="english">English</option>
                                    <option value="hindi">Hindi</option>
                                    <option value="social-science">Social Science</option>
                                    <option value="computer-science">Computer Science</option>
                                    <option value="physical-education">Physical Education</option>
                                    <option value="arts">Arts</option>
                                    <option value="music">Music</option>
                                    <option value="administration">Administration</option>
                                </select>
                            </div>
                        </div>

                        <div class="form-group">
                            <label for="designation">Designation *</label>
                            <div class="input-wrapper">
                                <span class="input-icon">👔</span>
                                <select id="designation" name="designation" required>
                                    <option value="">Select Designation</option>
                                    <option value="teacher">Teacher</option>
                                    <option value="senior-teacher">Senior Teacher</option>
                                    <option value="head-teacher">Head Teacher</option>
                                    <option value="assistant-teacher">Assistant Teacher</option>
                                    <option value="principal">Principal</option>
                                    <option value="vice-principal">Vice Principal</option>
                                    <option value="coordinator">Coordinator</option>
                                </select>
                            </div>
                        </div>

                        <div class="form-group full-width">
                            <label for="qualification">Qualification *</label>
                            <div class="input-wrapper">
                                <span class="input-icon">🎓</span>
                                <input type="text" id="qualification" name="qualification" placeholder="e.g., B.Ed, M.Ed, Ph.D." required>
                            </div>
                        </div>

                        <div class="form-group">
                            <label for="specialization">Specialization</label>
                            <div class="input-wrapper">
                                <span class="input-icon">🔬</span>
                                <input type="text" id="specialization" name="specialization" placeholder="e.g., Physics, Chemistry">
                            </div>
                        </div>

                        <div class="form-group">
                            <label for="experience">Experience (in years) *</label>
                            <div class="input-wrapper">
                                <span class="input-icon">⏱️</span>
                                <input type="number" id="experience" name="experience" min="0" required>
                            </div>
                        </div>

                        <div class="form-group full-width">
                            <label for="previousOrganization">Previous Organization</label>
                            <div class="input-wrapper">
                                <span class="input-icon">🏫</span>
                                <input type="text" id="previousOrganization" name="previousOrganization">
                            </div>
                        </div>

                        <div class="form-group full-width">
                            <label for="subjects">Subjects Taught *</label>
                            <div class="input-wrapper">
                                <span class="input-icon">📖</span>
                                <input type="text" id="subjects" name="subjects" placeholder="e.g., Mathematics, Physics" required>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Step 4: Employment & Bank Details -->
                <div class="form-step" data-step="4">
                    <h2 class="step-title">💳 Employment & Bank Details</h2>

                    <div class="form-grid">
                        <div class="form-group">
                            <label for="employmentType">Employment Type *</label>
                            <div class="input-wrapper">
                                <span class="input-icon">📋</span>
                                <select id="employmentType" name="employmentType" required>
                                    <option value="">Select Employment Type</option>
                                    <option value="permanent">Permanent</option>
                                    <option value="contract">Contract</option>
                                    <option value="temporary">Temporary</option>
                                    <option value="part-time">Part-time</option>
                                    <option value="visiting">Visiting Faculty</option>
                                </select>
                            </div>
                        </div>

                        <div class="form-group">
                            <label for="dateOfJoining">Date of Joining *</label>
                            <div class="input-wrapper">
                                <span class="input-icon">📅</span>
                                <input type="date" id="dateOfJoining" name="dateOfJoining" required>
                            </div>
                        </div>

                        <div class="form-group">
                            <label for="employeeId">Employee ID *</label>
                            <div class="input-wrapper">
                                <span class="input-icon">🆔</span>
                                <input type="text" id="employeeId" name="employeeId" required>
                            </div>
                        </div>

                        <div class="form-group">
                            <label for="aadhaarNumber">Aadhaar Number *</label>
                            <div class="input-wrapper">
                                <span class="input-icon">🪪</span>
                                <input type="text" id="aadhaarNumber" name="aadhaarNumber" pattern="[0-9]{12}" maxlength="12" required>
                            </div>
                        </div>

                        <div class="form-group">
                            <label for="panNumber">PAN Number *</label>
                            <div class="input-wrapper">
                                <span class="input-icon">💳</span>
                                <input type="text" id="panNumber" name="panNumber" pattern="[A-Z]{5}[0-9]{4}[A-Z]{1}" maxlength="10" required>
                            </div>
                        </div>

                        <div class="form-group full-width">
                            <label for="bankName">Bank Name *</label>
                            <div class="input-wrapper">
                                <span class="input-icon">🏦</span>
                                <input type="text" id="bankName" name="bankName" required>
                            </div>
                        </div>

                        <div class="form-group">
                            <label for="accountNumber">Account Number *</label>
                            <div class="input-wrapper">
                                <span class="input-icon">🔢</span>
                                <input type="text" id="accountNumber" name="accountNumber" required>
                            </div>
                        </div>

                        <div class="form-group">
                            <label for="ifscCode">IFSC Code *</label>
                            <div class="input-wrapper">
                                <span class="input-icon">🔤</span>
                                <input type="text" id="ifscCode" name="ifscCode" pattern="[A-Z]{4}[0-9]{7}" maxlength="11" required>
                            </div>
                        </div>

                        <div class="form-group">
                            <label for="accountType">Account Type *</label>
                            <div class="input-wrapper">
                                <span class="input-icon">💼</span>
                                <select id="accountType" name="accountType" required>
                                    <option value="">Select Account Type</option>
                                    <option value="savings">Savings</option>
                                    <option value="current">Current</option>
                                    <option value="salary">Salary Account</option>
                                </select>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Step 5: Documents Upload -->
                <div class="form-step" data-step="5">
                    <h2 class="step-title">📎 Documents Upload</h2>

                    <div class="form-grid">
                        <div class="form-group">
                            <label for="profilePhoto">Profile Photo *</label>
                            <div class="file-upload-wrapper">
                                <span class="upload-icon">📷</span>
                                <input type="file" id="profilePhoto" name="profilePhoto" accept="image/*" required>
                                <span class="file-label">Choose file</span>
                            </div>
                        </div>

                        <div class="form-group">
                            <label for="resume">Resume/CV *</label>
                            <div class="file-upload-wrapper">
                                <span class="upload-icon">📄</span>
                                <input type="file" id="resume" name="resume" accept=".pdf,.doc,.docx" required>
                                <span class="file-label">Choose file</span>
                            </div>
                        </div>

                        <div class="form-group">
                            <label for="idProof">ID Proof *</label>
                            <div class="file-upload-wrapper">
                                <span class="upload-icon">🪪</span>
                                <input type="file" id="idProof" name="idProof" accept=".pdf,image/*" required>
                                <span class="file-label">Choose file</span>
                            </div>
                        </div>

                        <div class="form-group">
                            <label for="educationCertificates">Education Certificates *</label>
                            <div class="file-upload-wrapper">
                                <span class="upload-icon">🎓</span>
                                <input type="file" id="educationCertificates" name="educationCertificates" accept=".pdf,image/*" required>
                                <span class="file-label">Choose file</span>
                            </div>
                        </div>

                        <div class="form-group">
                            <label for="experienceCertificate">Experience Certificate</label>
                            <div class="file-upload-wrapper">
                                <span class="upload-icon">💼</span>
                                <input type="file" id="experienceCertificate" name="experienceCertificate" accept=".pdf,image/*">
                                <span class="file-label">Choose file</span>
                            </div>
                        </div>

                        <div class="form-group">
                            <label for="otherDocuments">Other Documents</label>
                            <div class="file-upload-wrapper">
                                <span class="upload-icon">📁</span>
                                <input type="file" id="otherDocuments" name="otherDocuments" accept=".pdf,image/*,.doc,.docx">
                                <span class="file-label">Choose file</span>
                            </div>
                        </div>

                        <div class="form-group full-width">
                            <div class="declaration-wrapper">
                                <input type="checkbox" id="declaration" name="declaration" required>
                                <label for="declaration" class="declaration-label">
                                    I hereby declare that all the information provided above is true and correct to the best of my knowledge and belief. I understand that any false information may result in the rejection of this application or termination of employment. *
                                </label>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Navigation Buttons -->
                <div class="form-navigation">
                    <button type="button" class="btn btn-secondary" id="cancelBtn">Cancel</button>
                    <button type="button" class="btn btn-secondary" id="prevBtn" style="display: none;">Previous</button>
                    <button type="button" class="btn btn-primary" id="nextBtn">Next</button>
                    <button type="submit" class="btn btn-primary" id="submitBtn" style="display: none;">Submit</button>
                </div>
            </form>
        </div>
    </div>
</div>

<!-- Scripts -->
<script>const baseUrl = '<?= base_url() ?>';</script>
<script src="<?= base_url('assets/js/teacher_registration.js') ?>"></script>
