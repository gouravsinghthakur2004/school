<?php

namespace App\Controllers;

class Messages extends BaseController
{
    public function index(): string
    {
        $layoutData = [
            'title' => 'Messages',
            'currentUser' => [
                'fullName' => 'Gourav',
                'email' => 'admin@bloom.com'
            ],
            'content' => view('messages_view', [
                'title' => 'Messages'
            ])
        ];

        return view('layouts/dashboard_layout', $layoutData);
    }
}