<?php

namespace App\Controllers;

class SettingsController extends BaseController
{
    public function index()
    {
        $layoutData = [
            'title' => 'Settings',
            'currentUser' => [
                'fullName' => 'Gourav',
                'email' => 'admin@bloom.com'
            ],
            'content' => view('settings', [
                'title' => 'Settings',
                'meta_description' => 'Manage your account settings and preferences'
            ])
        ];

        return view('layouts/dashboard_layout', $layoutData);
    }
}