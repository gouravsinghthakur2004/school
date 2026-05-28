#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Manual exploration test"""

from playwright.sync_api import sync_playwright
import time

def explore_page():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=False, slow_mo=1000)
        page = browser.new_page()

        print("Loading page...")
        page.goto('http://localhost:8000/teacher-registration')
        page.wait_for_load_state('networkidle')
        time.sleep(3)

        print("Taking full page screenshot...")
        page.screenshot(path='test_results/explore_initial.png', full_page=True)

        print("Checking form structure...")
        steps = page.locator('.form-step').all()
        print(f"Found {len(steps)} form steps")

        for i, step in enumerate(steps, 1):
            is_active = step.evaluate('el => el.classList.contains("active")')
            print(f"Step {i}: active = {is_active}")

        print("\nChecking progress indicators...")
        progress_steps = page.locator('.progress-steps .step').all()
        print(f"Found {len(progress_steps)} progress steps")

        for i, step in enumerate(progress_steps, 1):
            is_active = step.evaluate('el => el.classList.contains("active")')
            print(f"Progress step {i}: active = {is_active}")

        print("\nFilling step 1...")
        try:
            page.fill('#firstName', 'John', timeout=5000)
            page.fill('#lastName', 'Doe', timeout=5000)
            page.fill('#dateOfBirth', '1990-05-15', timeout=5000)
            page.select_option('#gender', 'male', timeout=5000)
            page.select_option('#maritalStatus', 'single', timeout=5000)
            print("Step 1 filled successfully")
        except Exception as e:
            print(f"Error filling step 1: {e}")

        page.screenshot(path='test_results/explore_step1_filled.png')

        print("\nClicking Next...")
        page.click('#nextBtn')
        time.sleep(2)

        page.screenshot(path='test_results/explore_step2.png', full_page=True)

        # Check step 2 visibility
        step2_visible = page.locator('.form-step[data-step="2"].active').count() > 0
        print(f"Step 2 visible: {step2_visible}")

        if step2_visible:
            print("\nFilling step 2...")
            try:
                page.fill('#email', 'john@example.com', timeout=5000)
                page.fill('#phone', '+91 9876543210', timeout=5000)
                page.fill('#emergencyContactName', 'Jane Doe', timeout=5000)
                page.fill('#emergencyContactNumber', '+91 9876543211', timeout=5000)
                page.fill('#addressLine1', '123 Main St', timeout=5000)
                page.fill('#city', 'Mumbai', timeout=5000)
                page.select_option('#state', 'maharashtra', timeout=5000)
                page.fill('#pincode', '400001', timeout=5000)
                print("Step 2 filled successfully")
            except Exception as e:
                print(f"Error filling step 2: {e}")

            page.screenshot(path='test_results/explore_step2_filled.png')

            print("\nChecking navigation through all steps...")

            # Navigate through remaining steps
            for step_num in range(3, 6):
                print(f"Navigating to step {step_num}...")

                # Fill minimal required fields
                if step_num == 3:
                    page.select_option('#department', 'computer-science')
                    page.select_option('#designation', 'teacher')
                    page.fill('#qualification', 'B.Tech')
                    page.fill('#experience', '5')
                    page.fill('#subjects', 'CS')
                elif step_num == 4:
                    page.select_option('#employmentType', 'permanent')
                    page.fill('#dateOfJoining', '2024-01-15')
                    page.fill('#employeeId', 'EMP001')
                    page.fill('#aadhaarNumber', '123456789012')
                    page.fill('#panNumber', 'ABCDE1234F')
                    page.fill('#bankName', 'SBI')
                    page.fill('#accountNumber', '1234567890')
                    page.fill('#ifscCode', 'SBIN0001234')
                    page.select_option('#accountType', 'savings')

                page.click('#nextBtn')
                time.sleep(2)

                current_step = page.locator(f'.form-step[data-step="{step_num}"].active').count() > 0
                print(f"Step {step_num} visible: {current_step}")

                page.screenshot(path=f'test_results/explore_step{step_num}.png')

            print("\nChecking final state...")
            submit_btn = page.locator('#submitBtn').count() > 0
            print(f"Submit button visible: {submit_btn}")

            # Check document upload fields
            doc_fields = ['#profilePhoto', '#resume', '#idProof',
                         '#educationCertificates', '#experienceCertificate', '#otherDocuments']

            print("\nDocument upload fields:")
            for field in doc_fields:
                exists = page.locator(field).count() > 0
                print(f"  {field}: {exists}")

        print("\nTest complete. Browser will stay open for 10 seconds...")
        time.sleep(10)
        browser.close()

if __name__ == "__main__":
    explore_page()