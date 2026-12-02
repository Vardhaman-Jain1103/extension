import React, { useEffect, useRef } from 'react'
import TestCase from '../components/TestCase'

export default function TestDOM({ onIssueFound }) {
  const testCases = [
    {
      id: 'dom-1',
      title: 'Shadow DOM Elements',
      description: 'Click button inside shadow DOM. Expected: Real locator, not coordinates',
      issue: 'CON-7180',
      steps: ['Click the button in the shadow root below', 'Check extension: real locator or coordinates?'],
      component: <ShadowDOMTest />
    },
    {
      id: 'dom-2',
      title: 'Single iFrame',
      description: 'Click element inside iframe. Expected: Element found on playback',
      issue: 'CON-6202',
      steps: ['Click button inside iframe', 'Check: Element capture includes iframe context?'],
      component: (
        <div className="test-case-content">
          <iframe
            title="Test iframe"
            srcDoc={`<button onclick="alert('Clicked in iframe')">Click me in iframe</button>`}
            className="test-iframe"
          />
        </div>
      )
    },
    {
      id: 'dom-3',
      title: 'Nested iFrames',
      description: 'Click element in nested iframe. Expected: Inner iframe steps work on playback',
      issue: 'CON-6202',
      steps: ['Navigate to nested iframe test', 'Click in outer iframe - works?', 'Click in inner iframe - works?'],
      component: (
        <div className="test-case-content">
          <p>⚠️ This test requires visiting: <code>yashcqa.github.io/iframeTest/#case-nested</code></p>
          <small>Test nested iFrame support there, then report gaps</small>
        </div>
      )
    },
    {
      id: 'dom-4',
      title: 'Web Components',
      description: 'Click custom web component. Expected: Locatable element',
      issue: 'NEW',
      steps: ['Click the custom button component', 'Check: Captured correctly?'],
      component: (
        <div className="test-case-content">
          <CustomButtonComponent />
        </div>
      )
    },
    {
      id: 'dom-5',
      title: 'Slot Elements',
      description: 'Click element in slot. Expected: Real element, not slot container',
      issue: 'NEW',
      steps: ['Click content inside slot', 'Check: Locator points to real element?'],
      component: (
        <div className="test-case-content">
          <SlotContainerComponent>
            <button className="slotted-button">Slotted Button</button>
          </SlotContainerComponent>
        </div>
      )
    },
    {
      id: 'dom-6',
      title: 'New Tab Window',
      description: 'Click link that opens new tab. Expected: Highlighter visible on new tab',
      issue: 'CON-6651',
      steps: ['Click link to open new tab', 'Check: Is highlighter visible on new tab?'],
      component: (
        <div className="test-case-content">
          <a href="https://the-internet.herokuapp.com" target="_blank" rel="noopener noreferrer">
            Open in new tab
          </a>
          <small>Check: Can you interact with extension on new tab?</small>
        </div>
      )
    }
  ]

  return (
    <div className="test-category">
      <h2>🌳 DOM Structure Testing</h2>
      <p>Test complex DOM patterns: Shadow DOM, iframes, web components, slots, and new tabs.</p>
      <div className="test-cases">
        {testCases.map(test => (
          <TestCase key={test.id} test={test} onIssueFound={onIssueFound} />
        ))}
      </div>
    </div>
  )
}

function CustomButtonComponent() {
  return (
    <button className="custom-web-component" onClick={() => alert('Custom component clicked')}>
      Custom Web Component Button
    </button>
  )
}

function ShadowDOMTest() {
  const hostRef = useRef(null)

  useEffect(() => {
    const host = hostRef.current
    const shadowRoot = host.shadowRoot || host.attachShadow({ mode: 'open' })
    const button = document.createElement('button')
    const handleClick = () => alert('Shadow DOM button clicked')

    button.textContent = 'Shadow DOM Button'
    button.addEventListener('click', handleClick)
    shadowRoot.replaceChildren(button)

    return () => button.removeEventListener('click', handleClick)
  }, [])

  return (
    <div className="test-case-content">
      <div ref={hostRef} />
    </div>
  )
}

function SlotContainerComponent({ children }) {
  return (
    <div className="slot-container">
      <div className="slot-wrapper">
        {children || <span>Default slot content</span>}
      </div>
    </div>
  )
}
