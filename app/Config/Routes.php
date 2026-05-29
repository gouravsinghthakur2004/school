<?php

use CodeIgniter\Router\RouteCollection;

/** @var RouteCollection $routes */


// =========================================
// HOME & AUTH ROUTES
// =========================================
$routes->get('/', 'Home::index');
$routes->get('/signup', 'Signup::index');
$routes->get('/login', 'Login::index');


// =========================================
// DASHBOARD & ANALYTICS ROUTES
// =========================================
$routes->get('/dashboard', 'Dashboard::index');
$routes->get('analytics', 'Analytics::index');


// =========================================
// STUDENTS ROUTES
// =========================================
$routes->get('students', 'StudentsController::index');
$routes->get('students/fetch', 'StudentsController::fetchStudents');

// Fix: students.js ke edit form submit se connect karne ke liye bind kiya id ke bina aur controller ke method se match kiya
$routes->post('students/update', 'StudentsController::updateStudentData/0');
$routes->post('students/update/(:num)', 'StudentsController::updateStudentData/$1');
$routes->post('students/delete', 'StudentsController::deleteStudent');

// Student Add/Edit/View Separate Pages
$routes->get('students/add', 'StudentsController::addStudent');
$routes->get('students/view/(:num)', 'StudentsController::viewStudent/$1');
$routes->post('students/save', 'StudentsController::saveStudent');
$routes->get('students/edit/(:num)', 'StudentsController::editStudent/$1');

// Student Registration & Multi-Step Routes
$routes->get('student-registration', 'StudentsController::register');
$routes->post('students/create', 'StudentsController::createStudent');
$routes->post('students/process-registration', 'StudentsController::processRegistration');


// =========================================
// TEACHERS ROUTES
// =========================================
$routes->get('teachers', 'TeachersController::index');
$routes->get('teachers/fetch', 'TeachersController::getTeachers');

// API Data Endpoints (AJAX)
$routes->post('teachers/update', 'TeachersController::updateTeacherData/0');
$routes->post('teachers/update/(:num)', 'TeachersController::updateTeacherData/$1');
$routes->post('teachers/delete', 'TeachersController::deleteTeacher');

// Teacher Add/Edit/View Separate Pages
$routes->get('teachers/add', 'TeachersController::addTeacher');
$routes->get('teachers/view/(:num)', 'TeachersController::viewTeacher/$1');
$routes->post('teachers/save', 'TeachersController::saveTeacher');
$routes->get('teachers/edit/(:num)', 'TeachersController::editTeacher/$1');

// Teacher Registration & Multi-Step Routes
$routes->get('teacher-registration', 'TeachersController::register');
$routes->post('teachers/create', 'TeachersController::createTeacher');
$routes->post('teachers/processRegistration', 'TeachersController::processRegistration');


// =========================================
// COURSES ROUTES
// =========================================
$routes->get('courses', 'Courses::index');
$routes->get('courses/fetch', 'Courses::fetchCourses');
$routes->get('courses/add', 'Courses::addCourse');
$routes->get('courses/view/(:num)', 'Courses::viewCourse/$1');
$routes->get('courses/edit/(:num)', 'Courses::editCourse/$1');
$routes->post('courses/save', 'Courses::saveCourse');
$routes->post('courses/update/(:num)', 'Courses::updateCourseRedirect/$1');
$routes->post('courses/delete/(:num)', 'Courses::delete/$1');

// Legacy API Routes (kept for compatibility)
$routes->get('courses/getCourse/(:num)', 'Courses::getCourse/$1');

// Course Registration Routes (Multi-step form)
$routes->get('course_registration', 'CourseController::create');
$routes->get('course-registration', 'CourseController::create');
$routes->post('courses/store', 'CourseController::store');


// =========================================
// ATTENDANCE ROUTES
// =========================================
$routes->get('attendance', 'AttendanceController::index');
$routes->get('attendance/get_students', 'AttendanceController::getStudents');


// =========================================
// REPORTS DASHBOARD ROUTE
// =========================================
$routes->get('reports', 'Reports::index');


// =========================================
// FEES MANAGEMENT ROUTES
// =========================================
$routes->group('fees', function($routes) {
    $routes->get('/', 'Fees::index');
    $routes->post('process-payment', 'Fees::processPayment'); 
});


// =========================================
// MESSAGES ROUTE
// =========================================
$routes->get('messages', 'Messages::index');


// =========================================
// CALENDAR ROUTES
// =========================================
$routes->get('calendar', 'Calendar::index');
$routes->get('calendar/add', 'Calendar::addEventPage');
$routes->get('calendar/view/(:num)', 'Calendar::viewEvent/$1');
$routes->get('calendar/edit/(:num)', 'Calendar::editEventPage/$1');
$routes->post('calendar/events/save', 'Calendar::saveEvent');
$routes->post('calendar/events/update/(:num)', 'Calendar::updateEventRedirect/$1');

// Legacy API Routes (kept for compatibility with existing frontend)
$routes->group('api', function($routes) {
    $routes->get('events', 'Calendar::getEvents');
    $routes->post('events', 'Calendar::addEvent');
    $routes->put('events/(:num)', 'Calendar::updateEvent/$1');
    $routes->delete('events/(:num)', 'Calendar::deleteEvent/$1');
});


// =========================================
// PROFILE & SETTINGS ROUTES
// =========================================
$routes->get('profile', 'ProfileController::index');
$routes->post('profile/update', 'ProfileController::updateProfile');
$routes->post('profile/change-password', 'ProfileController::changePassword');

// Settings Route
$routes->get('settings', 'SettingsController::index');