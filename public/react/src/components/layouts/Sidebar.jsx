import React from 'react';
import './layout.css';

const sidebarSections = [
  {
    title: 'Main',
    items: [
      { href: '/dashboard', icon: '🏠', text: 'Dashboard' },
      { href: '/analytics', icon: '📊', text: 'Analytics' },
      { href: '/students', icon: '👥', text: 'Students' },
      { href: '/teachers', icon: '👨‍🏫', text: 'Teachers' },
      { href: '/courses', icon: '📚', text: 'Courses' },
      { href: '/attendance', icon: '📅', text: 'Attendance' },
      { href: '/reports', icon: '📊', text: 'Reports' },
      { href: '/fees', icon: '💰', text: 'Fees' },
      { href: '/messages', icon: '📧', text: 'Messages' },
      { href: '/calendar', icon: '📅', text: 'Calendar' }
    ]
  }
];

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="sidebar-brand-icon">🌿</div>
        <span className="sidebar-brand-name">Bloom Academy</span>
      </div>

      <nav className="sidebar-nav">
        {sidebarSections.map((sec) => (
          <div key={sec.title} className="sidebar-section">
            <div className="sidebar-section-title">{sec.title}</div>
            {sec.items.map((item) => (
              <a key={item.href} href={item.href} className={`sidebar-item`}>
                <span className="sidebar-item-icon">{item.icon}</span>
                <span className="sidebar-text">{item.text}</span>
                <span className="sidebar-tooltip">{item.text}</span>
              </a>
            ))}
          </div>
        ))}

        <div className="sidebar-section">
          <div className="sidebar-section-title">Account</div>
          <button id="sidebarLogoutBtn" className="sidebar-item sidebar-logout">
            <span className="sidebar-item-icon">🚪</span>
            <span className="sidebar-text">Logout</span>
            <span className="sidebar-tooltip">Logout</span>
          </button>
        </div>
      </nav>
    </aside>
  );
}
