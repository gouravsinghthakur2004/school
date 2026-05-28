<?php

use CodeIgniter\Router\RouteCollection;

/** @var RouteCollection $routes */
$routes->get('/', 'Home::index');
$routes->get('/signup', 'Signup::index');
$routes->get('/login', 'Login::index');
$routes->get('/dashboard', 'Dashboard::index');
$routes->get('analytics', 'Analytics::index');


//students routes
$routes->get('students', 'StudentsController::index');
$routes->get('students/fetch', 'StudentsController::fetchStudents');
$routes->post('students/update', 'StudentsController::updateStudent');
$routes->post('students/delete', 'StudentsController::deleteStudent');

// Student registration routes
$routes->get('student-registration', 'StudentsController::register');
$routes->post('students/create', 'StudentsController::createStudent');
// Student Multi-Step Registration
$routes->post('students/process-registration', 'StudentsController::processRegistration');



//teachers routes
$routes->get('teachers', 'TeachersController::index');

// API Data Endpoints (AJAX)
$routes->get('api/teachers', 'TeachersController::getTeachers');
$routes->post('api/teachers/update', 'TeachersController::updateTeacher');
$routes->post('api/teachers/delete', 'TeachersController::deleteTeacher');



// Teacher registration routes
$routes->get('teacher-registration', 'TeachersController::register');
$routes->post('teachers/create', 'TeachersController::createTeacher');
// Teacher Multi-Step Registration
$routes->post('teachers/process-registration', 'TeachersController::processRegistration');

//courses routes

$routes->get('courses', 'Courses::index');
$routes->get('courses/getCourse/(:num)', 'Courses::getCourse/$1');
$routes->post('courses/update/(:num)', 'Courses::update/$1');
$routes->post('courses/delete/(:num)', 'Courses::delete/$1');


// Course registration routes
$routes->get('course_registration', 'CourseController::create');
$routes->get('course-registration', 'CourseController::create');
$routes->post('courses/store', 'CourseController::store');


// Attendance Routes
$routes->get('attendance', 'AttendanceController::index');
$routes->get('attendance/get_students', 'AttendanceController::getStudents');

// Reports Dashboard Route
$routes->get('reports', 'Reports::index');

// Fees Management Routes

$routes->group('fees', function($routes) {
    $routes->get('/', 'Fees::index');
    $routes->post('process-payment', 'Fees::processPayment'); // Ready for database persistence upgrades
});


//messages route
$routes->get('messages', 'Messages::index');


// Calendar Routes

$routes->get('calendar', 'Calendar::index');

// API Endpoint routes for Calendar Actions
$routes->group('api', function($routes) {
    $routes->get('events', 'Calendar::getEvents');
    $routes->post('events', 'Calendar::addEvent');
    $routes->put('events/(:num)', 'Calendar::updateEvent/$1');
    $routes->delete('events/(:num)', 'Calendar::deleteEvent/$1');
});

// Profile and Settings Routes

$routes->get('profile', 'ProfileController::index');
$routes->post('profile/update', 'ProfileController::updateProfile');
$routes->post('profile/change-password', 'ProfileController::changePassword');

//
$routes->get('settings', 'SettingsController::index');