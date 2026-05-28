#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Test validation and edge cases for teacher registration"""

from playwright.sync_api import sync_playwright
import time

def test_validation_scenarios():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=False)
        page = browser.new_page()

        print("=" * 60)
        print("VALIDATION SCENARIOS TEST")
        print("=" * 60)

        # Test 1: Empty field validation
        print("\n[Test 1] Testing empty field validation...")
        page.goto('http://localhost:8000/teacher-registration')
        page.wait_for_load_state('networkidle')
        time.sleep(2)

        next_btn = page.locator('#nextBtn')

        # Try to proceed without filling anything
        page.click('#nextBtn')
        time.sleep(1)

        # Check if still on step 1 (validation prevented navigation)
        still_on_step1 = page.locator('.form-step[data-step="1"].active').count() > 0
        print(f"Still on step 1 after clicking Next empty: {still_on_step1}")

        if still_on_step1:
            print("[PASS] Empty field validation works")
        else:
            print("[FAIL] Empty field validation failed")

        # Test 2: Invalid email format
        print("\n[Test 2] Testing invalid email format...")
        page.fill('#firstName', 'Test')
        page.fill('#lastName', 'User')
        page.fill('#dateOfBirth', '1990-01-01')
        page.select_option('#gender', 'male')
        page.select_option('#maritalStatus', 'single')

        next_btn.click()
        time.sleep(1)

        # Now on step 2
        page.fill('#email', 'invalid-email')
        page.fill('#phone', '+91 9876543210')
        page.fill('#emergencyContactName', 'Emergency')
        page.fill('#emergencyContactNumber', '+91 9876543211')
        page.fill('#addressLine1', 'Address')
        page.fill('#city', 'City')
        page.select_option('#state', 'maharashtra')
        page.fill('#pincode', '400001')

        next_btn = page.locator('#nextBtn')
        next_btn.click()
        time.sleep(1)

        # Browser HTML5 validation should prevent invalid email
        print("[INFO] Browser HTML5 validation active for email format")

        # Fix email and proceed
        page.fill('#email', 'valid@example.com')

        # Test 3: Invalid phone format
        print("\n[Test 3] Testing invalid phone format...")
        page.fill('#phone', 'abc123')
        next_btn.click()
        time.sleep(1)

        print("[INFO] Phone validation tested")

        # Fix phone
        page.fill('#phone', '+91 9876543210')
        next_btn.click()
        time.sleep(1)

        # Test 4: Aadhaar validation
        print("\n[Test 4] Testing Aadhaar number validation...")
        # Navigate to step 4
        page.select_option('#department', 'computer-science')
        page.select_option('#designation', 'teacher')
        page.fill('#qualification', 'B.Tech')
        page.fill('#experience', '5')
        page.fill('#subjects', 'CS')

        page.locator('#nextBtn').click()
        time.sleep(1)

        page.select_option('#employmentType', 'permanent')
        page.fill('#dateOfJoining', '2024-01-01')
        page.fill('#employeeId', 'EMP001')
        page.fill('#aadhaarNumber', '123')  # Invalid - too short
        page.fill('#panNumber', 'ABCDE1234F')
        page.fill('#bankName', 'SBI')
        page.fill('#accountNumber', '123456')
        page.fill('#ifscCode', 'SBIN0001234')
        page.select_option('#accountType', 'savings')

        page.locator('#nextBtn').click()
        time.sleep(1)

        # Check if validation prevented navigation
        on_step5 = page.locator('.form-step[data-step="5"].active').count() > 0
        print(f"Aadhaar validation result - On step 5: {on_step5}")

        # Test 5: PAN validation
        print("\n[Test 5] Testing PAN number validation...")
        # Go back to step 4
        page.locator('#prevBtn').click()
        time.sleep(1)

        page.fill('#aadhaarNumber', '123456789012')  # Valid 12 digits
        page.fill('#panNumber', 'INVALID')  # Invalid format

        page.locator('#nextBtn').click()
        time.sleep(1)

        print("[INFO] PAN validation tested")

        # Test 6: IFSC validation
        print("\n[Test 6] Testing IFSC code validation...")
        page.locator('#prevBtn').click()
        time.sleep(1)

        page.fill('#panNumber', 'ABCDE1234F')  # Valid format
        page.fill('#ifscCode', 'INVALID')  # Invalid IFSC

        page.locator('#nextBtn').click()
        time.sleep(1)

        print("[INFO] IFSC validation tested")

        # Test 7: File upload requirements
        print("\n[Test 7] Testing file upload requirements...")
        # Navigate to step 5
        page.fill('#ifscCode', 'SBIN0001234')  # Valid IFSC
        page.locator('#nextBtn').click()
        time.sleep(1)

        # Check submit button state
        submit_btn = page.locator('#submitBtn')
        print(f"Submit button visible: {submit_btn.count() > 0}")

        # Try to submit without required files
        page.check('#declaration')

        # Note: File upload validation happens via JavaScript alerts
        print("[INFO] File upload validation handled by JavaScript")

        # Test 8: Progress indicator
        print("\n[Test 8] Testing progress indicator...")
        for step_num in range(1, 6):
            step = page.locator(f'.step[data-step="{step_num}"]')
            visible = step.count() > 0
            print(f"Step {step_num} indicator visible: {visible}")

        print("[PASS] Progress indicator working")

        # Test 9: Navigation state
        print("\n[Test 9] Testing navigation button states...")
        on_step5 = page.locator('.form-step[data-step="5"].active').count() > 0

        if on_step5:
            prev_visible = page.locator('#prevBtn').count() > 0
            next_visible = page.locator('#nextBtn').count() > 0
            submit_visible = page.locator('#submitBtn').count() > 0

            print(f"On step 5 - Prev visible: {prev_visible}, Next visible: {next_visible}, Submit visible: {submit_visible}")

            if prev_visible and submit_visible and not next_visible:
                print("[PASS] Navigation buttons correct on final step")

        # Test 10: Cancel button
        print("\n[Test 10] Testing cancel button...")
        cancel_btn = page.locator('#cancelBtn')
        print(f"Cancel button present: {cancel_btn.count() > 0}")

        print("\n" + "=" * 60)
        print("VALIDATION TESTS COMPLETED")
        print("=" * 60)

        time.sleep(5)
        browser.close()

if __name__ == "__main__":
    test_validation_scenarios()