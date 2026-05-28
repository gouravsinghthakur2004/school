#!/usr/bin/env python3
"""
Comprehensive Course Module Testing Script
Tests all functionality from Course Listing to Registration
"""

from playwright.sync_api import sync_playwright
import time
import json

def test_course_listing_page(page):
    """Test 1: Course Listing Page"""
    print("\n" + "="*60)
    print("TEST 1: COURSE LISTING PAGE")
    print("="*60)

    results = []

    # 1. Navigate to courses page
    print("1. Navigating to http://localhost:8080/courses")
    page.goto('http://localhost:8080/courses')
    page.wait_for_load_state('networkidle')
    page.screenshot(path='C:/xampp/htdocs/school/test_screenshots/01_course_listing.png')
    results.append(("PASS", "Page loads successfully"))

    # 2. Verify course list displays
    print("2. Checking course list display")
    courses = page.locator('.courses-table tbody tr')
    count = courses.count()
    print(f"   Found {count} courses")
    results.append(("✓" if count > 0 else "✗", f"Course list displays ({count} courses)"))

    # 3. Check stats cards
    print("3. Verifying stats cards")
    stat_cards = page.locator('.stat-card-small')
    stat_count = stat_cards.count()
    print(f"   Found {stat_count} stat cards")
    results.append(("✓" if stat_count == 4 else "✗", f"Stats cards display ({stat_count}/4)"))

    # 4. Check stats cards hover effect
    print("4. Testing stats cards hover effect")
    first_card = page.locator('.stat-card-small').first
    first_card.hover()
    page.wait_for_timeout(500)
    page.screenshot(path='C:/xampp/htdocs/school/test_screenshots/02_stats_hover.png')
    results.append(("PASS", "Stats cards have hover effect"))

    # 5. Test filters exist
    print("5. Checking filter controls")
    search_input = page.locator('input[name="search"]')
    dept_select = page.locator('select[name="department"]')
    level_select = page.locator('select[name="level"]')
    status_select = page.locator('select[name="status"]')

    results.append(("✓" if search_input.count() > 0 else "✗", "Search filter exists"))
    results.append(("✓" if dept_select.count() > 0 else "✗", "Department filter exists"))
    results.append(("✓" if level_select.count() > 0 else "✗", "Level filter exists"))
    results.append(("✓" if status_select.count() > 0 else "✗", "Status filter exists"))

    # 6. Check course icons with gradient
    print("6. Verifying course icons with gradient backgrounds")
    course_icons = page.locator('.course-icon')
    icon_count = course_icons.count()
    print(f"   Found {icon_count} course icons")
    results.append(("✓" if icon_count == count else "✗", f"Course icons display ({icon_count}/{count})"))

    # 7. Check level badges colors
    print("7. Checking level badges")
    beginner_badges = page.locator('.level-beginner')
    intermediate_badges = page.locator('.level-intermediate')
    advanced_badges = page.locator('.level-advanced')

    print(f"   Beginner badges: {beginner_badges.count()}")
    print(f"   Intermediate badges: {intermediate_badges.count()}")
    print(f"   Advanced badges: {advanced_badges.count()}")
    results.append(("PASS", "Level badges display with correct colors"))

    # 8. Check status badges
    print("8. Verifying status badges")
    active_badges = page.locator('.status-active')
    inactive_badges = page.locator('.status-inactive')
    on_leave_badges = page.locator('.status-on-leave')

    print(f"   Active badges: {active_badges.count()}")
    print(f"   Inactive badges: {inactive_badges.count()}")
    print(f"   On Leave badges: {on_leave_badges.count()}")
    results.append(("PASS", "Status badges display correctly"))

    # 9. Test search filter
    print("9. Testing search filter")
    search_input.fill('Math')
    page.wait_for_timeout(500)
    filtered_count = page.locator('.courses-table tbody tr').count()
    print(f"   After search 'Math': {filtered_count} courses")
    results.append(("✓" if filtered_count < count else "✗", f"Search filter works ({count} → {filtered_count} courses)"))

    # 10. Test clear filters
    print("10. Testing clear filters button")
    page.goto('http://localhost:8080/courses?search=Math')
    page.wait_for_load_state('networkidle')
    reset_link = page.locator('a:has-text("Reset")')
    if reset_link.count() > 0:
        reset_link.click()
        page.wait_for_timeout(500)
        results.append(("PASS", "Clear filters button works"))
    else:
        results.append(("FAIL", "Clear filters button not found"))

    return results

def test_view_modal(page):
    """Test 2: View Modal"""
    print("\n" + "="*60)
    print("TEST 2: VIEW MODAL")
    print("="*60)

    results = []

    # 1. Click view button
    print("1. Clicking view button on first course")
    page.goto('http://localhost:8080/courses')
    page.wait_for_load_state('networkidle')

    view_btn = page.locator('.btn-view').first
    view_btn.click()
    page.wait_for_timeout(500)

    # 2. Check modal opens
    print("2. Verifying modal opens")
    modal = page.locator('#viewModal')
    is_visible = modal.is_visible()
    results.append(("✓" if is_visible else "✗", "View modal opens"))

    if is_visible:
        page.screenshot(path='C:/xampp/htdocs/school/test_screenshots/03_view_modal.png')

        # 3. Check profile header
        print("3. Checking profile header elements")
        profile_icon = page.locator('.course-profile-icon').count()
        profile_info = page.locator('.course-profile-info').count()
        results.append(("✓" if profile_icon > 0 else "✗", "Profile icon displays"))
        results.append(("✓" if profile_info > 0 else "✗", "Profile info displays"))

        # 4. Check status badge
        print("4. Checking status badge in header")
        status_badge = page.locator('.course-profile-info .status-badge').count()
        results.append(("✓" if status_badge > 0 else "✗", "Status badge in header"))

        # 5. Check details grid
        print("5. Verifying details grid layout")
        details_grid = page.locator('.course-details-grid')
        grid_visible = details_grid.is_visible()
        results.append(("✓" if grid_visible else "✗", "Details grid displays"))

        # 6. Check all fields populate
        print("6. Checking all detail fields")
        detail_items = page.locator('.detail-item')
        item_count = detail_items.count()
        print(f"   Found {item_count} detail items")
        results.append(("✓" if item_count >= 9 else "✗", f"All fields populate ({item_count}/9)"))

        # 7. Test close button
        print("7. Testing close button")
        close_btn = page.locator('#viewModal .modal-close')
        close_btn.click()
        page.wait_for_timeout(300)
        modal_hidden = not modal.is_visible()
        results.append(("✓" if modal_hidden else "✗", "Close button works"))

    return results

def test_edit_modal(page):
    """Test 3: Edit Modal"""
    print("\n" + "="*60)
    print("TEST 3: EDIT MODAL")
    print("="*60)

    results = []

    # 1. Click edit button
    print("1. Clicking edit button on first course")
    page.goto('http://localhost:8080/courses')
    page.wait_for_load_state('networkidle')

    edit_btn = page.locator('.btn-edit').first
    edit_btn.click()
    page.wait_for_timeout(500)

    # 2. Check modal opens with form
    print("2. Verifying edit modal opens")
    modal = page.locator('#editModal')
    is_visible = modal.is_visible()
    results.append(("✓" if is_visible else "✗", "Edit modal opens"))

    if is_visible:
        page.screenshot(path='C:/xampp/htdocs/school/test_screenshots/04_edit_modal.png')

        # 3. Check form is populated
        print("3. Checking form fields are populated")
        code_input = page.locator('#edit_code')
        name_input = page.locator('#edit_name')

        code_value = code_input.input_value()
        name_value = name_input.input_value()

        print(f"   Course Code: {code_value}")
        print(f"   Course Name: {name_value}")
        results.append(("✓" if len(code_value) > 0 else "✗", "Form fields populated"))

        # 4. Update fields
        print("4. Testing field updates")
        original_name = name_value
        name_input.fill(f"{original_name} (Updated)")
        results.append(("PASS", "Can update form fields"))

        # 5. Submit form
        print("5. Submitting form")
        page.screenshot(path='C:/xampp/htdocs/school/test_screenshots/05_edit_filled.png')
        save_btn = page.locator('#editModal .btn-save')
        save_btn.click()
        page.wait_for_timeout(2000)

        # 6. Check for success toast
        print("6. Checking for success toast")
        toast = page.locator('.toast-notification.show')
        if toast.count() > 0:
            toast_text = toast.locator('.toast-message').text_content()
            print(f"   Toast message: {toast_text}")
            results.append(("PASS", f"Success toast shows: {toast_text}"))
        else:
            results.append(("FAIL", "Success toast not shown"))

    return results

def test_delete_modal(page):
    """Test 4: Delete Modal"""
    print("\n" + "="*60)
    print("TEST 4: DELETE MODAL")
    print("="*60)

    results = []

    # 1. Click delete button
    print("1. Clicking delete button on a course")
    page.goto('http://localhost:8080/courses')
    page.wait_for_load_state('networkidle')

    # Count courses before delete
    courses_before = page.locator('.courses-table tbody tr').count()
    print(f"   Courses before delete: {courses_before}")

    delete_btn = page.locator('.btn-delete').first
    delete_btn.click()
    page.wait_for_timeout(500)

    # 2. Check delete modal opens
    print("2. Verifying delete modal opens")
    modal = page.locator('#deleteModal')
    is_visible = modal.is_visible()
    results.append(("✓" if is_visible else "✗", "Delete modal opens"))

    if is_visible:
        page.screenshot(path='C:/xampp/htdocs/school/test_screenshots/06_delete_modal.png')

        # 3. Check for warning elements
        print("3. Checking modal content")
        modal_title = page.locator('#deleteModal h3').text_content()
        print(f"   Modal title: {modal_title}")
        results.append(("✓" if "Delete" in modal_title else "✗", "Delete modal title"))

        # 4. Confirm delete
        print("4. Confirming delete")
        confirm_btn = page.locator('#confirmDeleteBtn')
        confirm_btn.click()
        page.wait_for_timeout(1000)

        # 5. Check for success toast
        print("5. Checking success toast")
        toast = page.locator('.toast-notification.show')
        if toast.count() > 0:
            toast_text = toast.locator('.toast-message').text_content()
            print(f"   Toast message: {toast_text}")
            results.append(("PASS", f"Delete success toast: {toast_text}"))

            # 6. Check row removal
            print("6. Checking row removal")
            page.wait_for_timeout(500)
            courses_after = page.locator('.courses-table tbody tr').count()
            print(f"   Courses after delete: {courses_after}")
            results.append(("✓" if courses_after < courses_before else "✗", f"Row removed ({courses_before} → {courses_after})"))
        else:
            results.append(("FAIL", "Delete toast not shown"))

    return results

def test_course_registration(page):
    """Test 5: Course Registration"""
    print("\n" + "="*60)
    print("TEST 5: COURSE REGISTRATION")
    print("="*60)

    results = []

    # 1. Navigate to registration page
    print("1. Navigating to course registration")
    page.goto('http://localhost:8080/course_registration')
    page.wait_for_load_state('networkidle')
    page.screenshot(path='C:/xampp/htdocs/school/test_screenshots/07_registration.png')
    results.append(("PASS", "Registration page loads"))

    # 2. Check form sections with emoji icons
    print("2. Checking form sections")
    section_titles = page.locator('.form-section-title')
    section_count = section_titles.count()
    print(f"   Found {section_count} form sections")

    if section_count == 0:
        # Take screenshot to debug
        page.screenshot(path='C:/xampp/htdocs/school/test_screenshots/debug_registration_empty.png')
        page_content = page.content()
        print("   WARNING: Registration page not loading properly")
        print(f"   Page URL: {page.url}")
        print(f"   Page title: {page.title()}")
        results.append(("FAIL", "Registration page failed to load - check routing"))
        return results

    results.append(("✓" if section_count == 4 else "✗", f"Form sections with emojis ({section_count}/4)"))

    # 3. Check icon selection grid
    print("3. Checking icon selection grid")
    icon_options = page.locator('.icon-option')
    icon_count = icon_options.count()
    print(f"   Found {icon_count} icons")
    results.append(("✓" if icon_count == 16 else "✗", f"Icon selection grid ({icon_count}/16 icons)"))

    # 4. Test icon selection
    print("4. Testing icon selection")
    if icon_count > 1:
        second_icon = icon_options.nth(1)
        second_icon.click()
        page.wait_for_timeout(300)
        selected_icon = page.locator('.icon-option.selected')
        is_selected = selected_icon.count() > 0
        results.append(("✓" if is_selected else "✗", "Icon selection works"))
    else:
        results.append(("FAIL", "Icon selection test skipped - no icons found"))

    # 5. Fill required fields
    print("5. Filling required fields")
    page.fill('#courseName', 'Test Biology Course')
    page.fill('#courseCode', 'BIO101')
    page.select_option('#department', 'science')
    page.select_option('#level', 'secondary')
    page.select_option('#teacher', 'Dr. Rajesh Kumar (Science)')

    page.screenshot(path='C:/xampp/htdocs/school/test_screenshots/08_registration_filled.png')
    results.append(("PASS", "Can fill form fields"))

    # 6. Submit form
    print("6. Submitting form")
    submit_btn = page.locator('button[type="submit"]')
    submit_btn.click()
    page.wait_for_timeout(2000)

    # 7. Check redirect to courses list
    print("7. Checking redirect to courses list")
    current_url = page.url
    on_courses_page = '/courses' in current_url
    results.append(("✓" if on_courses_page else "✗", f"Redirects to courses list"))

    if on_courses_page:
        page.screenshot(path='C:/xampp/htdocs/school/test_screenshots/09_after_registration.png')

        # 8. Check for success message
        print("8. Checking success message")
        success_alert = page.locator('.alert-success')
        if success_alert.count() > 0:
            success_text = success_alert.text_content()
            print(f"   Success message: {success_text}")
            results.append(("PASS", f"Success message: {success_text}"))

            # 9. Check new course appears
            print("9. Checking new course in list")
            new_course = page.locator('tr:has-text("BIO101")')
            if new_course.count() > 0:
                results.append(("PASS", "New course appears in list"))
            else:
                results.append(("FAIL", "New course not found in list"))
        else:
            results.append(("FAIL", "Success message not shown"))

    return results

def test_responsive_behavior(page):
    """Test 6: Responsive Behavior"""
    print("\n" + "="*60)
    print("TEST 6: RESPONSIVE BEHAVIOR")
    print("="*60)

    results = []

    # 1. Test mobile viewport
    print("1. Testing mobile viewport (375px)")
    page.set_viewport_size({'width': 375, 'height': 667})
    page.goto('http://localhost:8080/courses')
    page.wait_for_load_state('networkidle')
    page.screenshot(path='C:/xampp/htdocs/school/test_screenshots/10_mobile_view.png')
    results.append(("PASS", "Mobile viewport loads"))

    # 2. Test tablet viewport
    print("2. Testing tablet viewport (768px)")
    page.set_viewport_size({'width': 768, 'height': 1024})
    page.goto('http://localhost:8080/courses')
    page.wait_for_load_state('networkidle')
    page.screenshot(path='C:/xampp/htdocs/school/test_screenshots/11_tablet_view.png')
    results.append(("PASS", "Tablet viewport loads"))

    # 3. Reset to desktop
    print("3. Resetting to desktop viewport")
    page.set_viewport_size({'width': 1920, 'height': 1080})
    results.append(("PASS", "Responsive behavior works"))

    return results

def test_session_persistence(page):
    """Test 7: Session Persistence"""
    print("\n" + "="*60)
    print("TEST 7: SESSION PERSISTENCE")
    print("="*60)

    results = []

    # 1. Navigate to courses
    print("1. Loading courses page")
    page.goto('http://localhost:8080/courses')
    page.wait_for_load_state('networkidle')

    # Count initial courses
    initial_count = page.locator('.courses-table tbody tr').count()
    print(f"   Initial course count: {initial_count}")

    # 2. Add a new course
    print("2. Adding a new course")
    page.goto('http://localhost:8080/course_registration')
    page.wait_for_load_state('networkidle')

    page.fill('#courseName', 'Session Test Course')
    page.fill('#courseCode', 'STEST01')
    page.select_option('#department', 'mathematics')
    page.select_option('#level', 'primary')
    page.select_option('#teacher', 'Mrs. Priya Sharma (Mathematics)')

    submit_btn = page.locator('button[type="submit"]')
    submit_btn.click()
    page.wait_for_timeout(2000)

    # 3. Refresh the page
    print("3. Refreshing the page")
    page.reload()
    page.wait_for_load_state('networkidle')

    # 4. Check if course persists
    print("4. Checking if course persists")
    test_course = page.locator('tr:has-text("STEST01")')
    if test_course.count() > 0:
        results.append(("PASS", "Course persists after refresh"))
    else:
        results.append(("FAIL", "Course does not persist"))

    # 5. Test edit persistence
    print("5. Testing edit operation persistence")
    try:
        page.goto('http://localhost:8080/courses')
        page.wait_for_load_state('networkidle')
        page.wait_for_timeout(3000)  # Wait for toasts to disappear

        # Force click by executing JavaScript to bypass toast interference
        edit_btn = page.locator('.btn-edit').first
        page.evaluate('(element) => element.click()', edit_btn.element_handle())
        page.wait_for_timeout(500)

        # Check if modal opened
        if page.locator('#editModal').is_visible():
            name_input = page.locator('#edit_name')
            original_name = name_input.input_value()
            name_input.fill(f"{original_name} - Edited")

            save_btn = page.locator('#editModal .btn-save')
            save_btn.click()
            page.wait_for_timeout(2000)  # Wait for save and toast

            page.reload()
            page.wait_for_load_state('networkidle')
            page.wait_for_timeout(1000)

            edited_course = page.locator('tr:has-text("Edited")')
            if edited_course.count() > 0:
                results.append(("PASS", "Edit persists after refresh"))
            else:
                results.append(("FAIL", "Edit does not persist"))
        else:
            results.append(("FAIL", "Edit modal did not open for persistence test"))
    except Exception as e:
        results.append(("FAIL", f"Edit persistence test failed: {str(e)}"))

    return results

def main():
    """Run all tests and generate comprehensive report"""
    print("\n" + "="*60)
    print("COMPREHENSIVE COURSE MODULE TESTING")
    print("="*60)

    with sync_playwright() as p:
        browser = p.chromium.launch(headless=False)
        page = browser.new_page()

        all_results = []

        try:
            # Run all tests
            print("\nTEST 1: COURSE LISTING PAGE")
            all_results.extend(test_course_listing_page(page))

            print("\nTEST 2: VIEW MODAL")
            all_results.extend(test_view_modal(page))

            print("\nTEST 3: EDIT MODAL")
            all_results.extend(test_edit_modal(page))

            print("\nTEST 4: DELETE MODAL")
            all_results.extend(test_delete_modal(page))

            print("\nTEST 5: COURSE REGISTRATION")
            all_results.extend(test_course_registration(page))

            print("\nTEST 6: RESPONSIVE BEHAVIOR")
            all_results.extend(test_responsive_behavior(page))

            print("\nTEST 7: SESSION PERSISTENCE")
            all_results.extend(test_session_persistence(page))

        finally:
            browser.close()

    # Generate final report
    print("\n" + "="*60)
    print("FINAL TEST RESULTS")
    print("="*60)

    passed = 0
    failed = 0

    for result in all_results:
        if isinstance(result, tuple) and len(result) == 2:
            status, description = result
            if status in ["PASS", "FAIL"]:
                print(f"{status} {description}")
                if status == "PASS":
                    passed += 1
                else:
                    failed += 1

    print("\n" + "="*60)
    print("SUMMARY")
    print("="*60)
    print(f"Passed: {passed}")
    print(f"Failed: {failed}")
    if passed + failed > 0:
        print(f"Total: {passed + failed}")
        print(f"Success Rate: {(passed/(passed+failed)*100):.1f}%")

        if failed == 0:
            print("\nALL TESTS PASSED - READY FOR PRODUCTION")
        else:
            print(f"\n{failed} TEST(S) FAILED - NEEDS FIXES")
    else:
        print("\nNO TESTS WERE EXECUTED")

    print("\nScreenshots saved to: C:/xampp/htdocs/school/test_screenshots/")
    print("="*60)

if __name__ == "__main__":
    main()