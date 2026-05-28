document.addEventListener('DOMContentLoaded', () => {
    
    // STATE ENGINE SETUP
    let activeTab = 'all';
    let selectedChatId = null;
    let searchQuery = '';
    let conversations = { all: [], announcements: [], teachers: [], groups: [] };
    let chatMessages = {};
    let conversationToDelete = null;

    // INTERACTION NODES
    const conversationsTarget = document.getElementById('conversations-target');
    const chatAreaTarget = document.getElementById('chat-area-target');
    const searchInput = document.getElementById('search-input');
    const composeModal = document.getElementById('compose-modal');
    const deleteModal = document.getElementById('delete-modal');
    const toastNode = document.getElementById('toast-notification');

    // INITIALIZATION RUNNER
    const init = () => {
        loadMessagesData();
        setupGlobalListeners();
        renderSidebar();
        renderChatArea();
        renderDashboardStats();
    };

    // SYSTEM RESILIENCE / INITIAL LOAD DATA
    const loadMessagesData = () => {
        const savedConversations = localStorage.getItem('messagesConversations');
        const savedChatMessages = localStorage.getItem('messagesChatData');

        if (savedConversations && savedChatMessages) {
            try {
                conversations = JSON.parse(savedConversations);
                chatMessages = JSON.parse(savedChatMessages);
            } catch (e) {
                initializeDefaultData();
            }
        } else {
            initializeDefaultData();
        }
    };

    const saveMessagesData = () => {
        localStorage.setItem('messagesConversations', JSON.stringify(conversations));
        localStorage.setItem('messagesChatData', JSON.stringify(chatMessages));
        renderDashboardStats();
    };

    const initializeDefaultData = () => {
        conversations = {
            all: [
                { id: 1, name: 'Principal Office', avatar: '🏛️', type: 'announcement', lastMessage: 'School will remain closed on Friday...', time: '10:30 AM', unread: 2, online: true },
                { id: 2, name: 'Mrs. Priya Sharma', avatar: 'PS', type: 'teacher', subject: 'Mathematics', lastMessage: 'Please check the homework submission...', time: '9:45 AM', unread: 0, online: true },
                { id: 3, name: 'Class 10-A Parents', avatar: '👨‍👩‍👧‍👦', type: 'group', lastMessage: 'Parent: Thank you for the update', time: 'Yesterday', unread: 5, online: false },
                { id: 4, name: 'Dr. Rajesh Kumar', avatar: 'RK', type: 'teacher', subject: 'Science', lastMessage: 'Lab report has been uploaded', time: 'Yesterday', unread: 0, online: false },
                { id: 5, name: 'Sports Department', avatar: '⚽', type: 'announcement', lastMessage: 'Annual sports meet on Dec 20th', time: '2 days ago', unread: 1, online: false },
                { id: 6, name: 'Mr. Amit Verma', avatar: 'AV', type: 'teacher', subject: 'English', lastMessage: 'Essay competition results', time: '3 days ago', unread: 0, online: true },
            ],
            announcements: [],
            teachers: [],
            groups: []
        };

        // Derive subsets automatically
        conversations.announcements = conversations.all.filter(c => c.type === 'announcement');
        conversations.teachers = conversations.all.filter(c => c.type === 'teacher');
        conversations.groups = conversations.all.filter(c => c.type === 'group');

        chatMessages = {
            1: [
                { id: 1, sender: 'them', text: 'Dear Parents and Students,', time: '10:15 AM', type: 'announcement' },
                { id: 2, sender: 'them', text: 'This is to inform you that the school will remain closed on Friday, December 20th, 2024...', time: '10:16 AM', type: 'announcement' }
            ],
            2: [
                { id: 1, sender: 'them', text: "Hello, I wanted to discuss Emma's progress in Mathematics.", time: '9:30 AM', type: 'message' },
                { id: 2, sender: 'me', text: 'Hello Mrs. Sharma, yes I was meaning to discuss the same.', time: '9:32 AM', type: 'message' }
            ]
        };
        saveMessagesData();
    };

    // UI RENDER GENERATORS
    const renderSidebar = () => {
        const sourceList = conversations[activeTab] || conversations.all;
        const filtered = sourceList.filter(chat => 
            chat.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            (chat.subject && chat.subject.toLowerCase().includes(searchQuery.toLowerCase()))
        );

        if (filtered.length === 0) {
            conversationsTarget.innerHTML = `<div class="empty-state-notice" style="padding: 20px; text-align: center; color: #6b7280;">No conversations found</div>`;
            return;
        }

        conversationsTarget.innerHTML = filtered.map(chat => `
            <div class="conversation-item ${selectedChatId === chat.id ? 'active' : ''}" data-id="${chat.id}">
                <div class="conversation-avatar">
                    <span class="avatar-emoji">${chat.avatar}</span>
                    ${chat.online ? '<span class="online-indicator"></span>' : ''}
                </div>
                <div class="conversation-content">
                    <div class="conversation-header">
                        <span class="conversation-name">${chat.name}</span>
                        <span class="conversation-time">${chat.time}</span>
                    </div>
                    <div class="conversation-message">
                        ${chat.subject ? `<span class="message-subject">[${chat.subject}]</span>` : ''}
                        <span class="message-preview">${chat.lastMessage}</span>
                    </div>
                </div>
                <div class="conversation-actions">
                    ${chat.unread > 0 
                        ? `<button class="conversation-action-btn mark-read-btn" data-action="read" data-id="${chat.id}" title="Mark as read">✓</button>` 
                        : `<button class="conversation-action-btn mark-unread-btn" data-action="unread" data-id="${chat.id}" title="Mark as unread">○</button>`
                    }
                    <button class="conversation-action-btn delete-btn" data-action="delete" data-id="${chat.id}" title="Delete conversation">🗑️</button>
                </div>
            </div>
        `).join('');
    };

    const renderChatArea = () => {
        const activeChat = conversations.all.find(c => c.id === selectedChatId);
        
        if (!activeChat) {
            chatAreaTarget.innerHTML = `
                <div class="chat-empty-state">
                    <div class="empty-icon">💬</div>
                    <h3>Select a conversation</h3>
                    <p>Choose a conversation from the sidebar to start messaging</p>
                </div>`;
            return;
        }

        const messages = chatMessages[selectedChatId] || [];

        chatAreaTarget.innerHTML = `
            <div class="chat-header">
                <div class="chat-contact">
                    <div class="chat-avatar">
                        <span class="avatar-emoji">${activeChat.avatar}</span>
                        ${activeChat.online ? '<span class="online-indicator"></span>' : ''}
                    </div>
                    <div class="chat-info">
                        <h3 class="chat-name">${activeChat.name}</h3>
                        ${activeChat.subject ? `<span class="chat-subject">${activeChat.subject}</span>` : ''}
                        ${activeChat.online ? '<span class="chat-status">Online</span>' : ''}
                    </div>
                </div>
                <div class="chat-actions">
                    <button class="chat-action-btn" id="close-chat-frame" title="Back to conversations">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
                    </button>
                    <button class="chat-action-btn action-mark-unread" title="Mark as unread">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
                    </button>
                </div>
            </div>

            <div class="messages-list" id="chat-scroller">
                ${messages.map(msg => `
                    <div class="message ${msg.sender === 'me' ? 'message-sent' : 'message-received'}">
                        ${msg.sender === 'them' && msg.senderName ? `<span class="message-sender">${msg.senderName}</span>` : ''}
                        <div class="message-bubble">
                            <p class="message-text">${msg.text}</p>
                            <span class="message-time">${msg.time}</span>
                        </div>
                    </div>
                `).join('')}
                <div id="anchor-scroller"></div>
            </div>

            <div class="message-input-container">
                <input type="text" id="chat-message-input" class="message-input" placeholder="Type a message...">
                <button class="send-button" id="chat-send-btn" disabled>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
                </button>
            </div>
        `;

        // Scroll Element Adjustment Execution
        setTimeout(() => {
            const anchor = document.getElementById('anchor-scroller');
            if(anchor) anchor.scrollIntoView({ behavior: 'smooth' });
        }, 50);

        // Track Input Validation Logic
        const chatInput = document.getElementById('chat-message-input');
        const sendBtn = document.getElementById('chat-send-btn');
        chatInput.addEventListener('input', (e) => {
            sendBtn.disabled = !e.target.value.trim();
        });
        chatInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' && !e.shiftKey && chatInput.value.trim()) {
                executeSendMessage(chatInput.value.trim());
            }
        });
    };

    const renderDashboardStats = () => {
        const flatMessages = Object.values(chatMessages).flat();
        document.getElementById('stat-total-messages').innerText = flatMessages.length;
        document.getElementById('stat-unread-messages').innerText = conversations.all.reduce((acc, c) => acc + (c.unread || 0), 0);
        document.getElementById('stat-sent-messages').innerText = flatMessages.filter(m => m.sender === 'me').length;
        document.getElementById('stat-total-conversations').innerText = conversations.all.length;
    };

    // SYSTEM UTILITIES / ACTIONS
    const triggerToast = (msg, type = 'success') => {
        toastNode.innerText = msg;
        toastNode.className = `toast-wrapper type-${type}`;
        toastNode.style.display = 'block';
        setTimeout(() => { toastNode.style.display = 'none'; }, 3000);
    };

    const getCurrentTime = () => {
        return new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true });
    };

    // MESSAGING EVENTS ENGINE
    const executeSendMessage = (text) => {
        const targetChat = conversations.all.find(c => c.id === selectedChatId);
        const newMsg = {
            id: Date.now(),
            sender: 'me',
            text: text,
            time: getCurrentTime(),
            type: targetChat.type === 'group' ? 'group' : 'message'
        };

        if(!chatMessages[selectedChatId]) chatMessages[selectedChatId] = [];
        chatMessages[selectedChatId].push(newMsg);

        // Update active thread records
        conversations.all = conversations.all.map(c => c.id === selectedChatId ? { 
            ...c, lastMessage: text.slice(0, 50), time: getCurrentTime() 
        }: c);
        
        saveMessagesData();
        renderChatArea();
        renderSidebar();
        triggerToast('Message sent successfully!');
    };

    // APP INTERACTION EVENTS ROUTER
    const setupGlobalListeners = () => {
        
        // Search Input Filtering Listener
        searchInput.addEventListener('input', (e) => {
            searchQuery = e.target.value;
            renderSidebar();
        });

        // Tab Filter Selectors
        document.querySelectorAll('.tab-item').forEach(tab => {
            tab.addEventListener('click', (e) => {
                document.querySelectorAll('.tab-item').forEach(t => t.classList.remove('active'));
                tab.classList.add('active');
                activeTab = tab.dataset.tab;
                renderSidebar();
            });
        });

        // Delegated Conversational Item Events Trigger
        conversationsTarget.addEventListener('click', (e) => {
            const actionBtn = e.target.closest('.conversation-action-btn');
            const targetRow = e.target.closest('.conversation-item');
            
            if (actionBtn) {
                e.stopPropagation();
                const id = parseInt(actionBtn.dataset.id);
                const type = actionBtn.dataset.action;

                if (type === 'read') {
                    modifyUnreadStatus(id, 0);
                    triggerToast('Conversation marked as read');
                } else if (type === 'unread') {
                    modifyUnreadStatus(id, 1);
                    triggerToast('Conversation marked as unread', 'info');
                } else if (type === 'delete') {
                    conversationToDelete = id;
                    deleteModal.style.display = 'flex';
                }
                return;
            }

            if (targetRow) {
                selectedChatId = parseInt(targetRow.dataset.id);
                modifyUnreadStatus(selectedChatId, 0);
                renderSidebar();
                renderChatArea();
            }
        });

        // Chat Interface Specific Global Hooks
        chatAreaTarget.addEventListener('click', (e) => {
            if(e.target.closest('#chat-send-btn')) {
                const input = document.getElementById('chat-message-input');
                if(input && input.value.trim()) executeSendMessage(input.value.trim());
            }
            if(e.target.closest('#close-chat-frame')) {
                selectedChatId = null;
                renderChatArea();
                renderSidebar();
            }
            if(e.target.closest('.action-mark-unread')) {
                modifyUnreadStatus(selectedChatId, 1);
                selectedChatId = null;
                renderSidebar();
                renderChatArea();
                triggerToast('Conversation marked as unread', 'info');
            }
        });

        // Modal Action Configurations
        document.getElementById('open-compose-btn').addEventListener('click', () => {
            composeModal.style.display = 'flex';
        });

        document.querySelectorAll('.context-close').forEach(btn => {
            btn.addEventListener('click', () => {
                composeModal.style.display = 'none';
                deleteModal.style.display = 'none';
                conversationToDelete = null;
            });
        });

        // Handle File Attachment Updates
        document.getElementById('file-attachment').addEventListener('change', (e) => {
            const file = e.target.files[0];
            if(file) {
                document.getElementById('attachment-name').innerText = file.name;
            }
        });

        // Submit Compose Action Form Workflow
        document.getElementById('submit-compose-btn').addEventListener('click', () => {
            const rcpt = document.getElementById('compose-recipient').value.trim();
            const sbj = document.getElementById('compose-subject').value.trim();
            const msg = document.getElementById('compose-message').value.trim();

            if(!rcpt || !sbj || !msg) {
                triggerToast('Please fill in all required fields', 'error');
                return;
            }

            let thread = conversations.all.find(c => c.name.toLowerCase() === rcpt.toLowerCase());
            let tId = thread ? thread.id : Date.now();

            if (!thread) {
                const newThread = {
                    id: tId, name: rcpt, avatar: rcpt.slice(0,2).toUpperCase(),
                    type: 'teacher', lastMessage: sbj, time: getCurrentTime(), unread: 0, online: false
                };
                conversations.all.unshift(newThread);
            }

            if(!chatMessages[tId]) chatMessages[tId] = [];
            chatMessages[tId].push({
                id: Date.now(), sender: 'me', text: msg, time: getCurrentTime(), type: 'message'
            });

            // Resync Subsets
            conversations.teachers = conversations.all.filter(c => c.type === 'teacher');
            saveMessagesData();
            
            // Clean/Close form variables
            document.getElementById('compose-recipient').value = '';
            document.getElementById('compose-subject').value = '';
            document.getElementById('compose-message').value = '';
            document.getElementById('attachment-name').innerText = 'Click to attach files';
            composeModal.style.display = 'none';
            
            selectedChatId = tId;
            renderSidebar();
            renderChatArea();
            triggerToast('Message sent successfully!');
        });

        // Confirm Delete Execution Interaction
        document.getElementById('confirm-delete-btn').addEventListener('click', () => {
            if(conversationToDelete) {
                conversations.all = conversations.all.filter(c => c.id !== conversationToDelete);
                conversations.announcements = conversations.all.filter(c => c.type === 'announcement');
                conversations.teachers = conversations.all.filter(c => c.type === 'teacher');
                conversations.groups = conversations.all.filter(c => c.type === 'group');

                delete chatMessages[conversationToDelete];
                if(selectedChatId === conversationToDelete) selectedChatId = null;

                saveMessagesData();
                deleteModal.style.display = 'none';
                conversationToDelete = null;
                renderSidebar();
                renderChatArea();
                triggerToast('Conversation deleted successfully!');
            }
        });
    };

    const modifyUnreadStatus = (id, count) => {
        conversations.all = conversations.all.map(c => c.id === id ? { ...c, unread: count } : c);
        conversations.announcements = conversations.all.filter(c => c.type === 'announcement');
        conversations.teachers = conversations.all.filter(c => c.type === 'teacher');
        conversations.groups = conversations.all.filter(c => c.type === 'group');
        saveMessagesData();
    };

    // Trigger application execution script logic
    init();
});