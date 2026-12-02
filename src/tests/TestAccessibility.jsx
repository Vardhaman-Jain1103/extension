import React from 'react'
import TestCase from '../components/TestCase'

export default function TestAccessibility({ onIssueFound }) {
  const testCases = [
    {
      id: 'a11y-1',
      title: 'Aria-Label on Icon Button',
      description: 'Click button with aria-label. Expected: Label used, not icon glyph',
      issue: 'CON-6894',
      steps: ['Click icon button', 'Check extension: "Favorite" vs "★"?'],
      component: (
        <div className="test-case-content">
          <button aria-label="Add to favorites" className="icon-btn">★</button>
          <button aria-label="Share" className="icon-btn">↗</button>
          <button aria-label="Delete" className="icon-btn">🗑️</button>
        </div>
      )
    },
    {
      id: 'a11y-2',
      title: 'Label Associated with Input',
      description: 'Click label or input. Expected: Label found and recorded',
      issue: 'NEW',
      steps: ['Click the label text', 'Input should focus', 'Check: Label captured?'],
      component: (
        <div className="test-case-content">
          <label htmlFor="user-input">Username:</label>
          <input id="user-input" type="text" />
        </div>
      )
    },
    {
      id: 'a11y-3',
      title: 'ARIA Role on Custom Button',
      description: 'Click div with role="button". Expected: Treated as button',
      issue: 'NEW',
      steps: ['Click the custom button (div with role="button")', 'Check: Recorded as button?'],
      component: (
        <div className="test-case-content">
          <div
            role="button"
            tabIndex={0}
            onClick={() => alert('Custom button clicked')}
            onKeyPress={(e) => e.key === 'Enter' && alert('Custom button clicked')}
            className="custom-btn"
          >
            Custom Button (div with role)
          </div>
        </div>
      )
    },
    {
      id: 'a11y-4',
      title: 'ARIA Live Region',
      description: 'Dynamic text updates in aria-live region. Expected: Updates captured',
      issue: 'NEW',
      steps: ['Click button to trigger update', 'Text changes in live region', 'Check: Update recorded?'],
      component: <LiveRegionTest />
    },
    {
      id: 'a11y-5',
      title: 'Semantic HTML Navigation',
      description: 'Click link in <nav>. Expected: Semantic nav recognized',
      issue: 'NEW',
      steps: ['Click link in navigation', 'Check: Nav context captured?'],
      component: (
        <div className="test-case-content">
          <nav className="semantic-nav">
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      )
    },
    {
      id: 'a11y-6',
      title: 'Form Field with Description',
      description: 'Input with aria-describedby. Expected: Description included in context',
      issue: 'NEW',
      steps: ['Click input', 'Type in field', 'Check: Description captured?'],
      component: (
        <div className="test-case-content">
          <label htmlFor="pwd">Password:</label>
          <input
            id="pwd"
            type="password"
            aria-describedby="pwd-hint"
          />
          <small id="pwd-hint">Must be at least 8 characters</small>
        </div>
      )
    }
  ]

  return (
    <div className="test-category">
      <h2>♿ Accessibility Testing</h2>
      <p>Test ARIA labels, roles, semantic HTML, and accessible names.</p>
      <div className="test-cases">
        {testCases.map(test => (
          <TestCase key={test.id} test={test} onIssueFound={onIssueFound} />
        ))}
      </div>
    </div>
  )
}

function LiveRegionTest() {
  const [message, setMessage] = useState('')

  const triggerUpdate = () => {
    setMessage(`Update at ${new Date().toLocaleTimeString()}`)
  }

  return (
    <div className="test-case-content">
      <button className="btn-primary" onClick={triggerUpdate}>
        Trigger Update
      </button>
      <div aria-live="polite" role="status" className="live-region">
        {message}
      </div>
    </div>
  )
}
