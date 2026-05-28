<?php

namespace App\Controllers;

use App\Controllers\BaseController;
use CodeIgniter\HTTP\ResponseInterface;

class ProfileController extends BaseController
{
    public function index()
    {
        $viewData = [
            'profileData' => [
                'name'     => 'Admin Singh',
                'email'    => 'admin@bloomacademy.edu',
                'phone'    => '+91 98765 43210',
                'dob'      => '1990-08-15',
                'gender'   => 'Male',
                'location' => 'New Delhi, India',
            ],
            'statsData' => [
                ['icon' => '📊', 'value' => '1,247', 'label' => 'Total Actions', 'trend' => '+12%', 'color' => 'blue'],
                ['icon' => '⏱️', 'value' => '8', 'label' => 'Active Sessions', 'trend' => '+5%', 'color' => 'purple'],
                ['icon' => '📁', 'value' => '156', 'label' => 'Files Managed', 'trend' => '+23%', 'color' => 'pink'],
                ['icon' => '✅', 'value' => '98%', 'label' => 'Profile Complete', 'trend' => '98%', 'color' => 'green'],
            ],
            'recentActivities' => [
                ['title' => 'Added new student registration', 'time' => '2h ago', 'description' => 'Registered student Rahul Sharma in Class 10-A', 'type' => 'success'],
                ['title' => 'Updated course information', 'time' => '5h ago', 'description' => 'Modified Mathematics course syllabus for Grade 12', 'type' => 'default'],
                ['title' => 'Marked attendance for Class 10-A', 'time' => 'Yesterday', 'description' => 'Attendance marked: 28 present, 2 absent, 1 late', 'type' => 'warning'],
                ['title' => 'Processed fee payments', 'time' => '2 days ago', 'description' => 'Successfully processed payments for 15 students', 'type' => 'success'],
            ],
            'skills' => [
                ['icon' => '🎯', 'label' => 'Leadership'],
                ['icon' => '💻', 'label' => 'Technical'],
                ['icon' => '📊', 'label' => 'Analytics'],
                ['icon' => '🤝', 'label' => 'Team Player'],
                ['icon' => '⚡', 'label' => 'Efficient'],
                ['icon' => '🎓', 'label' => 'Mentor'],
                ['icon' => '🔧', 'label' => 'Problem Solver'],
                ['icon' => '📝', 'label' => 'Documentation'],
            ],
        ];

        $layoutData = [
            'title' => 'Profile',
            'currentUser' => [
                'fullName' => 'Gourav',
                'email' => 'admin@bloom.com'
            ],
            'content' => view('profile', $viewData)
        ];

        return view('layouts/dashboard_layout', $layoutData);
    }

    public function updateProfile()
    {
        if (!$this->request->isAJAX()) {
            return $this->response->setStatusCode(403)->setJSON(['message' => 'Direct access forbidden']);
        }

        $validation = \Config\Services::validation();
        $validation->setRules([
            'name'  => 'required|min_length[3]',
            'email' => 'required|valid_email',
        ]);

        if (!$validation->withRequest($this->request)->run()) {
            return $this->response->setJSON([
                'status' => 'error',
                'message' => implode(' ', $validation->getErrors())
            ]);
        }

        // Gather filtered post fields
        $updatedData = $this->request->getPost(['name', 'email', 'phone', 'dob', 'gender', 'location']);

        // In production: Update Database target fields here using a Model wrapper
        
        return $this->response->setJSON([
            'status' => 'success',
            'message' => 'Profile updated successfully!',
            'data' => $updatedData
        ]);
    }

    public function changePassword()
    {
        if (!$this->request->isAJAX()) {
            return $this->response->setStatusCode(403)->setJSON(['message' => 'Direct access forbidden']);
        }

        $newPassword = $this->request->getPost('newPassword');
        $confirmPassword = $this->request->getPost('confirmPassword');

        if ($newPassword !== $confirmPassword) {
            return $this->response->setJSON(['status' => 'error', 'message' => 'Passwords do not match!']);
        }

        if (strlen($newPassword) < 6) {
            return $this->response->setJSON(['status' => 'error', 'message' => 'Password must be at least 6 characters!']);
        }

        // In production: Hash password using password_hash() and save via Model

        return $this->response->setJSON(['status' => 'success', 'message' => 'Password changed successfully!']);
    }
}