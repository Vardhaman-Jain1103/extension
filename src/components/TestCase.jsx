import React, { useState } from 'react'
import './TestCase.css'

export default function TestCase({ test, onIssueFound }) {
  const [expanded, setExpanded] = useState(false)

  const handleReportIssue = () => {
    const issue = {
      id: test.id,
      title: test.title,
      description: test.description,
      linkedIssue: test.issue,
      steps: test.steps,
      timestamp: new Date().toISOString()
    }
    onIssueFound(issue)
    alert('Issue logged! Check the Issue Logger panel.')
  }

  return (
    <div className={`test-case ${expanded ? 'expanded' : ''}`}>
      <div className="test-case-header" onClick={() => setExpanded(!expanded)}>
        <div className="test-case-title">
          <h3>{test.title}</h3>
          <span className={`issue-badge ${test.issue === 'NEW' ? 'new' : 'existing'}`}>
            {test.issue}
          </span>
        </div>
        <button className="expand-btn">{expanded ? '▼' : '▶'}</button>
      </div>

      {expanded && (
        <div className="test-case-body">
          <div className="test-description">
            <p><strong>Description:</strong> {test.description}</p>
          </div>

          <div className="test-steps">
            <strong>Steps:</strong>
            <ol>
              {test.steps.map((step, i) => (
                <li key={i}>{step}</li>
              ))}
            </ol>
          </div>

          <div className="test-content-area">
            <strong>Test Component:</strong>
            <div className="component-wrapper">
              {test.component}
            </div>
          </div>

          <div className="test-instructions">
            <strong>⚠️ Testing Instructions:</strong>
            <ul>
              <li>Start the ContextQA extension recording</li>
              <li>Perform the steps above</li>
              <li>Stop recording and check what was captured</li>
              <li>Compare with expected behavior</li>
              <li>If gap found, click "Report Issue" below</li>
            </ul>
          </div>

          <div className="test-actions">
            <button className="btn-report" onClick={handleReportIssue}>
              🐛 Report Issue
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
