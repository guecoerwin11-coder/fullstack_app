import { useState, useEffect } from 'react'
import api from '../api/axios'
import Navbar from '../components/Navbar'
import TodoCard from '../components/TodoCard'

function Todos() {
  const [todos, setTodos] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [attachment, setAttachment] = useState(null)
  const [creating, setCreating] = useState(false)

  // fetch todos on load
  useEffect(() => {
    fetchTodos()
  }, [])

  const fetchTodos = async () => {
    try {
      const res = await api.get('/todos')
      setTodos(res.data.data.todos || res.data.data)
    } catch (err) {
      setError('Failed to load todos!')
    } finally {
      setLoading(false)
    }
  }

  const handleCreate = async (e) => {
    e.preventDefault()
    setCreating(true)

    try {
      const data = new FormData()
      data.append('title', title)
      data.append('description', description)
      if (attachment) data.append('attachment', attachment)

      await api.post('/todos', data, {
        headers: { 'Content-Type': 'multipart/form-data' }
      })

      setTitle('')
      setDescription('')
      setAttachment(null)
      fetchTodos() // refresh list
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create todo!')
    } finally {
      setCreating(false)
    }
  }

  const handleDelete = async (id) => {
    try {
      await api.delete(`/todos/${id}`)
      setTodos(todos.filter(t => t._id !== id))
    } catch (err) {
      setError('Failed to delete todo!')
    }
  }

  const handleToggle = async (id, currentDone) => {
    try {
      const res = await api.put(`/todos/${id}`, { done: !currentDone })
      setTodos(todos.map(t => t._id === id ? res.data.data : t))
    } catch (err) {
      setError('Failed to update todo!')
    }
  }

  return (
    <div style={styles.page}>
      <Navbar />

      <div style={styles.container}>
        {/* Create Todo Form */}
        <div style={styles.form}>
          <h2>Add New Todo ✏️</h2>

          {error && <p style={styles.error}>{error}</p>}

          <form onSubmit={handleCreate}>
            <input
              type="text"
              placeholder="Todo title..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              style={styles.input}
              required
            />
            <textarea
              placeholder="Description (optional)..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              style={{ ...styles.input, height: '80px', resize: 'vertical' }}
            />
            <input
              type="file"
              onChange={(e) => setAttachment(e.target.files[0])}
              style={styles.input}
            />
            <button
              type="submit"
              style={styles.button}
              disabled={creating}
            >
              {creating ? 'Adding...' : '+ Add Todo'}
            </button>
          </form>
        </div>

        {/* Todo List */}
        <div style={styles.list}>
          <h2>
            My Todos 📋
            <span style={styles.count}>{todos.length}</span>
          </h2>

          {loading ? (
            <p>Loading todos... ⏳</p>
          ) : todos.length === 0 ? (
            <p style={styles.empty}>No todos yet! Add one above 👆</p>
          ) : (
            todos.map(todo => (
              <TodoCard
                key={todo._id}
                todo={todo}
                onDelete={handleDelete}
                onToggle={handleToggle}
              />
            ))
          )}
        </div>
      </div>
    </div>
  )
}

const styles = {
  page: { minHeight: '100vh', background: '#f0f2f5' },
  container: {
    maxWidth: '800px',
    margin: '0 auto',
    padding: '30px 20px',
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '30px'
  },
  form: {
    background: 'white',
    padding: '24px',
    borderRadius: '12px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
    height: 'fit-content'
  },
  list: { },
  input: {
    width: '100%',
    padding: '10px',
    border: '1px solid #ddd',
    borderRadius: '6px',
    fontSize: '14px',
    marginBottom: '12px',
    boxSizing: 'border-box'
  },
  button: {
    width: '100%',
    padding: '12px',
    background: '#4CAF50',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    fontSize: '16px',
    cursor: 'pointer'
  },
  error: {
    background: '#fee',
    color: '#c00',
    padding: '10px',
    borderRadius: '6px',
    marginBottom: '12px'
  },
  empty: { color: '#999', textAlign: 'center', marginTop: '40px' },
  count: {
    background: '#4CAF50',
    color: 'white',
    borderRadius: '20px',
    padding: '2px 10px',
    fontSize: '14px',
    marginLeft: '8px'
  }
}

export default Todos