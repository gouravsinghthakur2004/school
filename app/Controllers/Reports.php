<?php

namespace App\Controllers;

class Reports extends BaseController
{
    public function index()
    {
        $layoutData = [
            'title' => 'Reports & Analytics',
            'currentUser' => [
                'fullName' => 'Gourav',
                'email' => 'admin@bloom.com'
            ],
            'content' => view('reports', [
                'title' => 'Reports & Analytics',
                'page_title' => 'Reports'
            ])
        ];

        return view('layouts/dashboard_layout', $layoutData);
    }
    
}