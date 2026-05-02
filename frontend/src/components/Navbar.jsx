import { useNavigate } from 'react-router-dom'

function Navbar() {
  const navigate = useNavigate()
  const user = JSON.parse(localStorage.getItem('user') || '{}')

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    navigate('/login')
  }

  return (
    <nav style={styles.nav}>
      <h2 style={styles.logo}>📝 Todo App</h2>
      <div style={styles.right}>
        {user.profilePicture && (
          <img
            src={user.profilePicture}
            alt="profile"
            style={styles.avatar}
          />
        )}
        <span style={styles.name}>Hi, {user.name}!</span>
        <button onClick={handleLogout} style={styles.logout}>
          Logout
        </button>
      </div>
    </nav>
  )
}

const styles = {
  nav: {
    background: '#4CAF50',
    padding: '15px 30px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    color: 'white'
  },
  logo: { margin: 0 },
  right: { display: 'flex', alignItems: 'center', gap: '12px' },
  avatar: {
    width: '35px',
    height: '35px',
    borderRadius: '50%',
    objectFit: 'cover',
    border: '2px solid white'
  },
  name: { fontSize: '14px' },
  logout: {
    padding: '8px 16px',
    background: 'white',
    color: '#4CAF50',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontWeight: 'bold'
  }
}

export default Navbar