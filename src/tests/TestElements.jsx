import React, { useState } from 'react'
import TestCase from '../components/TestCase'

export default function TestElements({ onIssueFound }) {
  const testCases = [
    {
      id: 'elem-1',
      title: 'Icon-Only Buttons with aria-label',
      description: 'Click icon buttons. Expected: Label shows aria-label (e.g. "Favorite"), not unicode glyph',
      issue: 'CON-6894, CON-6822',
      steps: ['Click the star icon', 'Check extension: does label show "Favorite" or "★"?'],
      component: (
        <div className="test-case-content">
          <div className="icon-buttons">
            <button title="Favorite" aria-label="Favorite">★</button>
            <button title="Share" aria-label="Share">↗</button>
            <button title="Delete" aria-label="Delete">🗑️</button>
            <button title="Settings" aria-label="Settings">⚙️</button>
          </div>
          <small>Test: Does extension use aria-label or the glyph character?</small>
        </div>
      )
    },
    {
      id: 'elem-2',
      title: 'Sortable List - Different Items Same Label',
      description: 'Click each item in sortable list. Expected: Different labels for each item',
      issue: 'CON-7184',
      steps: ['Click "First" item', 'Check label', 'Click "Second" item', 'Check label', 'Click "Third" item', 'Check label'],
      component: (
        <div className="test-case-content">
          <div className="sortable-list">
            <div className="sortable-item" data-name="First">First Item</div>
            <div className="sortable-item" data-name="Second">Second Item</div>
            <div className="sortable-item" data-name="Third">Third Item</div>
            <div className="sortable-item" data-name="Fourth">Fourth Item</div>
          </div>
          <small>Issue: If all click steps say "Second", that's CON-7184</small>
        </div>
      )
    },
    {
      id: 'elem-3',
      title: 'Empty/Missing Element Labels',
      description: 'Click buttons with no visible text. Expected: Use accessible name (aria-label, title, or role)',
      issue: 'CON-6639, CON-6706',
      steps: ['Click buttons below', 'Check: Does step label show "More" or empty?'],
      component: (
        <div className="test-case-content">
          <div className="element-group">
            <button>⋯</button>
            <button aria-label="More options">⋮</button>
            <button title="Expand">▼</button>
            <button>...</button>
          </div>
          <small>Test: Which buttons have readable labels? Which show glyphs?</small>
        </div>
      )
    },
    {
      id: 'elem-4',
      title: 'Toolbar Buttons - Similar Styling',
      description: 'SAP-like toolbar with similar buttons. Expected: Each button has unique label',
      issue: 'CON-7123',
      steps: ['Click each toolbar button', 'Check: Are all recorded as "User Menu"?'],
      component: (
        <div className="test-case-content">
          <div className="toolbar">
            <button className="toolbar-btn" title="SAP Menu">≡</button>
            <button className="toolbar-btn" title="User Menu">👤</button>
            <button className="toolbar-btn" title="Help">?</button>
            <button className="toolbar-btn" title="Settings">⚙️</button>
          </div>
          <small>Issue: If all say "User Menu", that's CON-7123</small>
        </div>
      )
    },
    {
      id: 'elem-5',
      title: 'Tree Navigation - Level States',
      description: 'Click tree items. Expected: "Accounting", not "Level 1 Collapsed"',
      issue: 'CON-7029',
      steps: ['Expand tree node', 'Click "Accounting"', 'Check label'],
      component: (
        <div className="test-case-content">
          <div className="tree">
            <div className="tree-item">
              <span>▶ Financial</span>
              <div className="tree-children">
                <div className="tree-item">Accounting</div>
                <div className="tree-item">Payroll</div>
                <div className="tree-item">Budget</div>
              </div>
            </div>
          </div>
          <small>Issue: If "Accounting" recorded as "Level 1 Collapsed", that's CON-7029</small>
        </div>
      )
    },
    {
      id: 'elem-6',
      title: 'Dynamic Elements Added to DOM',
      description: 'Click button, new element appears. Expected: New element locatable',
      issue: 'NEW',
      steps: ['Click "Add Item" button', 'Click newly added item', 'Check if found'],
      component: (
        <div className="test-case-content">
          <DynamicElementTest onIssueFound={onIssueFound} />
        </div>
      )
    }
  ]

  return (
    <div className="test-category">
      <h2>🏷️ Elements & Locators Testing</h2>
      <p>Test element label capture, accessibility labels, and similar elements in lists.</p>
      <div className="test-cases">
        {testCases.map(test => (
          <TestCase key={test.id} test={test} onIssueFound={onIssueFound} />
        ))}
      </div>
    </div>
  )
}

function DynamicElementTest({ onIssueFound }) {
  const [items, setItems] = useState(['Item 1', 'Item 2'])

  return (
    <div>
      <button className="btn-primary" onClick={() => setItems([...items, `Item ${items.length + 1}`])}>
        Add Item
      </button>
      <div className="item-list">
        {items.map((item, i) => (
          <div key={i} className="dynamic-item" data-id={i}>{item}</div>
        ))}
      </div>
    </div>
  )
}
