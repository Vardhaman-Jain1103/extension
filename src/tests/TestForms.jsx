import React, { useState } from 'react'
import TestCase from '../components/TestCase'

export default function TestForms({ onIssueFound }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    country: '',
    agree: false
  })

  const testCases = [
    {
      id: 'form-1',
      title: 'Long Text Input (50+ chars)',
      description: 'Type long string (100 chars). Expected: Full text captured, not truncated',
      issue: 'CON-6659',
      steps: ['Type a long string in the field', 'Check: Full text or truncated?'],
      component: (
        <div className="test-case-content">
          <input
            type="text"
            placeholder="Type 100+ character string here..."
            onChange={(e) => setFormData({...formData, name: e.target.value})}
          />
          <div className="test-result">Length: {formData.name.length} characters</div>
        </div>
      )
    },
    {
      id: 'form-2',
      title: 'Masked Input (Credit Card)',
      description: 'Type in masked input. Expected: Captured correctly, security respected',
      issue: 'NEW',
      steps: ['Type credit card number', 'Check: Masked input handled correctly?'],
      component: (
        <div className="test-case-content">
          <input
            type="text"
            placeholder="1234 5678 9012 3456"
            maxLength="19"
            onChange={(e) => {
              const val = e.target.value.replace(/\s/g, '').substring(0, 16)
              const formatted = val.match(/.{1,4}/g)?.join(' ') || val
              setFormData({...formData, name: formatted})
            }}
          />
          <small>Masked input field - test capture</small>
        </div>
      )
    },
    {
      id: 'form-3',
      title: 'Form Validation Error Messages',
      description: 'Enter invalid email, error appears. Expected: Error message captured',
      issue: 'NEW',
      steps: ['Type invalid email', 'Press Tab/submit to trigger error', 'Check: Error recorded?'],
      component: (
        <div className="test-case-content">
          <EmailValidationTest />
        </div>
      )
    },
    {
      id: 'form-4',
      title: 'Select Dropdown',
      description: 'Click dropdown, select option. Expected: Both clicks recorded',
      issue: 'NEW',
      steps: ['Click dropdown', 'Select an option', 'Check: Both actions captured?'],
      component: (
        <div className="test-case-content">
          <select onChange={(e) => setFormData({...formData, country: e.target.value})}>
            <option>Select Country</option>
            <option>USA</option>
            <option>Canada</option>
            <option>UK</option>
            <option>India</option>
          </select>
        </div>
      )
    },
    {
      id: 'form-5',
      title: 'Checkbox Group',
      description: 'Click multiple checkboxes. Expected: Each click recorded individually',
      issue: 'NEW',
      steps: ['Check "Option 1"', 'Check "Option 2"', 'Uncheck "Option 1"'],
      component: (
        <div className="test-case-content">
          <div className="checkbox-group">
            {['Option 1', 'Option 2', 'Option 3'].map((opt) => (
              <label key={opt}>
                <input type="checkbox" onChange={(e) => console.log(opt, e.target.checked)} />
                {opt}
              </label>
            ))}
          </div>
        </div>
      )
    },
    {
      id: 'form-6',
      title: 'File Input Upload',
      description: 'Click file input, select file. Expected: File selection recorded',
      issue: 'NEW',
      steps: ['Click file input', 'Select a file from dialog', 'Check: File recorded?'],
      component: (
        <div className="test-case-content">
          <input type="file" onChange={(e) => console.log('File selected:', e.target.files[0]?.name)} />
          <small>Test: File upload interaction recorded?</small>
        </div>
      )
    }
  ]

  return (
    <div className="test-category">
      <h2>📝 Forms & Inputs Testing</h2>
      <p>Test complex form interactions: validation, masked inputs, file uploads, dropdowns.</p>
      <div className="test-cases">
        {testCases.map(test => (
          <TestCase key={test.id} test={test} onIssueFound={onIssueFound} />
        ))}
      </div>
    </div>
  )
}

function EmailValidationTest() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')

  const handleBlur = () => {
    if (email && !email.includes('@')) {
      setError('Invalid email address')
    } else {
      setError('')
    }
  }

  return (
    <div>
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        onBlur={handleBlur}
        placeholder="Enter email"
      />
      {error && <div className="error-message">{error}</div>}
    </div>
  )
}
