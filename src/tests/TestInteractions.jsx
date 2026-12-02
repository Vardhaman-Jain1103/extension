import React, { useRef, useState } from 'react'
import TestCase from '../components/TestCase'

export default function TestInteractions({ onIssueFound }) {
  const testCases = [
    {
      id: 'int-1',
      title: 'Drag and Drop',
      description: 'Drag box A to box B. Expected: "Drag from Box A to Box B", not "target_label"',
      issue: 'CON-6661',
      steps: ['Drag the red box to the blue box', 'Check: Target element name or "target_label"?'],
      component: <DragDropTest />
    },
    {
      id: 'int-2',
      title: 'Hover Menu',
      description: 'Hover over menu item, submenu appears. Expected: Hover step recorded before click',
      issue: 'CON-6662',
      steps: ['Hover over "File" to show submenu', 'Click "New" in submenu'],
      component: (
        <div className="test-case-content">
          <div className="hover-menu">
            <div className="menu-item">
              File
              <div className="submenu">
                <div>New</div>
                <div>Open</div>
                <div>Save</div>
              </div>
            </div>
          </div>
          <small>Issue: If only click recorded (no hover), that's CON-6662</small>
        </div>
      )
    },
    {
      id: 'int-3',
      title: 'Right-Click Context Menu',
      description: 'Right-click element. Expected: Custom context menu, extension options accessible',
      issue: 'CON-6633',
      steps: ['Right-click on text', 'Check: Can you access extension menu options?'],
      component: (
        <div className="test-case-content">
          <div className="right-click-area" onContextMenu={(e) => e.preventDefault()}>
            Right-click on this area
          </div>
          <small>Test: Does SAP/custom menu block extension options?</small>
        </div>
      )
    },
    {
      id: 'int-4',
      title: 'Scroll Events',
      description: 'Scroll within container. Expected: Scroll position tracked',
      issue: 'NEW',
      steps: ['Scroll down in the box below', 'Check: Scroll event captured?'],
      component: (
        <div className="scroll-container">
          <p>Scroll down to see more content...</p>
          {Array.from({ length: 20 }).map((_, i) => (
            <p key={i}>Line {i + 1}</p>
          ))}
        </div>
      )
    },
    {
      id: 'int-5',
      title: 'Double Click',
      description: 'Double-click element. Expected: Double-click step recorded',
      issue: 'NEW',
      steps: ['Double-click the box below', 'Check: Double-click recorded?'],
      component: (
        <div className="test-case-content">
          <div
            className="double-click-box"
            onDoubleClick={() => alert('Double-clicked!')}
          >
            Double-click me
          </div>
        </div>
      )
    },
    {
      id: 'int-6',
      title: 'Focus & Blur Events',
      description: 'Click to focus input, then click away. Expected: Focus and blur events',
      issue: 'NEW',
      steps: ['Click input to focus', 'Type something', 'Click outside to blur'],
      component: (
        <div className="test-case-content">
          <input
            type="text"
            placeholder="Focus on me"
            onFocus={() => console.log('Focused')}
            onBlur={() => console.log('Blurred')}
          />
          <button>Click to blur input</button>
        </div>
      )
    }
  ]

  return (
    <div className="test-category">
      <h2>🖱️ Interactions Testing</h2>
      <p>Test advanced mouse and pointer interactions: drag/drop, hover, double-click, etc.</p>
      <div className="test-cases">
        {testCases.map(test => (
          <TestCase key={test.id} test={test} onIssueFound={onIssueFound} />
        ))}
      </div>
    </div>
  )
}

function DragDropTest() {
  const [dropped, setDropped] = useState(false)

  return (
    <div className="test-case-content">
      <div className="drag-drop-area">
        <div
          className="draggable"
          draggable
          onDragStart={(e) => e.dataTransfer.effectAllowed = 'move'}
        >
          Box A (Red)
        </div>
        <div
          className="droppable"
          onDragOver={(e) => e.preventDefault()}
          onDrop={() => setDropped(true)}
        >
          Box B (Blue) {dropped && '✓ Dropped!'}
        </div>
      </div>
      <small>Issue: If step says "Drag from... to target_label", that's CON-6661</small>
    </div>
  )
}
