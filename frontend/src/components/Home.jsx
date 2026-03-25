import { useState, useEffect } from 'react'
import api from '../api'

function Home() {
  const [posts, setPosts] = useState([])
  const [text, setText] = useState('')
  const [image, setImage] = useState('')
  const [commentText, setCommentText] = useState({})
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [successMsg, setSuccessMsg] = useState('')
  const [currentUserId, setCurrentUserId] = useState('')

  useEffect(() => {
    getCurrentUserId()
    fetchPosts()
  }, [])

  const getCurrentUserId = () => {
    try {
      const token = localStorage.getItem('token')
      if (token) {
        const payload = JSON.parse(atob(token.split('.')[1]))
        setCurrentUserId(payload.userId)
      }
    } catch (err) {
      console.error('Error decoding token:', err)
    }
  }

  const fetchPosts = async () => {
    try {
      const res = await api.get('/posts')
      setPosts(res.data)
    } catch (err) {
      console.error(err)
      setError('Failed to load posts')
    }
  }

  const createPost = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    setSuccessMsg('')
    try {
      await api.post('/post', { text, image })
      setText('')
      setImage('')
      setSuccessMsg('Post created successfully!')
      setTimeout(() => setSuccessMsg(''), 3000)
      fetchPosts()
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create post')
    } finally {
      setLoading(false)
    }
  }

  const likePost = async (id) => {
    try {
      const res = await api.put(`/like/${id}`)
      setPosts(posts.map(post =>
        post._id === id ? res.data.post : post
      ))
    } catch (err) {
      console.error(err)
      setError('Failed to like post')
    }
  }

  const addComment = async (id) => {
    if (!commentText[id]?.trim()) return
    try {
      const res = await api.post(`/comment/${id}`, { text: commentText[id] })
      setPosts(posts.map(post =>
        post._id === id ? res.data.post : post
      ))
      setCommentText({ ...commentText, [id]: '' })
    } catch (err) {
      console.error(err)
      setError('Failed to add comment')
    }
  }

  const getPostUsername = (post) => {
    if (typeof post.userId === 'object' && post.userId?.username) {
      return post.userId.username
    }
    return 'Anonymous'
  }

  const getCommentUsername = (comment) => {
    if (typeof comment.userId === 'object' && comment.userId?.username) {
      return comment.userId.username
    }
    return 'Anonymous'
  }

  const hasLiked = (post) => {
    return post.likes?.includes(currentUserId)
  }

  return (
    <div className="home">
      <div className="create-post">
        <h3>📝 Create Post</h3>
        {error && <p className="error">{error}</p>}
        {successMsg && <p className="success">{successMsg}</p>}
        <form onSubmit={createPost}>
          <textarea
            placeholder="What's on your mind?"
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows="3"
          />
          <input
            type="url"
            placeholder="Image URL (optional)"
            value={image}
            onChange={(e) => setImage(e.target.value)}
          />
          <button type="submit" disabled={loading}>
            {loading ? 'Posting...' : 'Post'}
          </button>
        </form>
      </div>

      <div className="posts-feed">
        <h3>📰 Feed</h3>
        {posts.length === 0 ? (
          <p className="no-posts">No posts yet. Be the first to post!</p>
        ) : (
          posts.map((post) => (
            <div key={post._id} className="post">
              <div className="post-header">
                <div className="avatar">
                  {getPostUsername(post).charAt(0).toUpperCase()}
                </div>
                <div className="post-info">
                  <span className="username">{getPostUsername(post)}</span>
                </div>
              </div>

              {post.text && <p className="post-text">{post.text}</p>}
              {post.image && <img src={post.image} alt="Post" className="post-image" />}

              <div className="post-stats">
                <span>👍 {post.likes?.length || 0} likes</span>
                <span>💬 {post.comments?.length || 0} comments</span>
              </div>

              <div className="post-actions">
                <button
                  className={`like-btn ${hasLiked(post) ? 'liked' : ''}`}
                  onClick={() => likePost(post._id)}
                >
                  {hasLiked(post) ? '👍 Liked' : '👍 Like'}
                </button>
                <button className="comment-btn">
                  💬 Comment
                </button>
              </div>

              <div className="comments">
                {post.comments?.length > 0 && (
                  <div className="comments-list">
                    {post.comments.map((comment, idx) => (
                      <div key={idx} className="comment">
                        <span className="comment-username">{getCommentUsername(comment)}</span>
                        <span className="comment-text">{comment.text}</span>
                      </div>
                    ))}
                  </div>
                )}
                <div className="add-comment">
                  <input
                    type="text"
                    placeholder="Write a comment..."
                    value={commentText[post._id] || ''}
                    onChange={(e) => setCommentText({ ...commentText, [post._id]: e.target.value })}
                    onKeyPress={(e) => e.key === 'Enter' && addComment(post._id)}
                  />
                  <button onClick={() => addComment(post._id)}>Send</button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default Home
