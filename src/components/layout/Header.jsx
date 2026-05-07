import { Link } from 'react-router-dom'

const links = [
  { to: '/', label: 'Home' },
  { to: '/courses', label: 'Courses' },
  { to: '/careers', label: 'Careers' },
  { to: '/blog', label: 'Blog' },
  { to: '/about', label: 'About Us' },
]

export default function Header({ theme = 'light' }) {
  return (
    <header className={`site-header ${theme === 'dark' ? 'site-header-dark' : ''}`}>
      <Link className="brand" to="/">
        <span>TOTC</span>
      </Link>
      <nav className="nav">
        {links.map((link) => (
          <Link key={link.label} to={link.to}>
            {link.label}
          </Link>
        ))}
      </nav>
      {theme === 'dark' ? (
        <Link className="profile-link" to="/login">
          <span className="avatar-mini" />
          <strong>Lina</strong>
          <span>⌄</span>
        </Link>
      ) : (
        <div className="header-actions">
          <Link className="btn btn-light" to="/login">
            Login
          </Link>
          <Link className="btn btn-soft" to="/register">
            Sign Up
          </Link>
        </div>
      )}
    </header>
  )
}
