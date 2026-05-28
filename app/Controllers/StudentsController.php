<?php

namespace App\Controllers;

use CodeIgniter\Controller;

class StudentsController extends BaseController
{
    // Mocking dataset matching your React component's initial state array
    private function getMockStudents()
    {
        $session = session();
        if ($session->has('studentsData')) {
            return $session->get('studentsData');
        }

        $defaultStudents = [
            ['id' => 1, 'name' => 'Emma Johnson', 'email' => 'emma.johnson@bloomacademy.com', 'class' => '10-A', 'section' => 'A', 'rollNo' => '2024001', 'status' => 'active', 'avatar' => 'EJ', 'phone' => '+91 98765 11111', 'address' => '123 Main St, New Delhi', 'parentName' => 'Robert Johnson', 'parentPhone' => '+91 98765 11112', 'dob' => '2008-05-15', 'gender' => 'Female', 'bloodGroup' => 'O+'],
            ['id' => 2, 'name' => 'Liam Smith', 'email' => 'liam.smith@bloomacademy.com', 'class' => '10-A', 'section' => 'A', 'rollNo' => '2024002', 'status' => 'active', 'avatar' => 'LS', 'phone' => '+91 98765 11113', 'address' => '456 Oak Ave, Mumbai', 'parentName' => 'Mary Smith', 'parentPhone' => '+91 98765 11114', 'dob' => '2008-08-22', 'gender' => 'Male', 'bloodGroup' => 'A+'],
            ['id' => 3, 'name' => 'Olivia Brown', 'email' => 'olivia.brown@bloomacademy.com', 'class' => '10-B', 'section' => 'B', 'rollNo' => '2024003', 'status' => 'active', 'avatar' => 'OB', 'phone' => '+91 98765 11115', 'address' => '789 Pine Rd, Bangalore', 'parentName' => 'James Brown', 'parentPhone' => '+91 98765 11116', 'dob' => '2008-03-10', 'gender' => 'Female', 'bloodGroup' => 'B+'],
            ['id' => 4, 'name' => 'Noah Davis', 'email' => 'noah.davis@bloomacademy.com', 'class' => '10-A', 'section' => 'A', 'rollNo' => '2024004', 'status' => 'inactive', 'avatar' => 'ND', 'phone' => '+91 98765 11117', 'address' => '321 Elm St, Chennai', 'parentName' => 'Sarah Davis', 'parentPhone' => '+91 98765 11118', 'dob' => '2008-11-28', 'gender' => 'Male', 'bloodGroup' => 'AB+'],
            ['id' => 5, 'name' => 'Ava Wilson', 'email' => 'ava.wilson@bloomacademy.com', 'class' => '11-A', 'section' => 'A', 'rollNo' => '2024005', 'status' => 'active', 'avatar' => 'AW', 'phone' => '+91 98765 11119', 'address' => '654 Maple Dr, Hyderabad', 'parentName' => 'Tom Wilson', 'parentPhone' => '+91 98765 11120', 'dob' => '2007-07-05', 'gender' => 'Female', 'bloodGroup' => 'O+'],
        ];
        
        $session->set('studentsData', $defaultStudents);
        return $defaultStudents;
    }

    public function index()
    {
        $layoutData = [
            'title' => 'Students',
            'currentUser' => [
                'fullName' => 'Gourav',
                'email' => 'admin@bloom.com'
            ],
            'content' => view('student_view')
        ];

        return view('layouts/dashboard_layout', $layoutData);
    }

    public function register()
    {
        $layoutData = [
            'title' => 'Student Registration',
            'currentUser' => [
                'fullName' => 'Gourav',
                'email' => 'admin@bloom.com'
            ],
            'content' => view('student_registration')
        ];

        return view('layouts/dashboard_layout', $layoutData);
    }

    // Handle form submission to create a new student (POST)
    public function createStudent()
    {
        $post = $this->request->getPost();

        $session = session();
        $students = $session->get('studentsData') ?? $this->getMockStudents();

        $maxId = 0;
        foreach ($students as $s) {
            if ($s['id'] > $maxId) $maxId = $s['id'];
        }

        $newStudent = [
            'id' => $maxId + 1,
            'name' => $post['name'] ?? 'Unnamed',
            'email' => $post['email'] ?? '',
            'rollNo' => $post['rollNo'] ?? '',
            'class' => $post['class'] ?? '',
            'section' => $post['section'] ?? '',
            'status' => $post['status'] ?? 'active',
            'avatar' => strtoupper(substr($post['name'] ?? 'U', 0, 2)),
            'phone' => $post['phone'] ?? '',
            'address' => $post['address'] ?? '',
            'parentName' => $post['parentName'] ?? '',
            'parentPhone' => $post['parentPhone'] ?? '',
            'dob' => $post['dob'] ?? '',
            'gender' => $post['gender'] ?? '',
            'bloodGroup' => $post['bloodGroup'] ?? '',
        ];

        $students[] = $newStudent;
        $session->set('studentsData', array_values($students));

        $session->setFlashdata('success', 'Student registered successfully.');

        return redirect()->to(base_url('students'));
    }

    public function fetchStudents()
    {
        $students = $this->getMockStudents();
        
        // Retrieve Query Filters via GET requests
        $search = strtolower($this->request->getGet('search') ?? '');
        $class = $this->request->getGet('class') ?? '';
        $section = $this->request->getGet('section') ?? '';
        $page = (int)($this->request->getGet('page') ?? 1);
        $perPage = 5;

        // Apply dynamic processing filters
        $filtered = array_filter($students, function($student) use ($search, $class, $section) {
            $matchSearch = empty($search) || 
                          str_contains(strtolower($student['name']), $search) || 
                          str_contains(strtolower($student['email']), $search) || 
                          str_contains($student['rollNo'], $search);
            $matchClass = empty($class) || $student['class'] === $class;
            $matchSection = empty($section) || $student['section'] === $section;

            return $matchSearch && $matchClass && $matchSection;
        });

        $filtered = array_values($filtered); // Reset key arrays
        $totalItems = count($filtered);
        $totalPages = ceil($totalItems / $perPage);
        
        // Array Slice simulation for Server Side Pagination
        $offset = ($page - 1) * $perPage;
        $displayedStudents = array_slice($filtered, $offset, $perPage);

        // Core statistical numbers calculated inline
        $stats = [
            'total' => count($students),
            'active' => count(array_filter($students, fn($s) => $s['status'] === 'active')),
            'inactive' => count(array_filter($students, fn($s) => $s['status'] === 'inactive')),
            'class10' => count(array_filter($students, fn($s) => str_starts_with($s['class'], '10-'))),
        ];

        return $this->response->setJSON([
            'students' => $displayedStudents,
            'stats' => $stats,
            'pagination' => [
                'currentPage' => $page,
                'totalPages' => $totalPages,
                'totalItems' => $totalItems,
                'startItem' => $totalItems > 0 ? $offset + 1 : 0,
                'endItem' => min($offset + $perPage, $totalItems)
            ]
        ]);
    }

    public function updateStudent()
    {
        $session = session();
        $students = $this->getMockStudents();
        $formData = $this->request->getJSON(true);

        foreach ($students as &$student) {
            if ($student['id'] == $formData['id']) {
                $student = array_merge($student, $formData);
                break;
            }
        }

        $session->set('studentsData', $students);
        return $this->response->setJSON(['status' => 'success', 'message' => 'Student updated successfully!']);
    }

    public function deleteStudent()
    {
        $session = session();
        $students = $this->getMockStudents();
        $id = $this->request->getJSON(true)['id'] ?? null;

        $students = array_filter($students, fn($student) => $student['id'] != $id);
        $session->set('studentsData', array_values($students));

        return $this->response->setJSON(['status' => 'success', 'message' => 'Student deleted successfully!']);
    }

    public function processRegistration()
    {
        if (!$this->request->isAJAX()) {
            return $this->response->setStatusCode(403)->setJSON(['success' => false, 'message' => 'Invalid request']);
        }

        $data = $this->request->getPost();

        $rules = [
            'fullName' => 'required|min_length[3]|max_length[100]',
            'email' => 'required|valid_email|max_length[100]',
            'mobileNumber' => 'required|regex_match[/^[0-9\+\s]{10,15}$/]|min_length[10]',
            'dateOfBirth' => 'required|valid_date[Y-m-d]',
            'gender' => 'required|in_list[male,female,other]',
            'nationality' => 'required|max_length[50]',
            'address' => 'required|max_length[255]',
            'state' => 'required|max_length[50]',
            'city' => 'required|max_length[50]',
            'pincode' => 'required|exact_length[6]|numeric',
            'class' => 'required|in_list[1,2,3,4,5,6,7,8,9,10,11,12]',
            'section' => 'required|in_list[A,B,C,D]',
            'admissionNumber' => 'required|max_length[20]',
            'admissionDate' => 'required|valid_date[Y-m-d]',
            'parentName' => 'required|min_length[3]|max_length[100]',
            'relationship' => 'required|in_list[father,mother,guardian]',
            'parentContact' => 'required|regex_match[/^[0-9\+\s]{10,15}$/]|min_length[10]',
        ];

        if (!$this->validate($rules)) {
            return $this->response->setJSON([
                'success' => false,
                'errors' => $this->validator->getErrors()
            ]);
        }

        $session = session();
        $students = $session->get('studentsData') ?? [];

        $student = [
            'id' => time(),
            'admissionNumber' => $data['admissionNumber'],
            'fullName' => $data['fullName'],
            'email' => $data['email'],
            'mobileNumber' => $data['mobileNumber'],
            'dateOfBirth' => $data['dateOfBirth'],
            'gender' => $data['gender'],
            'bloodGroup' => $data['bloodGroup'] ?? '',
            'nationality' => $data['nationality'],
            'studentId' => $data['studentId'] ?? '',
            'address' => $data['address'],
            'state' => $data['state'],
            'city' => $data['city'],
            'pincode' => $data['pincode'],
            'class' => $data['class'],
            'section' => $data['section'],
            'admissionDate' => $data['admissionDate'],
            'previousSchool' => $data['previousSchool'] ?? '',
            'parentName' => $data['parentName'],
            'relationship' => $data['relationship'],
            'parentContact' => $data['parentContact'],
            'parentOccupation' => $data['parentOccupation'] ?? '',
            'parentEmail' => $data['parentEmail'] ?? '',
            'alternateNumber' => $data['alternateNumber'] ?? '',
            'status' => 'active',
            'avatar' => substr($data['fullName'], 0, 2),
            'createdAt' => date('Y-m-d H:i:s'),
        ];

        $students[] = $student;
        $session->set('studentsData', $students);

        return $this->response->setJSON([
            'success' => true,
            'message' => 'Student registered successfully!',
            'admissionNumber' => $data['admissionNumber']
        ]);
    }
}
