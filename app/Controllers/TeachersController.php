<?php

namespace App\Controllers;

use CodeIgniter\Controller;

class TeachersController extends BaseController
{
    // Mocking database dataset matching the initial state
    private function getMockTeachers()
    {
        $session = session();
        if ($session->has('teachersData')) {
            return $session->get('teachersData');
        }

        $defaultTeachers = [
            ['id' => 1, 'name' => 'Dr. Rajesh Kumar', 'email' => 'rajesh.kumar@bloomacademy.com', 'employeeId' => 'BA2024001', 'department' => 'Science', 'designation' => 'Senior Teacher', 'contact' => '+91 98765 43210', 'qualification' => 'M.Sc., Ph.D.', 'experience' => '15 years', 'status' => 'active', 'avatar' => 'RK'],
            ['id' => 2, 'name' => 'Mrs. Priya Sharma', 'email' => 'priya.sharma@bloomacademy.com', 'employeeId' => 'BA2024002', 'department' => 'Mathematics', 'designation' => 'Head Teacher', 'contact' => '+91 98765 43211', 'qualification' => 'M.Sc. Mathematics', 'experience' => '12 years', 'status' => 'active', 'avatar' => 'PS'],
            ['id' => 3, 'name' => 'Mr. Amit Verma', 'email' => 'amit.verma@bloomacademy.com', 'employeeId' => 'BA2024003', 'department' => 'English', 'designation' => 'Senior Teacher', 'contact' => '+91 98765 43212', 'qualification' => 'M.A. English', 'experience' => '10 years', 'status' => 'active', 'avatar' => 'AV'],
            ['id' => 4, 'name' => 'Mrs. Sunita Gupta', 'email' => 'sunita.gupta@bloomacademy.com', 'employeeId' => 'BA2024004', 'department' => 'Hindi', 'designation' => 'Teacher', 'contact' => '+91 98765 43213', 'qualification' => 'M.A. Hindi', 'experience' => '8 years', 'status' => 'on-leave', 'avatar' => 'SG'],
            ['id' => 5, 'name' => 'Dr. Vikram Singh', 'email' => 'vikram.singh@bloomacademy.com', 'employeeId' => 'BA2024005', 'department' => 'Computer Science', 'designation' => 'Head Teacher', 'contact' => '+91 98765 43214', 'qualification' => 'M.Tech., Ph.D.', 'experience' => '18 years', 'status' => 'active', 'avatar' => 'VS']
        ];

        $session->set('teachersData', $defaultTeachers);
        return $defaultTeachers;
    }

    public function index()
    {
        // Render teacher_view inside dashboard layout
        $layoutData = [
            'title' => 'Teachers',
            'currentUser' => [
                'fullName' => 'Gourav',
                'email' => 'admin@bloom.com'
            ],
            'content' => view('teacher_view')
        ];

        return view('layouts/dashboard_layout', $layoutData);
    }

    // Show registration form inside dashboard layout
    public function register()
    {
        $layoutData = [
            'title' => 'Register Teacher',
            'currentUser' => [
                'fullName' => 'Gourav',
                'email' => 'admin@bloom.com'
            ],
            'content' => view('teacher_registration')
        ];

        return view('layouts/dashboard_layout', $layoutData);
    }

    // Handle form submission to create a new teacher (POST)
    public function createTeacher()
    {
        $post = $this->request->getPost();

        $session = session();
        $teachers = $session->get('teachersData') ?? $this->getMockTeachers();

        $maxId = 0;
        foreach ($teachers as $t) {
            if ($t['id'] > $maxId) $maxId = $t['id'];
        }

        $newTeacher = [
            'id' => $maxId + 1,
            'name' => $post['name'] ?? 'Unnamed',
            'email' => $post['email'] ?? '',
            'employeeId' => $post['employeeId'] ?? '',
            'department' => $post['department'] ?? '',
            'designation' => $post['designation'] ?? '',
            'contact' => $post['contact'] ?? '',
            'qualification' => $post['qualification'] ?? '',
            'experience' => $post['experience'] ?? '',
            'status' => $post['status'] ?? 'active',
            'avatar' => strtoupper(substr($post['name'] ?? 'U', 0, 2)),
        ];

        $teachers[] = $newTeacher;
        $session->set('teachersData', array_values($teachers));

        $session->setFlashdata('success', 'Teacher registered successfully.');

        return redirect()->to(base_url('teachers'));
    }

    public function getTeachers()
    {
        $teachers = $this->getMockTeachers();
        return $this->response->setJSON($teachers);
    }

    public function updateTeacher()
    {
        $post = $this->request->getPost();
        $id = $post['id'] ?? null;

        if (!$id) {
            return $this->response->setJSON(['status' => 'error', 'message' => 'No ID provided']);
        }

        $session = session();
        $teachers = $this->getMockTeachers();

        foreach ($teachers as &$teacher) {
            if ($teacher['id'] == $id) {
                $teacher['name'] = $post['name'] ?? $teacher['name'];
                $teacher['email'] = $post['email'] ?? $teacher['email'];
                $teacher['employeeId'] = $post['employeeId'] ?? $teacher['employeeId'];
                $teacher['department'] = $post['department'] ?? $teacher['department'];
                $teacher['designation'] = $post['designation'] ?? $teacher['designation'];
                $teacher['qualification'] = $post['qualification'] ?? $teacher['qualification'];
                $teacher['experience'] = $post['experience'] ?? $teacher['experience'];
                $teacher['contact'] = $post['contact'] ?? $teacher['contact'];
                $teacher['status'] = $post['status'] ?? $teacher['status'];
                break;
            }
        }

        $session->set('teachersData', array_values($teachers));
        
        return $this->response->setJSON(['status' => 'success', 'message' => 'Teacher updated successfully!']);
    }

    public function deleteTeacher()
    {
        $post = $this->request->getPost();
        $id = $post['id'] ?? null;

        if (!$id) {
            return $this->response->setJSON(['status' => 'error', 'message' => 'No ID provided']);
        }

        $session = session();
        $teachers = $this->getMockTeachers();

        $teachers = array_filter($teachers, function($teacher) use ($id) {
            return $teacher['id'] != $id;
        });

        $session->set('teachersData', array_values($teachers));

        return $this->response->setJSON(['status' => 'success', 'message' => 'Teacher deleted successfully!']);
    }

    public function processRegistration()
    {
        if (!$this->request->isAJAX()) {
            return $this->response->setStatusCode(403)->setJSON(['success' => false, 'message' => 'Invalid request']);
        }

        $data = $this->request->getPost();

        $rules = [
            'firstName' => 'required|min_length[2]|max_length[50]',
            'lastName' => 'required|min_length[2]|max_length[50]',
            'email' => 'required|valid_email|max_length[100]',
            'phone' => 'required|regex_match[/^[\d\s\+]+$/]|min_length[10]',
            'dateOfBirth' => 'required|valid_date[Y-m-d]',
            'gender' => 'required|in_list[male,female,other]',
            'addressLine1' => 'required|max_length[255]',
            'city' => 'required|max_length[100]',
            'state' => 'required|max_length[50]',
            'pincode' => 'required|exact_length[6]|numeric',
            'department' => 'required|in_list[science,mathematics,english,hindi,social-science,computer-science,physical-education,arts]',
            'designation' => 'required|in_list[principal,vice-principal,head-teacher,senior-teacher,teacher,assistant-teacher]',
            'qualification' => 'required|max_length[100]',
            'experience' => 'required|numeric|greater_than_equal_to[0]|less_than_equal_to[50]',
            'employmentType' => 'required|in_list[permanent,contract,temporary,probation]',
            'dateOfJoining' => 'required|valid_date[Y-m-d]',
        ];

        if (!$this->validate($rules)) {
            return $this->response->setJSON([
                'success' => false,
                'errors' => $this->validator->getErrors()
            ]);
        }

        $session = session();
        $teachers = $session->get('teachersData') ?? [];

        // Generate employee ID if not provided
        $employeeId = $data['employeeId'] ?? 'EMP' . time();

        // Combine first and last name
        $fullName = trim($data['firstName'] . ' ' . $data['lastName']);

        $teacher = [
            'id' => time(),
            'employeeId' => $employeeId,
            'firstName' => $data['firstName'],
            'lastName' => $data['lastName'],
            'fullName' => $fullName,
            'email' => $data['email'],
            'phone' => $data['phone'],
            'dateOfBirth' => $data['dateOfBirth'],
            'gender' => $data['gender'],
            'bloodGroup' => $data['bloodGroup'] ?? '',
            'maritalStatus' => $data['maritalStatus'] ?? '',
            'emergencyContactName' => $data['emergencyContactName'] ?? '',
            'emergencyContactNumber' => $data['emergencyContactNumber'] ?? '',
            'addressLine1' => $data['addressLine1'],
            'addressLine2' => $data['addressLine2'] ?? '',
            'city' => $data['city'],
            'state' => $data['state'],
            'pincode' => $data['pincode'],
            'department' => $data['department'],
            'designation' => $data['designation'],
            'qualification' => $data['qualification'],
            'specialization' => $data['specialization'] ?? '',
            'experience' => $data['experience'],
            'previousOrganization' => $data['previousOrganization'] ?? '',
            'subjects' => $data['subjects'] ?? '',
            'employmentType' => $data['employmentType'],
            'dateOfJoining' => $data['dateOfJoining'],
            'aadhaarNumber' => $data['aadhaarNumber'] ?? '',
            'panNumber' => $data['panNumber'] ?? '',
            'bankName' => $data['bankName'] ?? '',
            'accountNumber' => $data['accountNumber'] ?? '',
            'ifscCode' => $data['ifscCode'] ?? '',
            'accountType' => $data['accountType'] ?? '',
            'status' => 'active',
            'avatar' => strtoupper(substr($data['firstName'], 0, 1) . substr($data['lastName'], 0, 1)),
            'createdAt' => date('Y-m-d H:i:s'),
        ];

        $teachers[] = $teacher;
        $session->set('teachersData', $teachers);

        return $this->response->setJSON([
            'success' => true,
            'message' => 'Teacher registered successfully!',
            'teacherName' => $fullName
        ]);
    }
}
