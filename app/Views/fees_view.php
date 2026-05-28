<!-- Unified Theme System -->
<link rel="stylesheet" href="<?= base_url('assets/css/theme.css') ?>">
<!-- Page-specific styles -->
<link rel="stylesheet" href="<?= base_url('assets/css/fees.css') ?>">

<div class="fees-page">
    <div class="fees-header">
        <div class="header-content">
            <h1 class="header-title"><?= esc($page_header) ?></h1>
            <p class="header-subtitle">Track fee payments, generate receipts, and manage financial records</p>
        </div>
        <div class="header-actions">
            <button class="btn-export" id="btnExport">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                    <polyline points="7 10 12 15 17 10"></polyline>
                    <line x1="12" y1="15" x2="12" y2="3"></line>
                </svg>
                Export Report
            </button>
            <a href="<?= site_url('fee-collection') ?>" class="btn-collect">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <line x1="12" y1="5" x2="12" y2="19"></line>
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                </svg>
                Collect Fee
            </a>
        </div>
    </div>

    <div class="fees-stats" id="statsGrid">
        </div>

    <div class="fees-filters">
        <div class="filter-search">
            <svg class="search-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="11" cy="11" r="8"></circle>
                <path d="m21 21-4.35-4.35"></path>
            </svg>
            <input type="text" id="searchTerm" placeholder="Search by student, roll no, or father's name...">
        </div>

        <div class="filter-group">
            <select id="filterClass" class="filter-select">
                <option value="">All Classes</option>
                <option value="10-A">Class 10-A</option>
                <option value="10-B">Class 10-B</option>
                <option value="11-A">Class 11-A</option>
                <option value="11-B">Class 11-B</option>
                <option value="12-A">Class 12-A</option>
                <option value="12-B">Class 12-B</option>
            </select>

            <select id="filterStatus" class="filter-select">
                <option value="">All Status</option>
                <option value="paid">Paid</option>
                <option value="pending">Pending</option>
                <option value="partial">Partial</option>
                <option value="overdue">Overdue</option>
            </select>

            <select id="filterMonth" class="filter-select">
                <option value="December 2024">December 2024</option>
                <option value="November 2024">November 2024</option>
                <option value="October 2024">October 2024</option>
                <option value="September 2024">September 2024</option>
            </select>
        </div>
    </div>

    <div class="results-summary" id="resultsSummary">
        </div>

    <div class="fees-table-container">
        <table class="fees-table">
            <thead>
                <tr>
                    <th>Student</th>
                    <th>Class</th>
                    <th>Father's Name</th>
                    <th>Contact</th>
                    <th>Total Fee</th>
                    <th>Paid</th>
                    <th>Pending</th>
                    <th>Due Date</th>
                    <th>Status</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody id="feesTableBody">
                </tbody>
        </table>

        <div class="pagination" id="paginationContainer"></div>
    </div>
</div>

<div id="paymentModal" class="modal-overlay hidden">
    <div class="payment-modal">
        <div class="modal-header">
            <h2>💰 Collect Fee</h2>
            <button class="modal-close" onclick="closeAllModals()">✕</button>
        </div>
        <div class="modal-body">
            <div class="student-details" id="pmStudentDetails"></div>
            <div class="fee-breakdown" id="pmFeeBreakdown"></div>
            <div class="payment-form">
                <div class="form-group">
                    <label for="paymentAmount">Amount to Collect *</label>
                    <input type="number" id="paymentAmount" class="form-input" placeholder="Enter amount">
                </div>
                <div class="form-group">
                    <label for="paymentMode">Payment Mode *</label>
                    <select id="paymentMode" class="form-input">
                        <option value="Cash">Cash</option>
                        <option value="Card">Card</option>
                        <option value="UPI">UPI</option>
                        <option value="Bank Transfer">Bank Transfer</option>
                    </select>
                </div>
                <div class="form-group">
                    <label for="paymentRemarks">Remarks</label>
                    <textarea id="paymentRemarks" class="form-input" rows="2" placeholder="Optional notes..."></textarea>
                </div>
            </div>
        </div>
        <div class="modal-footer">
            <button class="btn-modal btn-cancel" onclick="closeAllModals()">Cancel</button>
            <button class="btn-modal btn-confirm" id="btnProcessPayment">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <rect x="2" y="5" width="20" height="14" rx="2"></rect>
                    <line x1="2" y1="10" x2="22" y2="10"></line>
                </svg>
                Process Payment
            </button>
        </div>
    </div>
</div>

<div id="receiptModal" class="modal-overlay hidden">
    <div class="receipt-modal">
        <div class="modal-header">
            <h2>🧾 Fee Receipt</h2>
            <button class="modal-close" onclick="closeAllModals()">✕</button>
        </div>
        <div class="modal-body" id="receiptModalBody">
            </div>
        <div class="modal-footer">
            <button class="btn-modal btn-cancel" onclick="closeAllModals()">Close</button>
            <button class="btn-modal btn-confirm" onclick="window.print()">Print Receipt</button>
        </div>
    </div>
</div>

<div id="detailsModal" class="modal-overlay hidden">
    <div class="payment-modal">
        <div class="modal-header">
            <h2>👁️ Fee Statement View</h2>
            <button class="modal-close" onclick="closeAllModals()">✕</button>
        </div>
        <div class="modal-body" id="detailsModalBody"></div>
        <div class="modal-footer">
            <button class="btn-modal btn-cancel" onclick="closeAllModals()">Dismiss</button>
        </div>
    </div>
</div>

<div id="toastContainer" class="toast-notification hidden"></div>

<script src="<?= base_url('assets/js/fees.js') ?>"></script>