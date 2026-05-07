import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Blog from './pages/Blog.jsx'
import BlogDetail from './pages/BlogDetail.jsx'
import Checkout from './pages/Checkout.jsx'
import CourseDetail from './pages/CourseDetail.jsx'
import Courses from './pages/Courses.jsx'
import Login from './pages/Login.jsx'
import Membership from './pages/Membership.jsx'
import Register from './pages/Register.jsx'
import SimplePage from './pages/SimplePage.jsx'
import { UserProvider } from './context/UserContext.jsx'

export default function App() {
  return (
    <BrowserRouter>
      <UserProvider>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/courses/:id" element={<CourseDetail />} />
          <Route
            path="/careers"
            element={<SimplePage title="Careers" text="Careers page is ready for content." />}
          />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:id" element={<BlogDetail />} />
          <Route
            path="/about"
            element={<SimplePage title="About Us" text="About page is ready for content." />}
          />
          <Route path="/membership" element={<Membership />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route
            path="*"
            element={
              <main className="simple-page">
                <h1>Page not found</h1>
                <Link className="btn btn-primary" to="/">
                  Go home
                </Link>
              </main>
            }
          />
        </Routes>
      </UserProvider>
    </BrowserRouter>
  )
}
