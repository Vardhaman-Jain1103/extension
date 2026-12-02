import React, { useState } from 'react'
import TestCase from '../components/TestCase'

export default function TestSpecial({ onIssueFound }) {
  const testCases = [
    {
      id: 'spec-1',
      title: 'Modal Dialog - Keyboard Close',
      description: 'Open modal, press Escape. Expected: Escape key step recorded',
      issue: 'NEW',
      steps: ['Click "Open Modal"', 'Press Escape to close', 'Check: Esc step recorded?'],
      component: <ModalTest />
    },
    {
      id: 'spec-2',
      title: 'Modal - Focus Trap',
      description: 'Open modal, Tab through. Expected: Focus trapped in modal',
      issue: 'NEW',
      steps: ['Click "Open Modal"', 'Press Tab multiple times', 'Check: Focus loops in modal?'],
      component: <ModalTest />
    },
    {
      id: 'spec-3',
      title: 'Expandable Section',
      description: 'Click to expand/collapse. Expected: Both actions recorded',
      issue: 'NEW',
      steps: ['Click "Expand"', 'Click "Collapse"', 'Check: Both recorded?'],
      component: <ExpandableTest />
    },
    {
      id: 'spec-4',
      title: 'Tooltip Hover',
      description: 'Hover to show tooltip. Expected: Hover event recorded',
      issue: 'NEW',
      steps: ['Hover over element to show tooltip', 'Check: Hover recorded?'],
      component: (
        <div className="test-case-content">
          <button className="btn-with-tooltip" title="This is a tooltip">
            Hover for tooltip
          </button>
        </div>
      )
    },
    {
      id: 'spec-5',
      title: 'Sticky Header on Scroll',
      description: 'Scroll past header. Expected: Header stays visible, can interact',
      issue: 'NEW',
      steps: ['Scroll down', 'Click button in sticky header', 'Check: Locator valid?'],
      component: (
        <div className="test-case-content">
          <div className="sticky-header">
            <button className="btn-primary">Sticky Button</button>
          </div>
          <div className="scroll-container">
            {Array.from({ length: 10 }).map((_, i) => (
              <p key={i}>Content line {i + 1}</p>
            ))}
          </div>
        </div>
      )
    },
    {
      id: 'spec-6',
      title: 'Tab Navigation',
      description: 'Click tabs to switch content. Expected: Tab selection recorded',
      issue: 'NEW',
      steps: ['Click "Tab 2"', 'Content changes', 'Click "Tab 3"'],
      component: <TabsTest />
    }
  ]

  return (
    <div className="test-category">
      <h2>🎯 Special Cases Testing</h2>
      <p>Test modals, tabs, tooltips, expandables, and other UI patterns.</p>
      <div className="test-cases">
        {testCases.map(test => (
          <TestCase key={test.id} test={test} onIssueFound={onIssueFound} />
        ))}
      </div>
    </div>
  )
}

function ModalTest() {
  const [open, setOpen] = useState(false)

  return (
    <div className="test-case-content">
      <button className="btn-primary" onClick={() => setOpen(true)}>Open Modal</button>
      {open && (
        <div className="modal-overlay" onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}>
          <div className="modal-content" tabIndex={-1}>
            <h3>Modal Dialog</h3>
            <p>Press Escape to close</p>
            <button className="btn-primary" onClick={() => setOpen(false)}>Close</button>
          </div>
        </div>
      )}
    </div>
  )
}

function ExpandableTest() {
  const [expanded, setExpanded] = useState(false)

  return (
    <div className="test-case-content">
      <button className="btn-primary" onClick={() => setExpanded(!expanded)}>
        {expanded ? '▼ Collapse' : '▶ Expand'}
      </button>
      {expanded && (
        <div className="expanded-content">
          <p>Hidden content now visible</p>
          <button className="btn-secondary">Action in expanded section</button>
        </div>
      )}
    </div>
  )
}

function TabsTest() {
  const [activeTab, setActiveTab] = useState(0)
  const tabs = ['Tab 1', 'Tab 2', 'Tab 3']
  const content = [
    'Content for Tab 1',
    'Content for Tab 2',
    'Content for Tab 3'
  ]

  return (
    <div className="test-case-content">
      <div className="tab-buttons">
        {tabs.map((tab, i) => (
          <button
            key={i}
            className={`tab-btn ${activeTab === i ? 'active' : ''}`}
            onClick={() => setActiveTab(i)}
          >
            {tab}
          </button>
        ))}
      </div>
      <div className="tab-content">{content[activeTab]}</div>
    </div>
  )
}
