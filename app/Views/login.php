<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <title>Login - Bloom Academy</title>

    <link rel="stylesheet" href="<?= base_url('assets/css/login.css') ?>">
  
</head>
<body>

<div class="login-page">

    <div class="auth-container">

        <div class="auth-card">

            <div class="auth-card-header">

                <a href="<?= base_url('/') ?>" class="auth-back-link">
                    ← Back to Home
                </a>

                <div class="auth-icon">🔐</div>

                <h1>Welcome Back</h1>

                <p>Sign in to access your dashboard</p>

            </div>

            <div class="auth-card-body">

                <form id="loginForm">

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
                                   placeholder="Enter your password">

                            <button type="button"
                                    class="password-toggle"
                                    onclick="togglePassword()">
                                👁️
                            </button>

                        </div>

                    </div>

                    <div class="form-options">

                        <label class="checkbox-label">

                            <input type="checkbox" id="rememberMe">

                            <span>Remember me</span>

                        </label>

                        <a href="#" class="forgot-link">
                            Forgot password?
                        </a>

                    </div>

                    <button type="submit"
                            class="btn btn-primary auth-submit btn-large">
                        Sign In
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

                    Don't have an account?

                    <a href="<?= base_url('signup') ?>">
                        Sign up here
                    </a>

                </div>

            </div>

        </div>

    </div>

</div>

<script src="<?= base_url('assets/js/login.js') ?>"></script>

</body>
</html>