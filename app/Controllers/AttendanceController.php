<?php

namespace App\Controllers;

use App\Controllers\BaseController;

class AttendanceController extends BaseController
{
    public function index()
    {
        $layoutData = [
            'title' => 'Attendance Management',
            'currentUser' => [
                'fullName' => 'Gourav',
                'email' => 'admin@bloom.com'
            ],
            'content' => view('attendance', [
                'title' => 'Attendance Management'
            ])
        ];

        return view('layouts/dashboard_layout', $layoutData);
    }

    /**
     * Endpoint to fetch original raw student records asynchronously
     */
    public function getStudents()
    {
        $students = [
            ['id' => 1, 'name' => 'Emma Johnson', 'rollNo' => '2024001', 'class' => '10-A', 'section' => 'A', 'avatar' => 'EJ', 'parentContact' => '+91 98765 11111'],
            ['id' => 2, 'name' => 'Liam Smith', 'rollNo' => '2024002', 'class' => '10-A', 'section' => 'A', 'avatar' => 'LS', 'parentContact' => '+91 98765 11112'],
            ['id' => 3, 'name' => 'Olivia Brown', 'rollNo' => '2024003', 'class' => '10-B', 'section' => 'B', 'avatar' => 'OB', 'parentContact' => '+91 98765 11113'],
            ['id' => 4, 'name' => 'Noah Davis', 'rollNo' => '2024004', 'class' => '10-A', 'section' => 'A', 'avatar' => 'ND', 'parentContact' => '+91 98765 11114'],
            ['id' => 5, 'name' => 'Ava Wilson', 'rollNo' => '2024005', 'class' => '11-A', 'section' => 'A', 'avatar' => 'AW', 'parentContact' => '+91 98765 11115'],
            ['id' => 6, 'name' => 'James Miller', 'rollNo' => '2024006', 'class' => '11-B', 'section' => 'B', 'avatar' => 'JM', 'parentContact' => '+91 98765 11116'],
            ['id' => 7, 'name' => 'Sophia Garcia', 'rollNo' => '2024007', 'class' => '12-A', 'section' => 'A', 'avatar' => 'SG', 'parentContact' => '+91 98765 11117'],
            ['id' => 8, 'name' => 'Lucas Martinez', 'rollNo' => '2024008', 'class' => '12-B', 'section' => 'B', 'avatar' => 'LM', 'parentContact' => '+91 98765 11118'],
            ['id' => 9, 'name' => 'Isabella Rodriguez', 'rollNo' => '2024009', 'class' => '10-A', 'section' => 'A', 'avatar' => 'IR', 'parentContact' => '+91 98765 11119'],
            ['id' => 10, 'name' => 'Mason Anderson', 'rollNo' => '2024010', 'class' => '10-B', 'section' => 'B', 'avatar' => 'MA', 'parentContact' => '+91 98765 11120'],
            ['id' => 11, 'name' => 'Mia Thomas', 'rollNo' => '2024011', 'class' => '11-A', 'section' => 'A', 'avatar' => 'MT', 'parentContact' => '+91 98765 11121'],
            ['id' => 12, 'name' => 'Ethan Taylor', 'rollNo' => '2024012', 'class' => '11-B', 'section' => 'B', 'avatar' => 'ET', 'parentContact' => '+91 98765 11122'],
            ['id' => 13, 'name' => 'Charlotte Moore', 'rollNo' => '2024013', 'class' => '12-A', 'section' => 'A', 'avatar' => 'CM', 'parentContact' => '+91 98765 11123'],
            ['id' => 14, 'name' => 'Benjamin Jackson', 'rollNo' => '2024014', 'class' => '12-B', 'section' => 'B', 'avatar' => 'BJ', 'parentContact' => '+91 98765 11124'],
            ['id' => 15, 'name' => 'Amelia White', 'rollNo' => '2024015', 'class' => '10-A', 'section' => 'A', 'avatar' => 'AW', 'parentContact' => '+91 98765 11125'],
            ['id' => 16, 'name' => 'William Harris', 'rollNo' => '2024016', 'class' => '10-B', 'section' => 'B', 'avatar' => 'WH', 'parentContact' => '+91 98765 11126'],
            ['id' => 17, 'name' => 'Ella Martin', 'rollNo' => '2024017', 'class' => '11-A', 'section' => 'A', 'avatar' => 'EM', 'parentContact' => '+91 98765 11127'],
            ['id' => 18, 'name' => 'Jacob Thompson', 'rollNo' => '2024018', 'class' => '11-B', 'section' => 'B', 'avatar' => 'JT', 'parentContact' => '+91 98765 11128'],
            ['id' => 19, 'name' => 'Abigail Garcia', 'rollNo' => '2024019', 'class' => '12-A', 'section' => 'A', 'avatar' => 'AG', 'parentContact' => '+91 98765 11129'],
            ['id' => 20, 'name' => 'Michael Martinez', 'rollNo' => '2024020', 'class' => '12-B', 'section' => 'B', 'avatar' => 'MM', 'parentContact' => '+91 98765 11130'],
        ];

        return $this->response->setJSON($students);
    }
}