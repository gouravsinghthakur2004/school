<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Bloom Academy</title>

    <!-- CSS File -->
    <link rel="stylesheet" href="<?= base_url('assets/css/home.css') ?>">
   
</head>
<body>

<div class="landing-page">

    <!-- Navbar -->
    <nav class="landing-navbar">

        <div class="navbar-container">

            <div class="navbar-brand">
                <span class="brand-icon">🌿</span>
                <span class="brand-name">Bloom Academy</span>
            </div>

            <div class="navbar-nav">

                <a href="#home" class="nav-link active">
                    Home
                </a>

                <a href="#about" class="nav-link">
                    About
                </a>

                <a href="#contact" class="nav-link">
                    Contact
                </a>

                <a href="<?= base_url('login') ?>" class="nav-link">
                    Login
                </a>

                <a href="<?= base_url('signup') ?>" class="btn btn-primary-nav">
                    Sign Up
                </a>

            </div>

        </div>

    </nav>

    <!-- Hero Section -->
    <section id="home" class="hero-section">

        <div class="hero-container">

            <div class="hero-badge">

                <span class="badge-icon">🌱</span>

                <span class="badge-text">
                    Nurturing Growth Through Education
                </span>

            </div>

            <h1 class="hero-title">
                Welcome to a Better Learning Environment
            </h1>

            <p class="hero-description">
                A gentle and intuitive platform designed to simplify school management,
                letting educators focus on what matters most helping students bloom.
            </p>

            <div class="hero-buttons">

                <a href="<?= base_url('signup') ?>" class="btn btn-primary btn-large">
                    Get Started
                </a>

                <a href="#about" class="btn btn-outline btn-large">
                    Learn More
                </a>

            </div>

        </div>

    </section>

    <!-- Features Section -->
    <section id="about" class="features-section">

        <div class="features-container">

            <div class="features-header">

                <h2 class="features-title">
                    Designed with Care
                </h2>

                <p class="features-subtitle">
                    Simple tools that make managing your school feel effortless and peaceful.
                </p>

            </div>

            <div class="features-grid">

                <!-- Feature 1 -->
                <div class="feature-card">

                    <div class="feature-icon">🌸</div>

                    <h3 class="feature-title">
                        Student Wellness
                    </h3>

                    <p class="feature-description">
                        Track attendance, grades, and personal growth with a gentle, holistic approach.
                    </p>

                </div>

                <!-- Feature 2 -->
                <div class="feature-card">

                    <div class="feature-icon">📚</div>

                    <h3 class="feature-title">
                        Learning Resources
                    </h3>

                    <p class="feature-description">
                        Organize courses, assignments, and materials in a calm, organized space.
                    </p>

                </div>

                <!-- Feature 3 -->
                <div class="feature-card">

                    <div class="feature-icon">💬</div>

                    <h3 class="feature-title">
                        Gentle Communication
                    </h3>

                    <p class="feature-description">
                        Connect teachers, students, and parents through thoughtful messaging.
                    </p>

                </div>

                <!-- Feature 4 -->
                <div class="feature-card">

                    <div class="feature-icon">📊</div>

                    <h3 class="feature-title">
                        Peaceful Insights
                    </h3>

                    <p class="feature-description">
                        Understand your school's progress with clear, calming reports and analytics.
                    </p>

                </div>

            </div>

        </div>

    </section>

    <!-- CTA Section -->
    <section class="cta-section">

        <div class="cta-container">

            <h2 class="cta-title">
                Start Your Journey Today
            </h2>

            <p class="cta-description">
                Join a community of educators who believe in creating nurturing learning environments.
            </p>

            <div class="cta-buttons">

                <a href="<?= base_url('signup') ?>" class="btn btn-primary btn-large cta-btn">
                    Create Account
                </a>

                <a href="#contact" class="btn btn-outline btn-large cta-btn">
                    Contact Us
                </a>

            </div>

        </div>

    </section>

    <!-- Footer -->
    <footer id="contact" class="landing-footer">

        <div class="footer-container">

            <div class="footer-brand">

                <span class="footer-icon">🌿</span>

                <span class="footer-name">
                    Bloom Academy
                </span>

            </div>

            <p class="footer-tagline">
                Nurturing Growth Through Education
            </p>

            <div class="footer-links">

                <a href="#" class="footer-link">
                    Privacy
                </a>

                <a href="#" class="footer-link">
                    Terms
                </a>

                <a href="#contact" class="footer-link">
                    Contact
                </a>

            </div>

            <p class="footer-copyright">
                © 2024 Bloom Academy. Made with care.
            </p>

        </div>

    </footer>

</div>

</body>
</html>