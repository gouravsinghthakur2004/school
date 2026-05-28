<?php

namespace App\Controllers;

use App\Controllers\BaseController;

class CourseController extends BaseController
{
    public function index()
    {
        $layoutData = [
            'title' => 'Courses',
            'currentUser' => [
                'fullName' => 'Gourav',
                'email' => 'admin@bloom.com'
            ],
            'content' => view('courses_view')
        ];

        return view('layouts/dashboard_layout', $layoutData);
    }

    public function create()
    {
        $viewData = [
            'teachers' => [
                'Dr. Rajesh Kumar (Science)',
                'Mrs. Priya Sharma (Mathematics)',
                'Mr. Amit Verma (English)',
                'Mrs. Sunita Gupta (Hindi)',
                'Dr. Vikram Singh (Computer Science)',
                'Mrs. Kavita Reddy (Science)',
                'Mr. Rahul Mehra (Social Science)',
                'Mrs. Kiran Bhat (Social Science)',
                'Mr. Sanjay Desai (Physical Education)',
                'Mrs. Meena Joshi (Arts)',
                'Dr. Deepak Rao (Science)',
                'Mr. Prakash Iyer (Computer Science)',
            ],
            'title' => 'Course Registration'
        ];

        $layoutData = [
            'title' => 'Course Registration',
            'currentUser' => [
                'fullName' => 'Gourav',
                'email' => 'admin@bloom.com'
            ],
            'content' => view('course_registration', $viewData)
        ];

        return view('layouts/dashboard_layout', $layoutData);
    }

    public function store()
    {
        $courseData = $this->request->getPost();

        if (empty($courseData['courseName']) || empty($courseData['courseCode']) ||
            empty($courseData['department']) || empty($courseData['level']) ||
            empty($courseData['teacher'])) {
            return redirect()->back()->with('error', 'Please fill in all required fields marked with *');
        }

        $session = session();
        $courses = $session->get('coursesData') ?? [];

        $maxId = 0;
        foreach ($courses as $course) {
            if ($course['id'] > $maxId) {
                $maxId = $course['id'];
            }
        }

        $newCourse = [
            'id' => $maxId + 1,
            'name' => $courseData['courseName'],
            'code' => $courseData['courseCode'],
            'department' => $courseData['department'],
            'instructor' => $courseData['teacher'] ?? 'TBD',
            'level' => $courseData['level'] ?? 'Beginner',
            'credits' => $courseData['credits'] ?? 0,
            'duration' => $courseData['duration'] ?? 'N/A',
            'students' => $courseData['students'] ?? 0,
            'status' => $courseData['status'] ?? 'active',
            'description' => $courseData['description'] ?? '',
        ];

        $courses[] = $newCourse;
        $session->set('coursesData', array_values($courses));

        return redirect()->to('/courses')->with('success', 'Course added successfully!');
    }
}