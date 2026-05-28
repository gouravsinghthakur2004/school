<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title><?= esc($title ?? 'Dashboard') ?></title>

    <!-- Unified Theme System (load first) -->
    <link rel="stylesheet" href="<?= base_url('assets/css/theme.css') ?>">

    <!-- Legacy CSS for dashboard layout -->
    <link class="js-meta-tag" rel="stylesheet" href="<?= base_url('assets/css/dashboard_layout.css') ?>">
    <link rel="stylesheet" href="<?= base_url('assets/css/index.css') ?>">
    <link rel="stylesheet" href="<?= base_url('assets/css/dashboard.css') ?>">

    <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
</head>
<body>

<?php
$user_display_name = !empty($currentUser['fullName']) ? $currentUser['fullName'] : (!empty($currentUser['email']) ? $currentUser['email'] : 'User');
$user_initials     = !empty($currentUser['fullName']) ? strtoupper(substr($currentUser['fullName'], 0, 2)) : 'AD';

$sidebarItems = [
    'Menu' => [
        ['icon' => '🏠', 'text' => 'Dashboard',  'href' => 'dashboard'],
        ['icon' => '📊', 'text' => 'Analytics',  'href' => 'analytics'],
        ['icon' => '👥', 'text' => 'Students',   'href' => 'students'],
        ['icon' => '👨‍🏫', 'text' => 'Teachers',   'href' => 'teachers'],
        ['icon' => '📚', 'text' => 'Courses',    'href' => 'courses'],
        ['icon' => '📅', 'text' => 'Attendance', 'href' => 'attendance'],
    ],
    'School' => [
        ['icon' => '📊', 'text' => 'Reports',  'href' => 'reports'],
        ['icon' => '💰', 'text' => 'Fees',     'href' => 'fees'],
        ['icon' => '📧', 'text' => 'Messages', 'href' => 'messages'],
        ['icon' => '📅', 'text' => 'Calendar', 'href' => 'calendar'],
    ],
    'Account' => [
        ['icon' => '👤', 'text' => 'Profile',  'href' => 'profile'],
        ['icon' => '⚙️', 'text' => 'Settings', 'href' => 'settings'],
    ]
];

$academicYears = [
    ['year' => '2024-25', 'label' => '2024-25 (Current)', 'date' => 'April 2024 - March 2025', 'current' => true],
    ['year' => '2023-24', 'label' => '2023-24',           'date' => 'April 2023 - March 2024', 'current' => false],
    ['year' => '2022-23', 'label' => '2022-23',           'date' => 'April 2022 - March 2023', 'current' => false],
    ['year' => '2021-22', 'label' => '2021-22',           'date' => 'April 2021 - March 2022', 'current' => false],
];
?>

<div class="dashboard">
    <?= view('layouts/sidebar', ['sidebarItems' => $sidebarItems]) ?>

    <main class="dashboard-main">
        
        <?= view('layouts/header', [
            'academicYears' => $academicYears,
            'user_initials' => $user_initials,
            'user_display_name' => $user_display_name,
            'title' => $title ?? null,
        ]) ?>

        <div class="page-content-wrapper">
            <?= $content ?>
        </div>

    </main>
</div>

<div id="globalToast" class="toast-notification" style="display: none;">
    <span id="toastIconSlot" class="toast-icon"></span>
    <span id="toastMessageSlot" class="toast-message"></span>
    <button id="toastCloseBtn" class="toast-close">×</button>
</div>

<script src="<?= base_url('assets/js/dashboard_layout.js') ?>"></script>

</body>
</html>