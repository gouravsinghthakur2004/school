/**
 * School Management System - Fee Interface Client State Management Driver
 */

// Initial Data Mock Payload Synchronization Repository Array
const initialFeeRecords = [
    { id: 1, student: 'Emma Johnson', rollNo: '2024001', class: '10-A', fatherName: 'Robert Johnson', contact: '+91 98765 11111', totalFee: 45000, paid: 45000, pending: 0, status: 'paid', dueDate: '2024-12-15', paymentDate: '2024-12-10', mode: 'Online', paymentHistory: [{ date: '2024-12-10', amount: 45000, mode: 'Online', remarks: 'Full payment' }] },
    { id: 2, student: 'Liam Smith', rollNo: '2024002', class: '10-A', fatherName: 'James Smith', contact: '+91 98765 11112', totalFee: 45000, paid: 45000, pending: 0, status: 'paid', dueDate: '2024-12-15', paymentDate: '2024-12-12', mode: 'Cash', paymentHistory: [{ date: '2024-12-12', amount: 45000, mode: 'Cash', remarks: 'Full payment' }] },
    { id: 3, student: 'Olivia Brown', rollNo: '2024003', class: '10-B', fatherName: 'Michael Brown', contact: '+91 98765 11113', totalFee: 45000, paid: 30000, pending: 15000, status: 'partial', dueDate: '2024-12-15', paymentDate: '2024-12-08', mode: 'Online', paymentHistory: [{ date: '2024-12-08', amount: 30000, mode: 'Online', remarks: 'Partial payment' }] },
    { id: 4, student: 'Noah Davis', rollNo: '2024004', class: '10-A', fatherName: 'David Davis', contact: '+91 98765 11114', totalFee: 45000, paid: 0, pending: 45000, status: 'overdue', dueDate: '2024-12-15', paymentDate: null, mode: null, paymentHistory: [] },
    { id: 5, student: 'Ava Wilson', rollNo: '2024005', class: '11-A', fatherName: 'Thomas Wilson', contact: '+91 98765 11115', totalFee: 50000, paid: 50000, pending: 0, status: 'paid', dueDate: '2024-12-15', paymentDate: '2024-12-11', mode: 'Cheque', paymentHistory: [{ date: '2024-12-11', amount: 50000, mode: 'Cheque', remarks: 'Full payment via cheque' }] },
    { id: 6, student: 'James Miller', rollNo: '2024006', class: '11-B', fatherName: 'Richard Miller', contact: '+91 98765 11116', totalFee: 50000, paid: 25000, pending: 25000, status: 'partial', dueDate: '2024-12-15', paymentDate: '2024-12-09', mode: 'Online', paymentHistory: [{ date: '2024-12-09', amount: 25000, mode: 'Online', remarks: 'First installment' }] },
    { id: 7, student: 'Sophia Garcia', rollNo: '2024007', class: '12-A', fatherName: 'Carlos Garcia', contact: '+91 98765 11117', totalFee: 55000, paid: 55000, pending: 0, status: 'paid', dueDate: '2024-12-15', paymentDate: '2024-12-10', mode: 'Online', paymentHistory: [{ date: '2024-12-10', amount: 55000, mode: 'Online', remarks: 'Full payment' }] },
    { id: 8, student: 'Lucas Martinez', rollNo: '2024008', class: '12-B', fatherName: 'Antonio Martinez', contact: '+91 98765 11118', totalFee: 55000, paid: 0, pending: 55000, status: 'pending', dueDate: '2024-12-20', paymentDate: null, mode: null, paymentHistory: [] },
    { id: 9, student: 'Isabella Rodriguez', rollNo: '2024009', class: '10-A', fatherName: 'Miguel Rodriguez', contact: '+91 98765 11119', totalFee: 45000, paid: 45000, pending: 0, status: 'paid', dueDate: '2024-12-15', paymentDate: '2024-12-14', mode: 'Cash', paymentHistory: [{ date: '2024-12-14', amount: 45000, mode: 'Cash', remarks: 'Full payment' }] },
    { id: 10, student: 'Mason Anderson', rollNo: '2024010', class: '10-B', fatherName: 'William Anderson', contact: '+91 98765 11120', totalFee: 45000, paid: 0, pending: 45000, status: 'pending', dueDate: '2024-12-20', paymentDate: null, mode: null, paymentHistory: [] },
    { id: 11, student: 'Mia Thomas', rollNo: '2024011', class: '11-A', fatherName: 'John Thomas', contact: '+91 98765 11121', totalFee: 50000, paid: 50000, pending: 0, status: 'paid', dueDate: '2024-12-15', paymentDate: '2024-12-13', mode: 'Online', paymentHistory: [{ date: '2024-12-13', amount: 50000, mode: 'Online', remarks: 'Full payment' }] },
    { id: 12, student: 'Ethan Taylor', rollNo: '2024012', class: '11-B', fatherName: 'Daniel Taylor', contact: '+91 98765 11122', totalFee: 50000, paid: 0, pending: 50000, status: 'overdue', dueDate: '2024-12-15', paymentDate: null, mode: null, paymentHistory: [] },
    { id: 13, student: 'Charlotte Moore', rollNo: '2024013', class: '12-A', fatherName: 'Christopher Moore', contact: '+91 98765 11123', totalFee: 55000, paid: 27500, pending: 27500, status: 'partial', dueDate: '2024-12-15', paymentDate: '2024-12-07', mode: 'Cheque', paymentHistory: [{ date: '2024-12-07', amount: 27500, mode: 'Cheque', remarks: 'Half payment' }] },
    { id: 14, student: 'Benjamin Jackson', rollNo: '2024014', class: '12-B', fatherName: 'Matthew Jackson', contact: '+91 98765 11124', totalFee: 55000, paid: 55000, pending: 0, status: 'paid', dueDate: '2024-12-15', paymentDate: '2024-12-12', mode: 'Online', paymentHistory: [{ date: '2024-12-12', amount: 55000, mode: 'Online', remarks: 'Full payment' }] },
    { id: 15, student: 'Amelia White', rollNo: '2024015', class: '10-A', fatherName: 'Andrew White', contact: '+91 98765 11125', totalFee: 45000, paid: 45000, pending: 0, status: 'paid', dueDate: '2024-12-15', paymentDate: '2024-12-11', mode: 'Cash', paymentHistory: [{ date: '2024-12-11', amount: 45000, mode: 'Cash', remarks: 'Full payment' }] },
    { id: 16, student: 'William Harris', rollNo: '2024016', class: '10-B', fatherName: 'George Harris', contact: '+91 98765 11126', totalFee: 45000, paid: 0, pending: 45000, status: 'pending', dueDate: '2024-12-20', paymentDate: null, mode: null, paymentHistory: [] },
    { id: 17, student: 'Ella Martin', rollNo: '2024017', class: '11-A', fatherName: 'Ryan Martin', contact: '+91 98765 11127', totalFee: 50000, paid: 50000, pending: 0, status: 'paid', dueDate: '2024-12-15', paymentDate: '2024-12-14', mode: 'Online', paymentHistory: [{ date: '2024-12-14', amount: 50000, mode: 'Online', remarks: 'Full payment' }] },
    { id: 18, student: 'Jacob Thompson', rollNo: '2024018', class: '11-B', fatherName: 'Edward Thompson', contact: '+91 98765 11128', totalFee: 50000, paid: 15000, pending: 35000, status: 'partial', dueDate: '2024-12-15', paymentDate: '2024-12-05', mode: 'Cash', paymentHistory: [{ date: '2024-12-05', amount: 15000, mode: 'Cash', remarks: 'Partial payment' }] },
    { id: 19, student: 'Abigail Garcia', rollNo: '2024019', class: '12-A', fatherName: 'Samuel Garcia', contact: '+91 98765 11129', totalFee: 55000, paid: 0, pending: 55000, status: 'overdue', dueDate: '2024-12-15', paymentDate: null, mode: null, paymentHistory: [] },
    { id: 20, student: 'Michael Martinez', rollNo: '2024020', class: '12-B', fatherName: 'Luis Martinez', contact: '+91 98765 11130', totalFee: 55000, paid: 55000, pending: 0, status: 'paid', dueDate: '2024-12-15', paymentDate: '2024-12-13', mode: 'Cheque', paymentHistory: [{ date: '2024-12-13', amount: 55000, mode: 'Cheque', remarks: 'Full payment via cheque' }] }
];

// Reactive Core State Interface Definitions
let state = {
    feeRecords: [],
    searchTerm: '',
    selectedClass: '',
    selectedStatus: '',
    selectedMonth: 'December 2024',
    currentPage: 1,
    itemsPerPage: 8,
    selectedFeeRecord: null
};

// Status Badge Utility Styles Configurations
const statusConfig = {
    paid: { label: 'Paid', color: '#10B981', bg: '#D1FAE5', icon: '✓' },
    pending: { label: 'Pending', color: '#F59E0B', bg: '#FEF3C7', icon: '⏳' },
    overdue: { label: 'Overdue', color: '#EF4444', bg: '#FEE2E2', icon: '⚠️' },
    partial: { label: 'Partial', color: '#3B82F6', bg: '#DBEAFE', icon: '◐' }
};

// App Initialization Hook Routine
document.addEventListener('DOMContentLoaded', () => {
    loadStateData();
    initEventListeners();
    renderApp();
});

function loadStateData() {
    const savedFees = localStorage.getItem('feesData');
    if (savedFees) {
        try {
            state.feeRecords = JSON.parse(savedFees);
        } catch (e) {
            state.feeRecords = [...initialFeeRecords];
            saveToStorage();
        }
    } else {
        state.feeRecords = [...initialFeeRecords];
        saveToStorage();
    }
}

function saveToStorage() {
    localStorage.setItem('feesData', JSON.stringify(state.feeRecords));
}

function initEventListeners() {
    document.getElementById('searchTerm').addEventListener('input', (e) => {
        state.searchTerm = e.target.value;
        state.currentPage = 1;
        renderApp();
    });
    
    document.getElementById('filterClass').addEventListener('change', (e) => {
        state.selectedClass = e.target.value;
        state.currentPage = 1;
        renderApp();
    });

    document.getElementById('filterStatus').addEventListener('change', (e) => {
        state.selectedStatus = e.target.value;
        state.currentPage = 1;
        renderApp();
    });

    document.getElementById('filterMonth').addEventListener('change', (e) => {
        state.selectedMonth = e.target.value;
        renderApp();
    });

    document.getElementById('btnProcessPayment').addEventListener('click', processPaymentSubmit);
    document.getElementById('btnExport').addEventListener('click', () => showToast('Exported report spreadsheet successfully!', 'success'));
}

// Global Core UI Orchestration Engine
function renderApp() {
    const filtered = getFilteredRecords();
    renderStats();
    renderResultsSummary(filtered.length);
    renderTable(filtered);
    renderPagination(filtered.length);
}

function getFilteredRecords() {
    return state.feeRecords.filter(record => {
        const matchSearch = record.student.toLowerCase().includes(state.searchTerm.toLowerCase()) ||
                            record.rollNo.includes(state.searchTerm) ||
                            record.fatherName.toLowerCase().includes(state.searchTerm.toLowerCase());
        const matchClass = !state.selectedClass || record.class === state.selectedClass;
        const matchStatus = !state.selectedStatus || record.status === state.selectedStatus;
        return matchSearch && matchClass && matchStatus;
    });
}

// Compute Statistics Calculations
function renderStats() {
    const totalCollected = state.feeRecords.reduce((sum, r) => sum + r.paid, 0);
    const totalPending = state.feeRecords.reduce((sum, r) => sum + r.pending, 0);
    const totalOverdue = state.feeRecords.filter(r => r.status === 'overdue').reduce((sum, r) => sum + r.pending, 0);
    const collectionRate = Math.round((totalCollected / (totalCollected + totalPending)) * 100) || 0;

    const statsGrid = document.getElementById('statsGrid');
    statsGrid.innerHTML = `
        ${createStatCard('💵', `₹${(totalCollected / 100000).toFixed(2)}L`, 'Total Collected', 'green', '↑ +8% vs last month', true)}
        ${createStatCard('⏳', `₹${(totalPending / 100000).toFixed(2)}L`, 'Pending Collection', 'orange', '↓ -12% improvement', true)}
        ${createStatCard('⚠️', `₹${(totalOverdue / 100000).toFixed(2)}L`, 'Overdue Amount', 'red', '+3 students', false)}
        ${createStatCard('📊', `${collectionRate}%`, 'Collection Rate', 'blue', '↑ +5% vs last month', true)}
    `;
}

function createStatCard(icon, value, label, color, trendText, isPositive) {
    const colorMap = {
        green: { bg: 'rgba(16, 185, 129, 0.1)', text: '#10B981' },
        orange: { bg: 'rgba(245, 158, 11, 0.1)', text: '#F59E0B' },
        red: { bg: 'rgba(239, 68, 68, 0.1)', text: '#EF4444' },
        blue: { bg: 'rgba(59, 130, 246, 0.1)', text: '#3B82F6' }
    };
    const activeColor = colorMap[color];
    const trendColor = isPositive ? '#10B981' : '#EF4444';
    const arrow = isPositive ? '↑' : '↓';

    return `
        <div class="fee-card">
            <div class="fee-card-icon" style="background-color: ${activeColor.bg}">
                <span style="font-size: 1.5rem">${icon}</span>
            </div>
            <div class="fee-card-content">
                <div class="fee-card-value" style="color: ${activeColor.text}">${value}</div>
                <div class="fee-card-label">${label}</div>
                <div class="fee-card-trend" style="color: ${trendColor}">${arrow} ${trendText}</div>
            </div>
        </div>
    `;
}

function renderResultsSummary(count) {
    const el = document.getElementById('resultsSummary');
    let html = `<span class="results-count">${count} student${count !== 1 ? 's' : ''}</span>`;
    if (state.searchTerm || state.selectedClass || state.selectedStatus) {
        html += ` <span class="results-filtered">filtered from ${state.feeRecords.length} total</span>`;
    }
    el.innerHTML = html;
}

// Output Interactive Structured Data Grid Lists Rows
function renderTable(filteredRecords) {
    const tbody = document.getElementById('feesTableBody');
    tbody.innerHTML = '';

    if (filteredRecords.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="10">
                    <div class="empty-state">
                        <div class="empty-icon">💰</div>
                        <h3>No fee records found</h3>
                        <p>Try adjusting your search filters parameters</p>
                    </div>
                </td>
            </tr>
        `;
        return;
    }

    const startIndex = (state.currentPage - 1) * state.itemsPerPage;
    const displayed = filteredRecords.slice(startIndex, startIndex + state.itemsPerPage);

    displayed.forEach(record => {
        const tr = document.createElement('tr');
        const badge = statusConfig[record.status] || statusConfig.pending;
        const initials = record.student.split(' ').map(n => n[0]).join('');
        const dueDateFormatted = new Date(record.dueDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });

        tr.innerHTML = `
            <td>
                <div class="student-info">
                    <div class="student-avatar">${initials}</div>
                    <div>
                        <div class="student-name">${record.student}</div>
                        <div class="roll-no">${record.rollNo}</div>
                    </div>
                </div>
            </td>
            <td>${record.class}</td>
            <td>${record.fatherName}</td>
            <td><span class="contact-number">${record.contact}</span></td>
            <td><span class="fee-amount">₹${record.totalFee.toLocaleString()}</span></td>
            <td><span class="fee-amount fee-paid">₹${record.paid.toLocaleString()}</span></td>
            <td><span class="fee-amount ${record.pending > 0 ? 'fee-pending' : ''}">₹${record.pending.toLocaleString()}</span></td>
            <td><span class="due-date ${record.status === 'overdue' ? 'overdue' : ''}">${dueDateFormatted}</span></td>
            <td>
                <span class="fee-status-badge" style="background-color: ${badge.bg}; color: ${badge.color}">
                    ${badge.icon} ${badge.label}
                </span>
            </td>
            <td>
                <div class="action-buttons">
                    ${record.status !== 'paid' ? `<button class="btn-action btn-collect-fee" onclick="openPaymentModal(${record.id})" title="Collect Fee"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="5" width="20" height="14" rx="2"></rect><line x1="2" y1="10" x2="22" y2="10"></line></svg></button>` : ''}
                    ${record.status === 'pending' || record.status === 'overdue' ? `<button class="btn-action btn-reminder" onclick="sendReminder(${record.id})" title="Send Reminder"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg></button>` : ''}
                    ${record.status === 'paid' ? `<button class="btn-action btn-receipt" onclick="openReceiptModal(${record.id})" title="View Receipt"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line></svg></button>` : ''}
                    <button class="btn-action btn-view" onclick="openDetailsModal(${record.id})" title="View Statement"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg></button>
                </div>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

function renderPagination(totalItems) {
    const container = document.getElementById('paginationContainer');
    container.innerHTML = '';
    
    if (totalItems === 0) return;

    const totalPages = Math.ceil(totalItems / state.itemsPerPage);
    const startIndex = (state.currentPage - 1) * state.itemsPerPage + 1;
    const endIndex = Math.min(state.currentPage * state.itemsPerPage, totalItems);

    let html = `<div class="pagination-info">Showing ${startIndex} to ${endIndex} of ${totalItems} students</div>`;
    html += `<div class="pagination-buttons">`;
    
    html += `<button class="pagination-btn" ${state.currentPage === 1 ? 'disabled' : ''} onclick="changePage(${state.currentPage - 1})">Previous</button>`;
    
    for (let i = 1; i <= totalPages; i++) {
        if (i === 1 || i === totalPages || (i >= state.currentPage - 1 && i <= state.currentPage + 1)) {
            html += `<button class="pagination-btn ${state.currentPage === i ? 'active' : ''}" onclick="changePage(${i})">${i}</button>`;
        }
    }

    html += `<button class="pagination-btn" ${state.currentPage === totalPages ? 'disabled' : ''} onclick="changePage(${state.currentPage + 1})">Next</button>`;
    html += `</div>`;
    
    container.innerHTML = html;
}

function changePage(page) {
    state.currentPage = page;
    renderApp();
}

// Action Handlers Logic Engine Pipeline
function openPaymentModal(id) {
    const record = state.feeRecords.find(r => r.id === id);
    state.selectedFeeRecord = record;

    document.getElementById('pmStudentDetails').innerHTML = `
        <div class="detail-row"><span class="detail-label">Student:</span><span class="detail-value">${record.student}</span></div>
        <div class="detail-row"><span class="detail-label">Class:</span><span class="detail-value">${record.class}</span></div>
        <div class="detail-row"><span class="detail-label">Roll No:</span><span class="detail-value">${record.rollNo}</span></div>
    `;

    document.getElementById('pmFeeBreakdown').innerHTML = `
        <div class="breakdown-item"><span class="breakdown-label">Total Fee:</span><span>₹${record.totalFee.toLocaleString()}</span></div>
        <div class="breakdown-item"><span class="breakdown-label">Already Paid:</span><span class="paid">₹${record.paid.toLocaleString()}</span></div>
        <div class="breakdown-item total"><span class="breakdown-label">Pending Amount:</span><span class="pending">₹${record.pending.toLocaleString()}</span></div>
    `;

    document.getElementById('paymentAmount').value = record.pending;
    document.getElementById('paymentRemarks').value = '';
    showModal('paymentModal');
}

function processPaymentSubmit() {
    const record = state.selectedFeeRecord;
    const amount = parseInt(document.getElementById('paymentAmount').value);
    const mode = document.getElementById('paymentMode').value;
    const remarks = document.getElementById('paymentRemarks').value;

    if (!amount || amount <= 0) {
        showToast('Please enter a valid allocation payment amount.', 'error');
        return;
    }
    if (amount > record.pending) {
        showToast('Processing execution validation failure: Amount cannot exceed structural pending balances.', 'error');
        return;
    }

    // Update targeted object properties mutation records inside running memory references states
    state.feeRecords = state.feeRecords.map(r => {
        if (r.id === record.id) {
            const newPaid = r.paid + amount;
            const newPending = r.pending - amount;
            let newStatus = r.status;

            if (newPending === 0) newStatus = 'paid';
            else if (newPaid > 0) newStatus = 'partial';

            const newPaymentLog = {
                date: new Date().toISOString().split('T')[0],
                amount: amount,
                mode: mode,
                remarks: remarks || `${mode} payment transaction log update`
            };

            return {
                ...r,
                paid: newPaid,
                pending: newPending,
                status: newStatus,
                paymentDate: newStatus === 'paid' ? newPaymentLog.date : r.paymentDate,
                mode: mode,
                paymentHistory: [...r.paymentHistory, newPaymentLog]
            };
        }
        return r;
    });

    saveToStorage();
    closeAllModals();
    renderApp();
    showToast(`₹${amount.toLocaleString()} collected successfully from ${record.student}`, 'success');
}

function sendReminder(id) {
    const record = state.feeRecords.find(r => r.id === id);
    showToast(`Reminder notifications transmitted successfully to ${record.fatherName} at ${record.contact}`, 'info');
}

function openReceiptModal(id) {
    const record = state.feeRecords.find(r => r.id === id);
    const container = document.getElementById('receiptModalBody');
    
    container.innerHTML = `
        <div class="receipt-header" style="text-align: center; margin-bottom: 20px;">
            <div class="receipt-school-name" style="font-size: 1.5rem; font-weight: bold; color: #1e293b;">Bloom Academy</div>
            <div class="receipt-title" style="letter-spacing: 2px; color: #64748b; font-size: 0.85rem; margin-top: 5px;">OFFICIAL FEE RECEIPT</div>
        </div>
        <hr style="border: 0; border-top: 1px dashed #e2e8f0; margin: 15px 0;">
        <div class="student-details">
            <div class="detail-row"><span class="detail-label">Student Name:</span><strong>${record.student}</strong></div>
            <div class="detail-row"><span class="detail-label">Roll Number / Class:</span><span>${record.rollNo} | Class ${record.class}</span></div>
            <div class="detail-row"><span class="detail-label">Payment Date / Mode:</span><span>${record.paymentDate || 'N/A'} via ${record.mode || 'N/A'}</span></div>
        </div>
        <div class="fee-breakdown" style="background: #f8fafc; padding: 15px; border-radius: 8px; margin-top: 15px;">
            <div class="breakdown-item" style="display: flex; justify-content: space-between; margin-bottom: 8px;"><span>Total Institutional Term Fee:</span><span>₹${record.totalFee.toLocaleString()}</span></div>
            <div class="breakdown-item" style="display: flex; justify-content: space-between; color: #10B981; font-weight: bold;"><span>Total Amount Settled Paid:</span><span>₹${record.paid.toLocaleString()}</span></div>
        </div>
    `;
    showModal('receiptModal');
}

function openDetailsModal(id) {
    const record = state.feeRecords.find(r => r.id === id);
    const container = document.getElementById('detailsModalBody');

    let historyHtml = '';
    if (record.paymentHistory.length === 0) {
        historyHtml = '<p style="color:#94a3b8; font-style:italic;">No historical transaction entries logged for this account statement record path.</p>';
    } else {
        historyHtml = '<table style="width:100%; border-collapse: collapse; margin-top:10px;">';
        historyHtml += '<thead style="background:#f1f5f9; text-align:left;"><tr><th style="padding:8px;">Date</th><th style="padding:8px;">Amount</th><th style="padding:8px;">Mode</th><th style="padding:8px;">Remarks</th></tr></thead><tbody>';
        record.paymentHistory.forEach(h => {
            historyHtml += `<tr style="border-bottom:1px solid #e2e8f0;"><td style="padding:8px;">${h.date}</td><td style="padding:8px;">₹${h.amount.toLocaleString()}</td><td style="padding:8px;">${h.mode}</td><td style="padding:8px; font-size:0.85rem; color:#64748b;">${h.remarks}</td></tr>`;
        });
        historyHtml += '</tbody></table>';
    }

    container.innerHTML = `
        <h4 style="margin-top:0;">Ledger Context Accounts Statement Profile</h4>
        <div class="student-details" style="margin-bottom:20px;">
            <div class="detail-row"><span class="detail-label">Parent / Guardian:</span><span>${record.fatherName}</span></div>
            <div class="detail-row"><span class="detail-label">Primary Contact:</span><span>${record.contact}</span></div>
        </div>
        <h4>Transaction History Logs</h4>
        ${historyHtml}
    `;
    showModal('detailsModal');
}

// Modal Toggle Window Systems Helpers
function showModal(id) {
    document.getElementById(id).classList.remove('hidden');
}

function closeAllModals() {
    document.getElementById('paymentModal').classList.add('hidden');
    document.getElementById('receiptModal').classList.add('hidden');
    document.getElementById('detailsModal').classList.add('hidden');
    state.selectedFeeRecord = null;
}

// Toast Alert Display Logic
function showToast(message, type = 'success') {
    const toast = document.getElementById('toastContainer');
    toast.textContent = message;
    toast.className = `toast-notification ${type}`;
    toast.classList.remove('hidden');

    setTimeout(() => {
        toast.classList.add('hidden');
    }, 3000);
}