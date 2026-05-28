<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Signup - Bloom Academy</title>

    <link rel="stylesheet" href="<?= base_url('assets/css/signup.css') ?>">
    
    
</head>
<body>

<div class="signup-page">

    <div class="auth-container">

        <div class="auth-card">

            <div class="auth-card-header">

                <a href="<?= base_url('/') ?>" class="auth-back-link">
                    ← Back to Home
                </a>

                <div class="auth-icon">✨</div>

                <h1>Create Account</h1>

                <p>Join Bloom Academy today</p>

            </div>

            <div class="auth-card-body">

                <form id="signupForm">

                    <div class="form-group">
                        <label class="form-label">Full Name</label>

                        <input type="text"
                               id="fullName"
                               class="form-input"
                               placeholder="Enter your full name">
                    </div>

                    <div class="form-group">

                        <label class="form-label">Email Address</label>

                        <input type="email"
                               id="email"
                               class="form-input"
                               placeholder="Enter your email">
                    </div>

                    <div class="form-group">

                        <label class="form-label">Password</label>

                        <div class="password-input-wrapper">

                            <input type="password"
                                   id="password"
                                   class="form-input"
                                   placeholder="Create password">

                            <button type="button"
                                    class="password-toggle"
                                    onclick="togglePassword('password')">
                                👁️
                            </button>

                        </div>

                        <div class="password-strength">

                            <div class="strength-bar">
                                <div class="strength-fill" id="strengthFill"></div>
                            </div>

                            <span class="strength-label" id="strengthLabel">
                                Weak
                            </span>

                        </div>

                    </div>

                    <div class="form-group">

                        <label class="form-label">Confirm Password</label>

                        <div class="password-input-wrapper">

                            <input type="password"
                                   id="confirmPassword"
                                   class="form-input"
                                   placeholder="Confirm password">

                            <button type="button"
                                    class="password-toggle"
                                    onclick="togglePassword('confirmPassword')">
                                👁️
                            </button>

                        </div>

                        <div class="form-error" id="passwordError"></div>

                    </div>

                    <div class="form-group">

                        <label class="form-label">I am a...</label>

                        <select id="role" class="form-input">

                            <option value="">Select your role</option>

                            <option value="admin">🏫 School Administrator</option>

                            <option value="teacher">👨‍🏫 Teacher</option>

                            <option value="student">👨‍🎓 Student</option>

                            <option value="parent">👨‍👩‍👧 Parent</option>

                        </select>

                    </div>

                    <div class="form-group">

                        <label class="checkbox-label">

                            <input type="checkbox" id="agreeTerms">

                            <span>
                                I agree to the Terms & Conditions
                            </span>

                        </label>

                    </div>

                    <button type="submit"
                            class="btn btn-primary auth-submit btn-large">
                        Create Account
                    </button>

                </form>

                <div class="auth-divider">
                    <span>OR</span>
                </div>

                <div class="auth-social">

                    <button type="button" class="btn-social">
                        <span>📘</span>
                        Continue with Google
                    </button>

                </div>

                <div class="form-link">

                    Already have an account?

                    <a href="<?= base_url('login') ?>">
                        Sign in here
                    </a>

                </div>

            </div>

        </div>

    </div>

</div>

<script src="<?= base_url('assets/js/signup.js') ?>"></script>

</body>
</html>