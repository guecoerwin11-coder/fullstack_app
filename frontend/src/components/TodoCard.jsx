function TodoCard({ todo, onDelete, onToggle }) {
  return (
    <div style={{
      ...styles.card,
      opacity: todo.done ? 0.7 : 1,
      borderLeft: todo.done ? '4px solid #4CAF50' : '4px solid #ddd'
    }}>
      <div style={styles.top}>
        <h3 style={{
          ...styles.title,
          textDecoration: todo.done ? 'line-through' : 'none'
        }}>
          {todo.title}
        </h3>
        <div style={styles.actions}>
          <button
            onClick={() => onToggle(todo._id, todo.done)}
            style={{
              ...styles.btn,
              background: todo.done ? '#888' : '#4CAF50'
            }}
          >
            {todo.done ? 'Undo' : '✓ Done'}
          </button>
          <button
            onClick={() => onDelete(todo._id)}
            style={{ ...styles.btn, background: '#f44336' }}
          >
            Delete
          </button>
        </div>
      </div>

      {todo.description && (
        <p style={styles.description}>{todo.description}</p>
      )}

      {todo.attachment && (
        
          <a href={todo.attachment}
          target="_blank"
          rel="noreferrer"
          style={styles.attachment}
        >
          📎 View Attachment
        </a>
      )}

      <p style={styles.date}>
        {new Date(todo.createdAt).toLocaleDateString()}
      </p>
    </div>
  )
}

const styles = {
  card: {
    background: 'white',
    borderRadius: '8px',
    padding: '16px',
    marginBottom: '12px',
    boxShadow: '0 1px 4px rgba(0,0,0,0.1)'
  },
  top: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  title: { margin: 0, color: '#333' },
  actions: { display: 'flex', gap: '8px' },
  btn: {
    padding: '6px 12px',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '12px'
  },
  description: { color: '#666', margin: '8px 0 0' },
  attachment: { display: 'block', marginTop: '8px', color: '#4CAF50' },
  date: { color: '#999', fontSize: '12px', marginTop: '8px' }
}

export default TodoCard