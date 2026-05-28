<?php

namespace App\Controllers;

class Dashboard extends BaseController
{
    public function index()
    {
        $data = [
            'title' => ' Dashboard',
            'currentUser' => [
                'fullName' => 'Gourav',
                'email' => 'admin@bloom.com'
            ]
        ];

        return view('layouts/dashboard_layout', [
            'title' => $data['title'],
            'currentUser' => $data['currentUser'],
            'content' => view('dashboard', $data),
        ]);
    }
}