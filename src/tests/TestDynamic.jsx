import React, { useState, useEffect } from 'react'
import TestCase from '../components/TestCase'

export default function TestDynamic({ onIssueFound }) {
  const testCases = [
    {
      id: 'dyn-1',
      title: 'React Re-Rendering',
      description: 'Component re-renders after state change. Expected: Locators still valid',
      issue: 'NEW',
      steps: ['Click button to re-render', 'Immediately click new button that appears', 'Check: Old refs stale?'],
      component: <ReactReRenderTest />
    },
    {
      id: 'dyn-2',
      title: 'Dynamically Added Elements',
      description: 'Click button, new elements appear. Expected: New elements locatable',
      issue: 'NEW',
      steps: ['Click "Add Item"', 'Click the newly added item', 'Check: Element found?'],
      component: <DynamicListTest />
    },
    {
      id: 'dyn-3',
      title: 'Async Data Loading',
      description: 'Wait for async data, then interact. Expected: Wait/timing handled correctly',
      issue: 'NEW',
      steps: ['Click "Load Data"', 'Wait 2 seconds', 'Click the loaded button'],
      component: <AsyncDataTest />
    },
    {
      id: 'dyn-4',
      title: 'Infinite Scroll',
      description: 'Scroll to load more content. Expected: New content recorded',
      issue: 'NEW',
      steps: ['Scroll down', 'More items load', 'Click new item'],
      component: <InfiniteScrollTest />
    },
    {
      id: 'dyn-5',
      title: 'Lazy Loaded Images',
      description: 'Scroll to lazy-load images. Expected: Images load, can interact',
      issue: 'NEW',
      steps: ['Scroll down', 'Images load on scroll', 'Click an image'],
      component: <LazyLoadTest />
    },
    {
      id: 'dyn-6',
      title: 'Real-Time Updates (WebSocket Sim)',
      description: 'Content updates in real-time. Expected: Updates captured correctly',
      issue: 'NEW',
      steps: ['Start recording', 'Wait for automatic updates', 'Click updated element'],
      component: <RealtimeUpdateTest />
    }
  ]

  return (
    <div className="test-category">
      <h2>⚡ Dynamic Content Testing</h2>
      <p>Test dynamic rendering, real-time updates, async data, and performance.</p>
      <div className="test-cases">
        {testCases.map(test => (
          <TestCase key={test.id} test={test} onIssueFound={onIssueFound} />
        ))}
      </div>
    </div>
  )
}

function ReactReRenderTest() {
  const [count, setCount] = useState(0)
  return (
    <div className="test-case-content">
      <button className="btn-primary" onClick={() => setCount(count + 1)}>
        Re-render (Count: {count})
      </button>
      <button className="btn-secondary" onClick={() => alert('Rendered after count change')}>
        New Button (renders at count {count})
      </button>
    </div>
  )
}

function DynamicListTest() {
  const [items, setItems] = useState(['Item 1', 'Item 2'])
  return (
    <div className="test-case-content">
      <button className="btn-primary" onClick={() => setItems([...items, `Item ${items.length + 1}`])}>
        Add Item
      </button>
      <div className="item-list">
        {items.map((item, i) => (
          <div key={i} className="list-item" onClick={() => alert(`Clicked ${item}`)}>{item}</div>
        ))}
      </div>
    </div>
  )
}

function AsyncDataTest() {
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState(null)

  const loadData = () => {
    setLoading(true)
    setTimeout(() => {
      setData('Data Loaded!')
      setLoading(false)
    }, 2000)
  }

  return (
    <div className="test-case-content">
      <button className="btn-primary" onClick={loadData} disabled={loading}>
        {loading ? 'Loading...' : 'Load Data'}
      </button>
      {data && <button className="btn-secondary" onClick={() => alert(data)}>{data}</button>}
    </div>
  )
}

function InfiniteScrollTest() {
  const [items, setItems] = useState(Array.from({ length: 5 }).map((_, i) => `Item ${i + 1}`))

  const handleScroll = (e) => {
    const { scrollTop, scrollHeight, clientHeight } = e.target
    if (scrollHeight - scrollTop <= clientHeight + 50) {
      setItems(prev => [...prev, ...Array.from({ length: 5 }).map((_, i) => `Item ${prev.length + i + 1}`)])
    }
  }

  return (
    <div className="test-case-content">
      <div className="scroll-container" onScroll={handleScroll}>
        {items.map((item, i) => (
          <div key={i} className="scroll-item" onClick={() => alert(`Clicked ${item}`)}>{item}</div>
        ))}
      </div>
    </div>
  )
}

function LazyLoadTest() {
  const [images, setImages] = useState(Array.from({ length: 3 }).map((_, i) => `Image ${i + 1}`))

  return (
    <div className="test-case-content">
      <div className="scroll-container">
        {images.map((img, i) => (
          <div key={i} className="lazy-image" onClick={() => alert(`Clicked ${img}`)} style={{
            background: `hsl(${i * 100}, 70%, 60%)`,
            height: '100px',
            marginBottom: '10px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            borderRadius: '8px',
            color: 'white'
          }}>
            {img} (Lazy Loaded)
          </div>
        ))}
      </div>
    </div>
  )
}

function RealtimeUpdateTest() {
  const [items, setItems] = useState(['Update 1', 'Update 2'])

  useEffect(() => {
    const interval = setInterval(() => {
      setItems(prev => [...prev, `Update ${prev.length + 1}`])
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="test-case-content">
      <small>New updates every 3 seconds...</small>
      <div className="update-list">
        {items.map((item, i) => (
          <div key={i} className="update-item" onClick={() => alert(`Clicked ${item}`)}>
            {item} ⚡
          </div>
        ))}
      </div>
    </div>
  )
}
