import React, { useState } from 'react'
import '../styles/DashboardPage.css'

export default function DashboardPage({ user, setUser, onNavigate }) {
  const [activeSection, setActiveSection] = useState('overview')
  const [settings, setSettings] = useState({ notifications: true, twoFactor: false, theme: 'light' })
  const [settingsSaved, setSettingsSaved] = useState(false)

  if (!user) {
    return (
      <div className="dashboard-page">
        <div className="login-prompt">
          <h2>Please log in to access your dashboard</h2>
          <button className="btn-login-redirect" onClick={() => setUser({ name: 'John Doe' })}>
            Login Now
          </button>
        </div>
      </div>
    )
  }

  const handleSaveSettings = () => {
    setSettingsSaved(true)
    setTimeout(() => setSettingsSaved(false), 2000)
  }

  const stats = [
    { label: 'Total Projects', value: '12', icon: '📁' },
    { label: 'Active Tasks', value: '8', icon: '✅' },
    { label: 'Team Members', value: '5', icon: '👥' },
    { label: 'Completed', value: '89%', icon: '📊' },
  ]

  const projects = [
    { id: 1, name: 'Website Redesign', status: 'In Progress', progress: 65 },
    { id: 2, name: 'Mobile App', status: 'In Progress', progress: 45 },
    { id: 3, name: 'API Integration', status: 'Completed', progress: 100 },
    { id: 4, name: 'Analytics Dashboard', status: 'Planning', progress: 20 },
  ]

  const tasks = [
    { id: 1, title: 'Review design mockups', due: '2024-01-15', priority: 'High' },
    { id: 2, title: 'Update documentation', due: '2024-01-20', priority: 'Medium' },
    { id: 3, title: 'Fix bug #234', due: '2024-01-10', priority: 'High' },
    { id: 4, title: 'Client presentation', due: '2024-01-25', priority: 'Low' },
  ]

  return (
    <div className="dashboard-page">
      <section className="dashboard-hero">
        <h1>Welcome back, {user.name}! 👋</h1>
        <p>Here's your dashboard overview</p>
      </section>

      <div className="dashboard-container">
        <aside className="dashboard-sidebar">
          <nav className="sidebar-nav">
            <button
              className={`sidebar-link ${activeSection === 'overview' ? 'active' : ''}`}
              onClick={() => setActiveSection('overview')}
            >
              📊 Overview
            </button>
            <button
              className={`sidebar-link ${activeSection === 'projects' ? 'active' : ''}`}
              onClick={() => setActiveSection('projects')}
            >
              📁 Projects
            </button>
            <button
              className={`sidebar-link ${activeSection === 'tasks' ? 'active' : ''}`}
              onClick={() => setActiveSection('tasks')}
            >
              ✅ Tasks
            </button>
            <button
              className={`sidebar-link ${activeSection === 'settings' ? 'active' : ''}`}
              onClick={() => setActiveSection('settings')}
            >
              ⚙️ Settings
            </button>
          </nav>
        </aside>

        <main className="dashboard-content">
          {activeSection === 'overview' && (
            <section className="overview-section">
              <h2>Dashboard Overview</h2>
              <div className="stats-grid">
                {stats.map((stat, idx) => (
                  <div key={idx} className="stat-card">
                    <div className="stat-icon">{stat.icon}</div>
                    <h3>{stat.label}</h3>
                    <p className="stat-value">{stat.value}</p>
                  </div>
                ))}
              </div>

              <div className="recent-activity">
                <h3>Recent Activity</h3>
                <div className="activity-feed">
                  <div className="activity-item">
                    <span className="activity-time">Today</span>
                    <span className="activity-text">Completed task "Update homepage"</span>
                  </div>
                  <div className="activity-item">
                    <span className="activity-time">Yesterday</span>
                    <span className="activity-text">Started project "Mobile App"</span>
                  </div>
                  <div className="activity-item">
                    <span className="activity-time">2 days ago</span>
                    <span className="activity-text">Added team member "Sarah"</span>
                  </div>
                </div>
              </div>
            </section>
          )}

          {activeSection === 'projects' && (
            <section className="projects-section">
              <h2>My Projects</h2>
              <div className="projects-list">
                {projects.map((project) => (
                  <div key={project.id} className="project-item">
                    <div className="project-header">
                      <h3>{project.name}</h3>
                      <span className={`status-badge ${project.status.toLowerCase()}`}>
                        {project.status}
                      </span>
                    </div>
                    <div className="progress-bar">
                      <div
                        className="progress-fill"
                        style={{ width: `${project.progress}%` }}
                      ></div>
                    </div>
                    <span className="progress-text">{project.progress}% Complete</span>
                  </div>
                ))}
              </div>
              <button className="btn-new-project">+ New Project</button>
            </section>
          )}

          {activeSection === 'tasks' && (
            <section className="tasks-section">
              <h2>My Tasks</h2>
              <div className="tasks-list">
                {tasks.map((task) => (
                  <div key={task.id} className="task-item">
                    <input type="checkbox" id={`task-${task.id}`} />
                    <label htmlFor={`task-${task.id}`} className="task-title">{task.title}</label>
                    <span className={`priority-badge ${task.priority.toLowerCase()}`}>
                      {task.priority}
                    </span>
                    <span className="task-due">{task.due}</span>
                  </div>
                ))}
              </div>
              <button className="btn-new-task">+ Add Task</button>
            </section>
          )}

          {activeSection === 'settings' && (
            <section className="settings-section">
              <h2>Settings</h2>
              <div className="settings-form">
                <div className="settings-group">
                  <h3>Profile Settings</h3>
                  <div className="form-group">
                    <label htmlFor="profile-name">Full Name</label>
                    <input id="profile-name" type="text" value={user.name} disabled />
                  </div>
                </div>

                <div className="settings-group">
                  <h3>Preferences</h3>
                  <div className="checkbox-group">
                    <label>
                      <input
                        type="checkbox"
                        checked={settings.notifications}
                        onChange={(e) => setSettings({ ...settings, notifications: e.target.checked })}
                      />
                      Enable email notifications
                    </label>
                  </div>
                  <div className="checkbox-group">
                    <label>
                      <input
                        type="checkbox"
                        checked={settings.twoFactor}
                        onChange={(e) => setSettings({ ...settings, twoFactor: e.target.checked })}
                      />
                      Two-factor authentication
                    </label>
                  </div>
                </div>

                <div className="settings-group">
                  <h3>Theme</h3>
                  <select
                    value={settings.theme}
                    onChange={(e) => setSettings({ ...settings, theme: e.target.value })}
                  >
                    <option value="light">Light</option>
                    <option value="dark">Dark</option>
                    <option value="auto">Auto</option>
                  </select>
                </div>

                <button className="btn-save-settings" onClick={handleSaveSettings}>
                  Save Settings
                </button>
                {settingsSaved && <p className="success-message">✓ Settings saved!</p>}
              </div>
            </section>
          )}
        </main>
      </div>
    </div>
  )
}
