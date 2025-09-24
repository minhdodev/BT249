import React from 'react'
import PostsList from './features/PostsList'

export default function App() {
  return (
    <div style={{ padding: 20, fontFamily: 'Arial, sans-serif' }}>
      <h1>Demo Redux + JSONPlaceholder</h1>
      <PostsList />
    </div>
  )
}