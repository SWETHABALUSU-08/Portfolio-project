import { useState } from 'react';
import { useTheme } from '../ThemeContext';
import './HomePage.css';

function HomePage({ onLogin }) {
  const { theme, toggleTheme } = useTheme();
  const [showAuth, setShowAuth] = useState(false);
  const [authMode, setAuthMode] = useState('login');
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    firstName: '',
    middleName: '',
    lastName: '',
    confirmPassword: '',
    role: 'student'
  });
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    
    if (authMode === 'login') {
      if (!formData.email.trim()) {
        setError('Email is required!');
        return;
      }
      if (!formData.password.trim()) {
        setError('Password is required!');
        return;
      }
    }
    
    if (authMode === 'register') {
      if (!formData.firstName.trim()) {
        setError('First name is required!');
        return;
      }
      if (!formData.lastName.trim()) {
        setError('Last name is required!');
        return;
      }
      if (!formData.email.trim()) {
        setError('Email is required!');
        return;
      }
      if (!formData.password.trim()) {
        setError('Password is required!');
        return;
      }
      if (formData.password.length < 6) {
        setError('Password must be at least 6 characters!');
        return;
      }
      if (formData.password !== formData.confirmPassword) {
        setError('Passwords do not match!');
        return;
      }
    }
    
    const name = authMode === 'register' 
      ? `${formData.firstName} ${formData.middleName} ${formData.lastName}`.trim()
      : '';
    
    onLogin({ ...formData, name, id: Date.now() });
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
  };

  return (
    <div className="home-page">
      <nav className="navbar">
        <div className="logo">🎓 MyDigitalAura</div>
        <div className="nav-buttons">
          <button className="theme-toggle" onClick={toggleTheme}>
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>
          <button onClick={() => { setShowAuth(true); setAuthMode('login'); }}>Login</button>
          <button onClick={() => { setShowAuth(true); setAuthMode('register'); }}>Register</button>
        </div>
      </nav>

      <div className="hero">
        <h1>Build Your Academic Portfolio</h1>
        <p>Showcase your projects, track progress, and get feedback from educators</p>
      </div>

      <div className="features">
        <div className="feature-card">
          <div className="feature-icon">👨‍🎓</div>
          <h3>Student Dashboard</h3>
          <p>Upload projects, track milestones, and view feedback</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">👩‍🏫</div>
          <h3>Admin Dashboard</h3>
          <p>Review submissions, provide feedback, and approve projects</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">📊</div>
          <h3>Progress Tracking</h3>
          <p>Monitor your academic journey with detailed analytics</p>
        </div>
      </div>

      {showAuth && (
        <div className="auth-modal" onClick={() => setShowAuth(false)}>
          <div className="auth-container" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={() => setShowAuth(false)}>×</button>
            <div style={{ flex: 1 }}>
              <div className="auth-tabs">
                <button 
                  className={`auth-tab ${authMode === 'login' ? 'active' : ''}`}
                  onClick={() => setAuthMode('login')}
                >
                  🔐 Login
                </button>
                <button 
                  className={`auth-tab ${authMode === 'register' ? 'active' : ''}`}
                  onClick={() => setAuthMode('register')}
                >
                  📝 Register
                </button>
              </div>

              <form className="auth-form" onSubmit={handleSubmit}>
                {error && <div style={{ color: '#dc3545', marginBottom: '1rem', padding: '0.5rem', background: '#f8d7da', borderRadius: '5px' }}>{error}</div>}
                
                {authMode === 'register' && (
                  <>
                    <div className="form-group">
                      <label>First Name</label>
                      <input 
                        type="text" 
                        name="firstName"
                        placeholder="Enter your first name"
                        value={formData.firstName}
                        onChange={handleChange}
                        required 
                      />
                    </div>
                    <div className="form-group">
                      <label>Middle Name</label>
                      <input 
                        type="text" 
                        name="middleName"
                        placeholder="Enter your middle name"
                        value={formData.middleName}
                        onChange={handleChange}
                      />
                    </div>
                    <div className="form-group">
                      <label>Last Name</label>
                      <input 
                        type="text" 
                        name="lastName"
                        placeholder="Enter your last name"
                        value={formData.lastName}
                        onChange={handleChange}
                        required 
                      />
                    </div>
                  </>
                )}

                <div className="form-group">
                  <label>Email Address</label>
                  <input 
                    type="email" 
                    name="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                    required 
                  />
                </div>

                <div className="form-group">
                  <label>Password</label>
                  <input 
                    type="password" 
                    name="password"
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={handleChange}
                    required 
                  />
                </div>

                {authMode === 'register' && (
                  <div className="form-group">
                    <label>Confirm Password</label>
                    <input 
                      type="password" 
                      name="confirmPassword"
                      placeholder="Re-enter your password"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      required 
                    />
                  </div>
                )}

                <div className="form-group">
                  <label>Role</label>
                  <select name="role" value={formData.role} onChange={handleChange}>
                    <option value="student">👨‍🎓 Student</option>
                    <option value="admin">👩‍🏫 Admin (Teacher/Institution)</option>
                  </select>
                </div>

                <button type="submit" className="submit-btn">
                  {authMode === 'login' ? 'Login' : 'Create Account'}
                </button>
                
                <div style={{ textAlign: 'center', marginTop: '1rem', color: '#6c757d' }}>
                  {authMode === 'login' ? (
                    <p>Don't have an account? <span onClick={() => setAuthMode('register')} style={{ color: '#667eea', cursor: 'pointer', fontWeight: '600' }}>Register</span></p>
                  ) : (
                    <p>Already have an account? <span onClick={() => setAuthMode('login')} style={{ color: '#667eea', cursor: 'pointer', fontWeight: '600' }}>Login</span></p>
                  )}
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      <footer className="footer">
        <p>© Copyright {new Date().getFullYear()} Swetha, Poojitha, Mohitha</p>
      </footer>
    </div>
  );
}

export default HomePage;
