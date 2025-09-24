import React, { useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { fetchPosts } from './postsSlice'

export default function PostsList() {
  const dispatch = useDispatch()
  const { items, loading, error } = useSelector(state => state.posts)

  useEffect(() => {
    // chỉ gọi khi chưa load
    if (loading === 'idle' || loading === 'idle') {
      dispatch(fetchPosts())
    } else if (loading === 'idle') {
      dispatch(fetchPosts())
    }
  }, [dispatch, loading])

  if (loading === 'pending') return <p>Đang tải...</p>
  if (loading === 'failed') return <p>Lỗi: {error}</p>

  return (
    <div>
      <h2>Danh sách bài viết</h2>
      <ul>
        {items.map(post => (
          <li key={post.id} style={{marginBottom: '1rem'}}>
            <strong>{post.title}</strong>
            <p>{post.body}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}