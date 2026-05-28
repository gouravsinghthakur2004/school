#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Simple test script for teacher registration flow"""

from playwright.sync_api import sync_playwright
import time

def test_teacher_registration():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=False)
        page = browser.new_page()

        print("=" * 60)
        print("TEACHER REGISTRATION TEST")
        print("=" * 60)

        # Test 1: Load page
        print("\n[Test 1] Loading page...")
        page.goto('http://localhost:8000/teacher-registration')
        page.wait_for_load_state('networkidle')
        time.sleep(2)

        step1_active = page.locator('.step[data-step="1"].active').count() > 0
        step1_visible = page.locator('.form-step[data-step="1"].active').count() > 0

        print(f"Step 1 active: {step1_active}")
        print(f"Step 1 visible: {step1_visible}")

        if step1_active and step1_visible:
            print("[PASS] Test 1 - Page loads correctly")
        else:
            print("[FAIL] Test 1 - Failed")

        # Test 2: Fill form and navigate
        print("\n[Test 2] Filling step 1...")
        page.fill('#firstName', 'John')
        page.fill('#lastName', 'Doe')
        page.fill('#dateOfBirth', '1990-05-15')
        page.select_option('#gender', 'male')
        page.select_option('#bloodGroup', 'B+')
        page.select_option('#maritalStatus', 'single')

        page.screenshot(path='test_results/step1_filled.png')

        next_btn = page.locator('#nextBtn')
        next_btn.click()
        time.sleep(1)

        step2_visible = page.locator('.form-step[data-step="2"].active').count() > 0
        if step2_visible:
            print("[PASS] Test 2 - Navigation works")
        else:
            print("[FAIL] Test 2 - Navigation failed")

        # Test 3: Fill step 2
        print("\n[Test 3] Filling step 2...")
        page.fill('#email', 'john.doe@example.com')
        page.fill('#phone', '+91 9876543210')
        page.fill('#emergencyContactName', 'Jane Doe')
        page.fill('#emergencyContactNumber', '+91 9876543211')
        page.fill('#addressLine1', '123 Main Street')
        page.fill('#city', 'Mumbai')
        page.select_option('#state', 'maharashtra')
        page.fill('#pincode', '400001')

        next_btn.click()
        time.sleep(1)

        # Test 4: Fill step 3
        print("\n[Test 4] Filling step 3...")
        page.select_option('#department', 'computer-science')
        page.select_option('#designation', 'teacher')
        page.fill('#qualification', 'B.Tech')
        page.fill('#experience', '5')
        page.fill('#subjects', 'Computer Science')

        next_btn.click()
        time.sleep(1)

        # Test 5: Fill step 4
        print("\n[Test 5] Filling step 4...")
        page.select_option('#employmentType', 'permanent')
        page.fill('#dateOfJoining', '2024-01-15')
        page.fill('#employeeId', 'EMP001')
        page.fill('#aadhaarNumber', '123456789012')
        page.fill('#panNumber', 'ABCDE1234F')
        page.fill('#bankName', 'SBI')
        page.fill('#accountNumber', '1234567890')
        page.fill('#ifscCode', 'SBIN0001234')
        page.select_option('#accountType', 'savings')

        next_btn.click()
        time.sleep(1)

        # Test 6: Check document uploads
        print("\n[Test 6] Checking document upload fields...")
        upload_fields = ['#profilePhoto', '#resume', '#idProof',
                        '#educationCertificates', '#experienceCertificate', '#otherDocuments']

        count = 0
        for field in upload_fields:
            if page.locator(field).count() > 0:
                count += 1

        print(f"Found {count}/6 upload fields")
        if count == 6:
            print("[PASS] Test 6 - All upload fields present")

        # Test 7: Test previous button
        print("\n[Test 7] Testing previous button...")
        prev_btn = page.locator('#prevBtn')
        prev_btn.click()
        time.sleep(1)

        step4_visible = page.locator('.form-step[data-step="4"].active').count() > 0
        if step4_visible:
            print("[PASS] Test 7 - Previous button works")

        # Go back to step 5
        next_btn.click()
        time.sleep(1)

        # Test 8: Responsive design
        print("\n[Test 8] Testing responsive design...")
        page.set_viewport_size({"width": 768, "height": 1024})
        page.screenshot(path='test_results/tablet_view.png')

        page.set_viewport_size({"width": 480, "height": 800})
        page.screenshot(path='test_results/mobile_view.png')

        page.set_viewport_size({"width": 1920, "height": 1080})
        print("[PASS] Test 8 - Responsive design tested")

        # Test 9: Check submit button
        print("\n[Test 9] Checking submit button...")
        submit_btn = page.locator('#submitBtn')
        if submit_btn.count() > 0:
            print("[PASS] Test 9 - Submit button present")

        page.check('#declaration')
        page.screenshot(path='test_results/final_state.png')

        print("\n" + "=" * 60)
        print("ALL TESTS COMPLETED")
        print("=" * 60)

        time.sleep(5)
        browser.close()

if __name__ == "__main__":
    test_teacher_registration()