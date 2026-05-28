<?php

namespace App\Controllers;

class Courses extends BaseController
{
    private function getMockCourses()
    {
        $session = session();
        if ($session->has('coursesData')) {
            return $session->get('coursesData');
        }

        $defaultCourses = [
            ['id' => 1, 'name' => 'Mathematics', 'code' => 'MATH101', 'department' => 'Mathematics', 'instructor' => 'Mrs. Priya Sharma', 'level' => 'Beginner', 'credits' => 4, 'duration' => '40 hours', 'students' => 24, 'status' => 'active', 'description' => 'Fundamentals of algebra, geometry, and number theory.'],
            ['id' => 2, 'name' => 'Science', 'code' => 'SCI102', 'department' => 'Science', 'instructor' => 'Dr. Rajesh Kumar', 'level' => 'Intermediate', 'credits' => 5, 'duration' => '45 hours', 'students' => 21, 'status' => 'active', 'description' => 'Concepts in physics, chemistry, and biology for middle school learners.'],
            ['id' => 3, 'name' => 'English Literature', 'code' => 'ENG103', 'department' => 'English', 'instructor' => 'Mr. Amit Verma', 'level' => 'Advanced', 'credits' => 3, 'duration' => '32 hours', 'students' => 18, 'status' => 'active', 'description' => 'Analysis of prose, poetry, and drama with reading comprehension practice.'],
            ['id' => 4, 'name' => 'Computer Science', 'code' => 'CS104', 'department' => 'Computer Science', 'instructor' => 'Dr. Vikram Singh', 'level' => 'Intermediate', 'credits' => 4, 'duration' => '38 hours', 'students' => 16, 'status' => 'active', 'description' => 'Programming logic, algorithms, and introductory computer systems.'],
            ['id' => 5, 'name' => 'Social Science', 'code' => 'SOC105', 'department' => 'Social Science', 'instructor' => 'Mrs. Kiran Bhat', 'level' => 'Beginner', 'credits' => 3, 'duration' => '30 hours', 'students' => 22, 'status' => 'inactive', 'description' => 'History, geography, and civics for a strong social studies foundation.'],
        ];

        $session->set('coursesData', $defaultCourses);
        return $defaultCourses;
    }

    private function saveCourses(array $courses)
    {
        session()->set('coursesData', array_values($courses));
    }

    public function index()
    {
        $courses = $this->getMockCourses();

        $searchTerm = strtolower($this->request->getGet('search') ?? '');
        $department = $this->request->getGet('department') ?? '';
        $level      = $this->request->getGet('level') ?? '';
        $status     = $this->request->getGet('status') ?? '';

        $filtered = array_filter($courses, function ($course) use ($searchTerm, $department, $level, $status) {
            $matchSearch = empty($searchTerm)
                || str_contains(strtolower($course['name']), $searchTerm)
                || str_contains(strtolower($course['code']), $searchTerm)
                || str_contains(strtolower($course['instructor']), $searchTerm);
            $matchDepartment = empty($department) || $course['department'] === $department;
            $matchLevel = empty($level) || $course['level'] === $level;
            $matchStatus = empty($status) || $course['status'] === $status;
            return $matchSearch && $matchDepartment && $matchLevel && $matchStatus;
        });

        $viewData = [
            'courses' => array_values($filtered),
            'pager' => null,
            'total_courses' => count($courses),
            'active_courses' => count(array_filter($courses, fn($c) => $c['status'] === 'active')),
            'total_students' => array_sum(array_column($courses, 'students')),
            'total_depts' => count(array_unique(array_column($courses, 'department'))),
            'filters' => [
                'search' => $this->request->getGet('search') ?? '',
                'department' => $department,
                'level' => $level,
                'status' => $status,
            ],
        ];

        $layoutData = [
            'title' => 'Courses',
            'currentUser' => [
                'fullName' => 'Gourav',
                'email' => 'admin@bloom.com'
            ],
            'content' => view('courses_view', $viewData)
        ];

        return view('layouts/dashboard_layout', $layoutData);
    }

    public function getCourse($id)
    {
        $courses = $this->getMockCourses();

        foreach ($courses as $course) {
            if ($course['id'] == $id) {
                return $this->response->setJSON($course);
            }
        }

        return $this->response->setStatusCode(404)->setJSON(['error' => 'Course not found']);
    }

    public function update($id)
    {
        $courses = $this->getMockCourses();
        $updated = false;
        $data = $this->request->getPost();

        foreach ($courses as &$course) {
            if ($course['id'] == $id) {
                $course['code'] = $data['code'] ?? $course['code'];
                $course['name'] = $data['name'] ?? $course['name'];
                $course['department'] = $data['department'] ?? $course['department'];
                $course['instructor'] = $data['instructor'] ?? $course['instructor'];
                $course['credits'] = $data['credits'] ?? $course['credits'];
                $course['duration'] = $data['duration'] ?? $course['duration'];
                $course['students'] = $data['students'] ?? $course['students'];
                $course['status'] = $data['status'] ?? $course['status'];
                $course['description'] = $data['description'] ?? $course['description'];
                $updated = true;
                break;
            }
        }

        if ($updated) {
            $this->saveCourses($courses);
            return $this->response->setJSON(['success' => true, 'message' => 'Course updated successfully!']);
        }

        return $this->response->setJSON(['success' => false, 'message' => 'Failed to update course.']);
    }

    public function delete($id)
    {
        $courses = $this->getMockCourses();
        $filtered = array_filter($courses, fn($course) => $course['id'] != $id);

        if (count($filtered) === count($courses)) {
            return $this->response->setJSON(['success' => false, 'message' => 'Course not found.']);
        }

        $this->saveCourses($filtered);
        return $this->response->setJSON(['success' => true, 'message' => 'Course deleted successfully!']);
    }
}
