import { Link } from 'react-router-dom'

export default function AuthPage({ mode }) {
  const isLogin = mode === 'login'

  return (
    <main className="auth-page">
      <Link className="brand brand-dark" to="/"><span>TOTC</span></Link>
      <section className="auth-card">
        <div className="auth-art" />
        <form className="auth-form">
          <div className="auth-tabs">
            <Link className={isLogin ? 'active' : ''} to="/login">Login</Link>
            <Link className={!isLogin ? 'active' : ''} to="/register">Register</Link>
          </div>
          <h1>{isLogin ? 'Welcome back' : 'Create account'}</h1>
          {!isLogin && <input placeholder="Name" />}
          <input placeholder="Email" type="email" />
          <input placeholder="Password" type="password" />
          <button className="btn btn-primary" type="button">{isLogin ? 'Login' : 'Register'}</button>
        </form>
      </section>
    </main>
  )
}
