import React, { useState } from 'react'
import './IssueLogger.css'

export default function IssueLogger({ issues, onAddIssue }) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [severity, setSeverity] = useState('High')
  const [isOpen, setIsOpen] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!title.trim()) return

    const issue = {
      id: `ISS-${Date.now()}`,
      title,
      description,
      severity,
      timestamp: new Date().toLocaleString(),
      github: false
    }

    onAddIssue(issue)
    setTitle('')
    setDescription('')
    setSeverity('High')
    setIsOpen(false)
  }

  const exportToJSON = () => {
    const json = JSON.stringify(issues, null, 2)
    const blob = new Blob([json], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `contextqa-issues-${new Date().toISOString().split('T')[0]}.json`
    a.click()
  }

  return (
    <div className="issue-logger">
      <div className="logger-header">
        <h3>📋 Issue Logger</h3>
        <span className="issue-count">{issues.length}</span>
      </div>

      <div className="logger-content">
        {!isOpen ? (
          <div className="logger-empty" >
            <button className="btn-new-issue" onClick={() => setIsOpen(true)}>
              + New Issue
            </button>
            {issues.length > 0 && (
              <button className="btn-export" onClick={exportToJSON}>
                📥 Export JSON
              </button>
            )}
          </div>
        ) : (
          <form className="logger-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Title *</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Brief issue title"
                required
              />
            </div>

            <div className="form-group">
              <label>Description</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="What was the issue? What was expected vs actual?"
                rows="4"
              />
            </div>

            <div className="form-group">
              <label>Severity</label>
              <select value={severity} onChange={(e) => setSeverity(e.target.value)}>
                <option>Urgent</option>
                <option>High</option>
                <option>Medium</option>
                <option>Low</option>
              </select>
            </div>

            <div className="form-actions">
              <button type="submit" className="btn-submit">Save Issue</button>
              <button type="button" className="btn-cancel" onClick={() => setIsOpen(false)}>
                Cancel
              </button>
            </div>
          </form>
        )}

        <div className="issues-list">
          {issues.map((issue) => (
            <div key={issue.id} className={`issue-item severity-${issue.severity}`}>
              <div className="issue-header">
                <h4>{issue.title}</h4>
                <span className={`severity-badge ${issue.severity.toLowerCase()}`}>
                  {issue.severity}
                </span>
              </div>
              {issue.description && (
                <p className="issue-description">{issue.description}</p>
              )}
              <div className="issue-meta">
                <small>{issue.timestamp}</small>
              </div>
            </div>
          ))}
        </div>

        {issues.length > 0 && (
          <div className="logger-footer">
            <button className="btn-clear" onClick={() => {
              if (window.confirm('Clear all issues?')) {
                window.location.reload()
              }
            }}>
              🗑️ Clear All
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
