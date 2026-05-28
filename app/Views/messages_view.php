<!-- Unified Theme System -->
<link rel="stylesheet" href="<?= base_url('assets/css/theme.css') ?>">
<!-- Page-specific styles -->
<link rel="stylesheet" href="<?= base_url('assets/css/messages.css') ?>">

<div class="messages-page">

    <div class="messages-stats-row">
        <div class="messages-stat-card">
            <div class="messages-stat-label">Total Messages</div>
            <div class="messages-stat-value" id="stat-total-messages">0</div>
        </div>
        <div class="messages-stat-card">
            <div class="messages-stat-label">Unread</div>
            <div class="messages-stat-value messages-stat-unread" id="stat-unread-messages">0</div>
        </div>
        <div class="messages-stat-card">
            <div class="messages-stat-label">Sent</div>
            <div class="messages-stat-value messages-stat-sent" id="stat-sent-messages">0</div>
        </div>
        <div class="messages-stat-card">
            <div class="messages-stat-label">Conversations</div>
            <div class="messages-stat-value" id="stat-total-conversations">0</div>
        </div>
    </div>

    <div class="messages-container">

        <div class="messages-sidebar">
            <div class="sidebar-header">
                <h2 class="sidebar-title">Messages</h2>
                <button class="btn-compose" id="open-compose-btn">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                        <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                    </svg>
                    New Message
                </button>
            </div>

            <div class="sidebar-search">
                <svg class="search-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <circle cx="11" cy="11" r="8"></circle>
                    <path d="m21 21-4.35-4.35"></path>
                </svg>
                <input type="text" id="search-input" placeholder="Search messages...">
            </div>

            <div class="message-tabs">
                <button class="tab-item active" data-tab="all">💬 All</button>
                <button class="tab-item" data-tab="announcements">📢 Announcements</button>
                <button class="tab-item" data-tab="teachers">👨‍🏫 Teachers</button>
                <button class="tab-item" data-tab="groups">👥 Groups</button>
            </div>

            <div class="conversations-list" id="conversations-target"></div>
        </div>

        <div class="chat-area" id="chat-area-target">
            </div>
    </div>
</div>

<div class="modal-overlay" id="compose-modal" style="display: none;">
    <div class="compose-modal">
        <div class="modal-header">
            <h2>✉️ New Message</h2>
            <button class="modal-close context-close">✕</button>
        </div>
        <div class="modal-body">
            <div class="compose-form">
                <div class="form-group">
                    <label>To *</label>
                    <div class="recipient-search">
                        <input type="text" id="compose-recipient" class="form-input" placeholder="Search or type recipient...">
                    </div>
                </div>
                <div class="form-group">
                    <label>Subject *</label>
                    <input type="text" id="compose-subject" class="form-input" placeholder="Enter subject...">
                </div>
                <div class="form-group">
                    <label>Message *</label>
                    <textarea id="compose-message" class="form-textarea" rows="6" placeholder="Type your message..."></textarea>
                </div>
                <div class="form-group">
                    <label>Attachment</label>
                    <div class="file-upload">
                        <input type="file" id="file-attachment" style="display: none;">
                        <label id="file-label-text" for="file-attachment" class="file-upload-label">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"></path>
                            </svg>
                            <span id="attachment-name">Click to attach files</span>
                        </label>
                    </div>
                </div>
            </div>
        </div>
        <div class="modal-footer">
            <button class="btn-modal btn-cancel context-close">Cancel</button>
            <button class="btn-modal btn-send" id="submit-compose-btn">Send Message</button>
        </div>
    </div>
</div>

<div class="modal-overlay" id="delete-modal" style="display: none;">
    <div class="compose-modal confirmation-modal">
        <div class="modal-header">
            <h2>Delete Conversation</h2>
            <button class="modal-close context-close">✕</button>
        </div>
        <div class="modal-body">
            <p>Are you sure you want to delete this conversation? This action cannot be undone.</p>
        </div>
        <div class="modal-footer">
            <button class="btn-modal btn-cancel context-close">Cancel</button>
            <button class="btn-modal btn-delete" id="confirm-delete-btn" style="background-color: #ef4444; color: white;">Delete</button>
        </div>
    </div>
</div>

<div id="toast-notification" class="toast-wrapper" style="display: none;"></div>

<script src="<?= base_url('assets/js/messages.js') ?>"></script>
