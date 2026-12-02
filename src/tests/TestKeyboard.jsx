import React, { useState } from 'react'
import TestCase from '../components/TestCase'

export default function TestKeyboard({ onIssueFound }) {
  const [input1, setInput1] = useState('')
  const [input2, setInput2] = useState('')
  const [output, setOutput] = useState('')

  const testCases = [
    {
      id: 'kb-1',
      title: 'Enter Key After Text Input',
      description: 'Type text in field 1, press Enter. Expected: 2 steps (text input + Enter key)',
      issue: 'CON-6638',
      steps: ['Type your name below', 'Press Enter when done'],
      component: (
        <div className="test-case-content">
          <input
            type="text"
            placeholder="Enter your name"
            value={input1}
            onChange={(e) => setInput1(e.target.value)}
            onKeyPress={(e) => {
              if (e.key === 'Enter') {
                setOutput(`Entered: ${input1} at ${new Date().toLocaleTimeString()}`)
              }
            }}
          />
          <div className="test-result">{output}</div>
        </div>
      )
    },
    {
      id: 'kb-2',
      title: 'Tab Key Navigation',
      description: 'Type in first field, press Tab to move to second field, type again. Expected: 2 input steps + 1 Tab step',
      issue: 'CON-6675',
      steps: ['Type in first field', 'Press Tab to move to second', 'Type in second field'],
      component: (
        <div className="test-case-content">
          <div className="input-group">
            <label>First Name:</label>
            <input
              type="text"
              placeholder="First name"
              value={input1}
              onChange={(e) => setInput1(e.target.value)}
            />
          </div>
          <div className="input-group">
            <label>Last Name:</label>
            <input
              type="text"
              placeholder="Last name"
              value={input2}
              onChange={(e) => setInput2(e.target.value)}
            />
          </div>
          {input1 && input2 && (
            <div className="test-result">✅ Both fields filled: {input1} {input2}</div>
          )}
        </div>
      )
    },
    {
      id: 'kb-3',
      title: 'Arrow Keys Navigation',
      description: 'Use arrow keys to select between buttons. Expected: Arrow key steps recorded',
      issue: 'NEW',
      steps: ['Click first button to focus', 'Press arrow keys to navigate', 'Press Enter to select'],
      component: (
        <div className="test-case-content">
          <div className="button-group" role="group">
            <button className="nav-btn">Option A</button>
            <button className="nav-btn">Option B</button>
            <button className="nav-btn">Option C</button>
          </div>
          <p><small>Try using arrow keys to navigate (may need to click first)</small></p>
        </div>
      )
    },
    {
      id: 'kb-4',
      title: 'Ctrl+A Select All + Replace',
      description: 'Click field with prefilled value, press Ctrl+A, type new value. Expected: Single input step (not duplicate)',
      issue: 'CON-6844',
      steps: ['Click the field (prefilled with "original")', 'Press Ctrl+A to select all', 'Type "replacement"'],
      component: (
        <div className="test-case-content">
          <input
            type="text"
            defaultValue="original_value"
            placeholder="Prefilled value"
            onChange={(e) => setInput1(e.target.value)}
          />
          <div className="test-result">Current value: {input1 || 'original_value'}</div>
        </div>
      )
    },
    {
      id: 'kb-5',
      title: 'Ctrl+Shift+Alt Modifier Combos',
      description: 'Press Ctrl+Shift+Right Arrow to select word. Expected: Combo recorded (not individual keys)',
      issue: 'CON-6683',
      steps: ['Click in text field', 'Press Ctrl+Shift+Right Arrow to select word', 'Type replacement'],
      component: (
        <div className="test-case-content">
          <textarea
            defaultValue="This is sample text for testing"
            placeholder="Try Ctrl+Shift+Right Arrow to select word"
            rows="4"
          />
          <small>Note: Check if combo is recorded as one step or multiple steps</small>
        </div>
      )
    },
    {
      id: 'kb-6',
      title: 'Escape Key to Cancel',
      description: 'Open modal/dialog, press Escape to close. Expected: Escape key step recorded',
      issue: 'NEW',
      steps: ['Click button to open dialog', 'Press Escape to close'],
      component: (
        <div className="test-case-content">
          <button className="btn-primary" onClick={() => alert('Press Escape to close this alert (then check extension)')}>
            Open Dialog (press Esc to close)
          </button>
        </div>
      )
    }
  ]

  return (
    <div className="test-category">
      <h2>⌨️ Keyboard Events Testing</h2>
      <p>Test special keyboard keys: Enter, Tab, Arrow keys, Escape, Ctrl combinations, etc.</p>
      <div className="test-cases">
        {testCases.map(test => (
          <TestCase key={test.id} test={test} onIssueFound={onIssueFound} />
        ))}
      </div>
    </div>
  )
}
