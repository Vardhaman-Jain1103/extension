import React, { useState } from 'react'
import TestKeyboard from './tests/TestKeyboard'
import TestElements from './tests/TestElements'
import TestDOM from './tests/TestDOM'
import TestInteractions from './tests/TestInteractions'
import TestForms from './tests/TestForms'
import TestDynamic from './tests/TestDynamic'
import TestSpecial from './tests/TestSpecial'
import TestAccessibility from './tests/TestAccessibility'
import IssueLogger from './components/IssueLogger'
import './App.css'

export default function App() {
  const [activeTab, setActiveTab] = useState('keyboard')
  const [issues, setIssues] = useState([])
  const [showLogger, setShowLogger] = useState(false)

  const tests = {
    keyboard: { name: 'Keyboard Events', component: TestKeyboard },
    elements: { name: 'Elements & Locators', component: TestElements },
    dom: { name: 'DOM Structure', component: TestDOM },
    interactions: { name: 'Interactions', component: TestInteractions },
    forms: { name: 'Forms & Inputs', component: TestForms },
    dynamic: { name: 'Dynamic Content', component: TestDynamic },
    special: { name: 'Special Cases', component: TestSpecial },
    accessibility: { name: 'Accessibility', component: TestAccessibility },
  }

  const ActiveComponent = tests[activeTab].component

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-content">
          <h1>🧪 ContextQA Extension Test Suite</h1>
          <p>Comprehensive testing to find extension gaps</p>
          <button className="btn-logger" onClick={() => setShowLogger(!showLogger)}>
            📋 Issue Logger ({issues.length})
          </button>
        </div>
      </header>

      <div className="container">
        {showLogger && (
          <div className="logger-panel">
            <IssueLogger issues={issues} onAddIssue={(issue) => setIssues([...issues, issue])} />
          </div>
        )}

        <div className="main-content">
          <nav className="tab-nav">
            {Object.entries(tests).map(([key, test]) => (
              <button
                key={key}
                className={`tab-btn ${activeTab === key ? 'active' : ''}`}
                onClick={() => setActiveTab(key)}
              >
                {test.name}
              </button>
            ))}
          </nav>

          <div className="test-content">
            <div className="instructions">
              <h2>How to Test:</h2>
              <ol>
                <li>Install the ContextQA extension (v2.1.19)</li>
                <li>Open the extension and start recording</li>
                <li>Perform the test actions below</li>
                <li>Check what was captured (label, locator, metadata)</li>
                <li>Log any gaps found in the Issue Logger</li>
              </ol>
            </div>
            <ActiveComponent onIssueFound={(issue) => {
              setIssues([...issues, issue])
              setShowLogger(true)
            }} />
          </div>
        </div>
      </div>
    </div>
  )
}
