<?php

namespace App\Controllers;

use CodeIgniter\RESTful\ResourceController;

class Calendar extends BaseController
{
    // Render the main dashboard calendar view
    public function index()
    {
        $layoutData = [
            'title' => 'Calendar',
            'currentUser' => [
                'fullName' => 'Gourav',
                'email' => 'admin@bloom.com'
            ],
            'content' => view('calendar_view')
        ];

        return view('layouts/dashboard_layout', $layoutData);
    }

    

    // GET: Fetch all events
    public function getEvents()
    {
        // For development, using a session array fallback to match React state behavior
        $session = session();
        if (!$session->has('calendar_events')) {
            $currentYear = date('Y');
            $currentMonth = date('m');
            $defaultEvents = [
                ['id' => 1, 'title' => 'School Meeting', 'date' => "$currentYear-$currentMonth-15", 'category' => 'meeting', 'description' => 'Monthly school meeting', 'allDay' => true, 'time' => '', 'endDate' => '', 'reminder' => false, 'repeat' => false],
                ['id' => 2, 'title' => 'Sports Day', 'date' => "$currentYear-$currentMonth-20", 'category' => 'sports', 'description' => 'Annual sports day', 'allDay' => true, 'time' => '', 'endDate' => '', 'reminder' => false, 'repeat' => false],
                ['id' => 3, 'title' => 'Math Test', 'date' => "$currentYear-$currentMonth-10", 'category' => 'exam', 'description' => 'Mathematics unit test', 'allDay' => false, 'time' => '10:00', 'endDate' => '', 'reminder' => false, 'repeat' => false],
                ['id' => 4, 'title' => 'Cultural Event', 'date' => "$currentYear-$currentMonth-25", 'category' => 'cultural', 'description' => 'Cultural celebration', 'allDay' => true, 'time' => '', 'endDate' => '', 'reminder' => false, 'repeat' => false]
            ];
            $session->set('calendar_events', $defaultEvents);
        }

        return $this->response->setJSON($session->get('calendar_events'));
    }

    // POST: Add new event
    public function addEvent()
    {
        $session = session();
        $events = $session->get('calendar_events') ?? [];
        
        $json = $this->request->getJSON(true);
        
        $newEvent = [
            'id'          => time() * 1000, // JavaScript compatible timestamp
            'title'       => $json['title'],
            'category'    => $json['category'],
            'date'        => $json['date'],
            'time'        => $json['time'] ?? '',
            'endDate'     => $json['endDate'] ?? '',
            'allDay'      => $json['allDay'] ?? true,
            'description' => $json['description'] ?? '',
            'reminder'    => $json['reminder'] ?? false,
            'repeat'      => $json['repeat'] ?? false
        ];

        $events[] = $newEvent;
        $session->set('calendar_events', $events);

        return $this->response->setJSON(['status' => 'success', 'data' => $newEvent]);
    }

    // PUT: Update an event
    public function updateEvent($id)
    {
        $session = session();
        $events = $session->get('calendar_events') ?? [];
        $json = $this->request->getJSON(true);
        $updated = false;

        foreach ($events as &$event) {
            if ($event['id'] == $id) {
                $event['title']       = $json['title'];
                $event['category']    = $json['category'];
                $event['date']        = $json['date'];
                $event['time']        = $json['time'] ?? '';
                $event['endDate']     = $json['endDate'] ?? '';
                $event['allDay']      = $json['allDay'] ?? true;
                $event['description'] = $json['description'] ?? '';
                $event['reminder']    = $json['reminder'] ?? false;
                $event['repeat']      = $json['repeat'] ?? false;
                $updated = true;
                break;
            }
        }

        if ($updated) {
            $session->set('calendar_events', $events);
            return $this->response->setJSON(['status' => 'success']);
        }

        return $this->response->setStatusCode(404)->setJSON(['status' => 'error', 'message' => 'Event not found']);
    }

    // DELETE: Remove an event
    public function deleteEvent($id)
    {
        $session = session();
        $events = $session->get('calendar_events') ?? [];
        
        $filteredEvents = array_filter($events, function($event) use ($id) {
            return $event['id'] != $id;
        });

        $session->set('calendar_events', array_values($filteredEvents));
        return $this->response->setJSON(['status' => 'success']);
        
    }
    
}