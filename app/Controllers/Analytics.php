<?php

namespace App\Controllers;

class Analytics extends BaseController
{
    public function index()
    {
        // Graph selection tabs config
        $data['graphTabs'] = [
            ['id' => 'overview', 'label' => 'Overview', 'icon' => '📊'],
            ['id' => 'attendance', 'label' => 'Attendance', 'icon' => '✅'],
            ['id' => 'students', 'label' => 'Students', 'icon' => '👥'],
            ['id' => 'fees', 'label' => 'Fees', 'icon' => '💰'],
            ['id' => 'performance', 'label' => 'Performance', 'icon' => '📈'],
            ['id' => 'admissions', 'label' => 'Admissions', 'icon' => '🎓'],
        ];

        // Highlight Cards
        $data['statsOverview'] = [
            ['icon' => '👥', 'value' => '1,247', 'label' => 'Total Students'],
            ['icon' => '👨‍🏫', 'value' => '89', 'label' => 'Total Teachers'],
            ['icon' => '📚', 'value' => '42', 'label' => 'Total Classes'],
            ['icon' => '💰', 'value' => '₹8.5L', 'label' => 'Total Revenue'],
            ['icon' => '✅', 'value' => '96%', 'label' => 'Avg Attendance'],
            ['icon' => '📈', 'value' => '78%', 'label' => 'Pass Rate'],
        ];

        // Distribution Data configs
        $data['studentDistributionData'] = [
            ['color' => '#7EC8A3', 'label' => 'Class 10-A', 'value' => '35%'],
            ['color' => '#C9B8E8', 'label' => 'Class 10-B', 'value' => '30%'],
            ['color' => '#7DB4D9', 'label' => 'Class 11-A', 'value' => '15%'],
            ['color' => '#FFB74D', 'label' => 'Class 11-B', 'value' => '10%'],
            ['color' => '#E57373', 'label' => 'Class 12-A', 'value' => '10%'],
        ];

        $data['feeStatusData'] = [
            ['color' => '#7EC8A3', 'label' => 'Collected', 'value' => '65%'],
            ['color' => '#C9B8E8', 'label' => 'Pending', 'value' => '25%'],
            ['color' => '#E57373', 'label' => 'Overdue', 'value' => '10%'],
        ];

        $data['genderData'] = [
            ['color' => '#7EC8A3', 'label' => 'Male', 'value' => '52%'],
            ['color' => '#C9B8E8', 'label' => 'Female', 'value' => '46%'],
            ['color' => '#7DB4D9', 'label' => 'Other', 'value' => '2%'],
        ];

        $data['transportData'] = [
            ['color' => '#7EC8A3', 'label' => 'School Bus', 'value' => '45%'],
            ['color' => '#C9B8E8', 'label' => 'Private Transport', 'value' => '35%'],
            ['color' => '#7DB4D9', 'label' => 'Walk', 'value' => '12%'],
            ['color' => '#FFB74D', 'label' => 'Other', 'value' => '8%'],
        ];

        $data['classStrengthData'] = [
            ['label' => 'Class 10-A', 'value' => '85%', 'color' => 'green'],
            ['label' => 'Class 10-B', 'value' => '78%', 'color' => 'lavender'],
            ['label' => 'Class 11-A', 'value' => '92%', 'color' => 'blue'],
            ['label' => 'Class 11-B', 'value' => '65%', 'color' => 'orange'],
            ['label' => 'Class 12-A', 'value' => '88%', 'color' => 'red'],
        ];

        $data['monthlyFeeData'] = [
            ['label' => 'Nov', 'value' => '₹1.2L', 'height' => '75%', 'color' => '#7EC8A3'],
            ['label' => 'Dec', 'value' => '₹1.5L', 'height' => '90%', 'color' => '#C9B8E8'],
            ['label' => 'Jan', 'value' => '₹0.9L', 'height' => '60%', 'color' => '#7DB4D9'],
            ['label' => 'Feb', 'value' => '₹1.3L', 'height' => '85%', 'color' => '#FFB74D'],
            ['label' => 'Mar', 'value' => '₹1.6L', 'height' => '95%', 'color' => '#E57373'],
            ['label' => 'Apr', 'value' => '₹1.4L', 'height' => '80%', 'color' => '#7EC8A3'],
        ];

        $data['subjectPerformanceData'] = [
            ['label' => 'Maths', 'value' => '88%', 'height' => '88%', 'color' => '#7EC8A3'],
            ['label' => 'Physics', 'value' => '76%', 'height' => '76%', 'color' => '#C9B8E8'],
            ['label' => 'Chemistry', 'value' => '92%', 'height' => '92%', 'color' => '#7DB4D9'],
            ['label' => 'Biology', 'value' => '85%', 'height' => '85%', 'color' => '#FFB74D'],
            ['label' => 'English', 'value' => '78%', 'height' => '78%', 'color' => '#E57373'],
        ];

        $data['attendanceTrendsData'] = [
            ['week' => 'Week 1', 'value' => '95%', 'y' => 60],
            ['week' => 'Week 2', 'value' => '96%', 'y' => 50],
            ['week' => 'Week 3', 'value' => '94%', 'y' => 55],
            ['week' => 'Week 4', 'value' => '97%', 'y' => 45],
            ['week' => 'Week 5', 'value' => '98%', 'y' => 40],
            ['week' => 'Week 6', 'value' => '96%', 'y' => 48],
        ];

        $data['admissionTrendsData'] = [
            ['month' => 'Nov', 'value' => '65', 'y' => 100],
            ['month' => 'Dec', 'value' => '78', 'y' => 80],
            ['month' => 'Jan', 'value' => '52', 'y' => 110],
            ['month' => 'Feb', 'value' => '95', 'y' => 60],
            ['month' => 'Mar', 'value' => '108', 'y' => 50],
        ];

        $data['performanceTrendsData'] = [
            ['month' => 'Jan', 'value' => '82%', 'y' => 70],
            ['month' => 'Feb', 'value' => '85%', 'y' => 60],
            ['month' => 'Mar', 'value' => '88%', 'y' => 50],
            ['month' => 'Apr', 'value' => '86%', 'y' => 55],
            ['month' => 'May', 'value' => '90%', 'y' => 45],
        ];

        // Dynamic helper to match your getColorClass utility function
        $data['getColorClass'] = function($color) {
            $colorMap = [
                'green'    => 'bar-chart-bar green',
                'lavender' => 'bar-chart-bar lavender',
                'blue'     => 'bar-chart-bar blue',
                'orange'   => 'bar-chart-bar orange',
                'red'      => 'bar-chart-bar red',
            ];
            return $colorMap[$color] ?? 'bar-chart-bar green';
        };

        // Render analytics view inside the main dashboard layout so header/sidebar are consistent
        $layoutData = [
            'title' => 'School Analytics',
            'currentUser' => [
                'fullName' => 'Gourav',
                'email' => 'admin@bloom.com'
            ],
            'content' => view('analytics_dashboard', $data)
        ];

        return view('layouts/dashboard_layout', $layoutData);
    }
}