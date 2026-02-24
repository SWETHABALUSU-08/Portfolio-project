import { useState } from 'react';
import { useTheme } from '../ThemeContext';
import './AdminDashboard.css';

function AdminDashboard({ user, onLogout }) {
  const { theme, toggleTheme } = useTheme();
  const [students, setStudents] = useState([
    { 
      id: 1, 
      name: 'John Doe', 
      email: 'john@example.com', 
      projects: 3,
      portfolio: {
        personalInfo: { firstName: 'John', lastName: 'Doe', email: 'john@example.com', phone: '123-456-7890', linkedin: 'https://linkedin.com/in/johndoe', github: 'https://github.com/johndoe' },
        skills: [{ id: 1, category: 'Programming Languages', name: 'JavaScript, Python' }],
        projects: [{ id: 1, title: 'Web Development Project', description: 'Full-stack e-commerce', progress: 75, demo: 'https://demo.example.com', github: 'https://github.com/johndoe/ecommerce' }],
        hackathons: [{ id: 1, name: 'Tech Hackathon 2024', summary: 'Built AI chatbot' }],
        internships: [{ id: 1, company: 'Tech Corp', role: 'Developer Intern', duration: '3 months' }],
        certifications: [{ id: 1, name: 'AWS Certified', issueDate: '2024-01-15' }]
      }
    },
    { 
      id: 2, 
      name: 'Jane Smith', 
      email: 'jane@example.com', 
      projects: 5,
      portfolio: {
        personalInfo: { firstName: 'Jane', lastName: 'Smith', email: 'jane@example.com', phone: '987-654-3210', linkedin: 'https://linkedin.com/in/janesmith', github: 'https://github.com/janesmith' },
        skills: [{ id: 1, category: 'Web Development', name: 'React, Node.js' }],
        projects: [{ id: 1, title: 'Mobile App Design', description: 'UI/UX for fitness app', progress: 60, demo: 'https://figma.com/design', github: 'https://github.com/janesmith/fitness-app' }],
        hackathons: [],
        internships: [],
        certifications: []
      }
    }
  ]);

  const [projects, setProjects] = useState([
    { 
      id: 1, 
      title: 'Web Development Project', 
      student: 'John Doe', 
      description: 'Full-stack e-commerce website',
      status: 'pending',
      progress: 75,
      feedback: [],
      demo: 'https://demo.example.com',
      github: 'https://github.com/johndoe/ecommerce',
      projectFile: null,
      screenshot: null
    },
    { 
      id: 2, 
      title: 'Mobile App Design', 
      student: 'Jane Smith', 
      description: 'UI/UX design for fitness app',
      status: 'pending',
      progress: 60,
      feedback: [],
      demo: 'https://figma.com/design',
      github: 'https://github.com/janesmith/fitness-app',
      projectFile: null,
      screenshot: null
    }
  ]);

  const [activeSection, setActiveSection] = useState('overview');
  const [selectedProject, setSelectedProject] = useState(null);
  const [feedbackText, setFeedbackText] = useState('');
  const [showStudentModal, setShowStudentModal] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);
  const [studentForm, setStudentForm] = useState({ name: '', email: '', projects: 0 });
  const [viewingPortfolio, setViewingPortfolio] = useState(null);
  const [portfolioFeedback, setPortfolioFeedback] = useState('');
  const [feedbackSection, setFeedbackSection] = useState('');
  const [adminProfile, setAdminProfile] = useState({
    fullName: 'Dr. Sarah Johnson',
    institution: 'Tech University',
    email: 'admin@techuniversity.edu'
  });
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [viewingProjectDetails, setViewingProjectDetails] = useState(null);

  const handleApprove = (projectId) => {
    setProjects(projects.map(p => 
      p.id === projectId ? { ...p, status: 'approved' } : p
    ));
  };

  const handleReject = (projectId) => {
    setProjects(projects.map(p => 
      p.id === projectId ? { ...p, status: 'rejected' } : p
    ));
  };

  const handleAddFeedback = (projectId) => {
    if (!feedbackText.trim()) {
      alert('Feedback cannot be empty!');
      return;
    }
    setProjects(projects.map(p => 
      p.id === projectId 
        ? { ...p, feedback: [...p.feedback, { from: user.name || 'Admin', message: feedbackText }] }
        : p
    ));
    setFeedbackText('');
    setSelectedProject(null);
  };

  const handleDeleteProject = (id) => {
    if (window.confirm('Delete this project?')) {
      setProjects(projects.filter(p => p.id !== id));
    }
  };

  const handleAddStudent = (e) => {
    e.preventDefault();
    
    if (!studentForm.name.trim()) {
      alert('Student name is required!');
      return;
    }
    if (!studentForm.email.trim()) {
      alert('Student email is required!');
      return;
    }
    
    if (editingStudent) {
      setStudents(students.map(s => s.id === editingStudent.id ? { ...studentForm, id: editingStudent.id } : s));
      setEditingStudent(null);
    } else {
      setStudents([...students, { ...studentForm, id: Date.now() }]);
    }
    setStudentForm({ name: '', email: '', projects: 0 });
    setShowStudentModal(false);
  };

  const handleEditStudent = (student) => {
    setEditingStudent(student);
    setStudentForm({ name: student.name, email: student.email, projects: student.projects });
    setShowStudentModal(true);
  };

  const handleDeleteStudent = (id) => {
    if (window.confirm('Delete this student?')) {
      setStudents(students.filter(s => s.id !== id));
    }
  };

  const closeStudentModal = () => {
    setShowStudentModal(false);
    setEditingStudent(null);
    setStudentForm({ name: '', email: '', projects: 0 });
  };

  const handleViewPortfolio = (student) => {
    setViewingPortfolio(student);
  };

  const handlePortfolioFeedback = (section) => {
    if (!portfolioFeedback.trim()) {
      alert('Feedback cannot be empty!');
      return;
    }
    alert(`Feedback sent for ${section}: ${portfolioFeedback}`);
    setPortfolioFeedback('');
    setFeedbackSection('');
  };

  const handleDeletePortfolioItem = (section, itemId) => {
    if (!window.confirm(`Delete this ${section} item?`)) return;
    const updatedStudent = { ...viewingPortfolio };
    updatedStudent.portfolio[section] = updatedStudent.portfolio[section].filter(item => item.id !== itemId);
    setStudents(students.map(s => s.id === updatedStudent.id ? updatedStudent : s));
    setViewingPortfolio(updatedStudent);
  };

  const handleSaveProfile = () => {
    setIsEditingProfile(false);
  };

  const handleDownloadFile = (file, filename) => {
    if (file) {
      const link = document.createElement('a');
      link.href = URL.createObjectURL(file);
      link.download = filename;
      link.click();
    }
  };

  const handleDownloadResume = (student) => {
    alert(`Downloading resume for ${student.name}...`);
  };

  return (
    <div className="dashboard">
      <button className="theme-toggle" onClick={toggleTheme}>
        {theme === 'dark' ? '☀️' : '🌙'}
      </button>
      <div className="sidebar">
        <div className="sidebar-header">🏫 Admin Panel</div>
        <nav className="sidebar-nav">
          <button 
            className={activeSection === 'overview' ? 'active' : ''}
            onClick={() => setActiveSection('overview')}
          >
            📊 Overview
          </button>
          <button 
            className={activeSection === 'students' ? 'active' : ''}
            onClick={() => setActiveSection('students')}
          >
            🎓 Students
          </button>
          <button 
            className={activeSection === 'projects' ? 'active' : ''}
            onClick={() => setActiveSection('projects')}
          >
            📁 Project Submissions
          </button>
          <button 
            className={activeSection === 'profile' ? 'active' : ''}
            onClick={() => setActiveSection('profile')}
          >
            👤 Profile
          </button>
        </nav>
        <button className="logout-btn-sidebar" onClick={onLogout}>Logout</button>
      </div>

      <div className="main-content">
        <header className="content-header">
          <h1>
            {activeSection === 'overview' ? '📊 Overview' : 
             activeSection === 'students' ? '🎓 Students Management' : 
             activeSection === 'profile' ? '👤 Profile Settings' :
             '📁 Project Submissions'}
          </h1>
          <div className="user-info">
            <span>Welcome, {adminProfile.fullName}</span>
          </div>
        </header>

        <div className="content-body">
          {activeSection === 'overview' && (
            <>
              <div className="stats-grid">
                <div className="stat-card">
                  <h3>{students.length}</h3>
                  <p>Total Students</p>
                </div>
                <div className="stat-card">
                  <h3>{projects.length}</h3>
                  <p>Total Projects</p>
                </div>
                <div className="stat-card">
                  <h3>{projects.filter(p => p.status === 'pending').length}</h3>
                  <p>Pending Review</p>
                </div>
                <div className="stat-card">
                  <h3>{projects.filter(p => p.status === 'approved').length}</h3>
                  <p>Approved</p>
                </div>
              </div>

              <div className="section">
                <h2>Recent Activity</h2>
                <div className="activity-list">
                  <div className="activity-item">
                    <span className="activity-icon">📝</span>
                    <div>
                      <strong>New project submitted</strong>
                      <p>John Doe submitted "Web Development Project"</p>
                    </div>
                  </div>
                  <div className="activity-item">
                    <span className="activity-icon">✅</span>
                    <div>
                      <strong>Project approved</strong>
                      <p>"Mobile App Design" has been approved</p>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}

          {activeSection === 'students' && (
            <div className="section">
              <h2>Student List</h2>
              <div className="table-container">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Projects</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {students.map(student => (
                      <tr key={student.id}>
                        <td>{student.name}</td>
                        <td>{student.email}</td>
                        <td>{student.projects}</td>
                        <td>
                          <button className="view-btn-small" onClick={() => handleViewPortfolio(student)}>👁️</button>
                          <button className="edit-btn-small" onClick={() => handleEditStudent(student)}>✏️</button>
                          <button className="download-btn-small" onClick={() => handleDownloadResume(student)} title="Download Resume">📥</button>
                          <button className="delete-btn-small" onClick={() => handleDeleteStudent(student.id)}>🗑️</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeSection === 'projects' && (
            <div className="section">
              <h2>All Project Submissions</h2>
              <div className="projects-grid">
                {projects.map(project => (
                  <div key={project.id} className="project-card">
                    <div className="project-header">
                      <h3>{project.title}</h3>
                      <span className={`status-badge status-${project.status}`}>
                        {project.status}
                      </span>
                    </div>
                    <p><strong>Student:</strong> {project.student}</p>
                    <p>{project.description}</p>
                    
                    <div className="progress-bar">
                      <div className="progress-fill" style={{ width: `${project.progress}%` }}></div>
                    </div>
                    <p style={{ fontSize: '0.9rem', marginTop: '0.5rem' }}>Progress: {project.progress}%</p>

                    {project.feedback.length > 0 && (
                      <div style={{ marginTop: '1rem' }}>
                        <strong>Feedback:</strong>
                        {project.feedback.map((fb, idx) => (
                          <div key={idx} className="feedback-item">
                            <strong>{fb.from}:</strong> {fb.message}
                          </div>
                        ))}
                      </div>
                    )}

                    <div className="action-buttons">
                      <button 
                        className="view-btn"
                        onClick={() => setViewingProjectDetails(project)}
                      >
                        👁️ View Details
                      </button>
                      <button 
                        className="feedback-btn"
                        onClick={() => setSelectedProject(project.id)}
                      >
                        💬 Add Feedback
                      </button>
                      {project.status === 'pending' && (
                        <>
                          <button 
                            className="approve-btn"
                            onClick={() => handleApprove(project.id)}
                          >
                            ✓ Approve
                          </button>
                          <button 
                            className="reject-btn"
                            onClick={() => handleReject(project.id)}
                          >
                            ✗ Reject
                          </button>
                        </>
                      )}
                      <button 
                        className="delete-btn"
                        onClick={() => handleDeleteProject(project.id)}
                      >
                        🗑️ Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeSection === 'profile' && (
            <div className="section">
              <div className="profile-header-section">
                <h2>Admin Profile</h2>
                {!isEditingProfile && (
                  <button className="edit-btn" onClick={() => setIsEditingProfile(true)}>✏️ Edit Profile</button>
                )}
              </div>
              
              <div className="profile-form">
                <div className="form-group">
                  <label>Full Name</label>
                  <input 
                    type="text" 
                    value={adminProfile.fullName}
                    onChange={(e) => setAdminProfile({...adminProfile, fullName: e.target.value})}
                    disabled={!isEditingProfile}
                  />
                </div>
                <div className="form-group">
                  <label>Institution</label>
                  <input 
                    type="text" 
                    value={adminProfile.institution}
                    onChange={(e) => setAdminProfile({...adminProfile, institution: e.target.value})}
                    disabled={!isEditingProfile}
                  />
                </div>
                <div className="form-group">
                  <label>Email</label>
                  <input 
                    type="email" 
                    value={adminProfile.email}
                    onChange={(e) => setAdminProfile({...adminProfile, email: e.target.value})}
                    disabled={!isEditingProfile}
                  />
                </div>
                {isEditingProfile && (
                  <button className="save-btn" onClick={handleSaveProfile}>💾 Save Profile</button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {selectedProject && (
        <div className="modal" onClick={() => setSelectedProject(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>Add Feedback</h2>
            <div className="form-group">
              <label>Your Feedback</label>
              <textarea 
                value={feedbackText}
                onChange={(e) => setFeedbackText(e.target.value)}
                placeholder="Enter your feedback here..."
              />
            </div>
            <div className="form-actions">
              <button className="cancel-btn" onClick={() => setSelectedProject(null)}>Cancel</button>
              <button className="add-btn" onClick={() => handleAddFeedback(selectedProject)}>Submit</button>
            </div>
          </div>
        </div>
      )}

      {showStudentModal && (
        <div className="modal" onClick={closeStudentModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>{editingStudent ? 'Edit Student' : 'Add Student'}</h2>
            <form onSubmit={handleAddStudent}>
              <div className="form-group">
                <label>Name</label>
                <input 
                  type="text" 
                  value={studentForm.name}
                  onChange={(e) => setStudentForm({...studentForm, name: e.target.value})}
                  required
                />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input 
                  type="email" 
                  value={studentForm.email}
                  onChange={(e) => setStudentForm({...studentForm, email: e.target.value})}
                  required
                />
              </div>
              <div className="form-group">
                <label>Projects Count</label>
                <input 
                  type="number" 
                  value={studentForm.projects}
                  onChange={(e) => setStudentForm({...studentForm, projects: parseInt(e.target.value)})}
                  min="0"
                />
              </div>
              <div className="form-actions">
                <button type="button" className="cancel-btn" onClick={closeStudentModal}>Cancel</button>
                <button type="submit" className="add-btn">{editingStudent ? 'Update' : 'Add'} Student</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {viewingProjectDetails && (
        <div className="modal" onClick={() => setViewingProjectDetails(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>📁 Project Details</h2>
            <div className="project-details">
              <div className="form-group">
                <label><strong>Title:</strong></label>
                <p>{viewingProjectDetails.title}</p>
              </div>
              <div className="form-group">
                <label><strong>Student:</strong></label>
                <p>{viewingProjectDetails.student}</p>
              </div>
              <div className="form-group">
                <label><strong>Description:</strong></label>
                <p>{viewingProjectDetails.description}</p>
              </div>
              <div className="form-group">
                <label><strong>Status:</strong></label>
                <p className={`status-badge status-${viewingProjectDetails.status}`}>{viewingProjectDetails.status}</p>
              </div>
              <div className="form-group">
                <label><strong>Progress:</strong></label>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${viewingProjectDetails.progress}%` }}></div>
                </div>
                <p>{viewingProjectDetails.progress}%</p>
              </div>
              {viewingProjectDetails.demo && (
                <div className="form-group">
                  <label><strong>Demo Link:</strong></label>
                  <p><a href={viewingProjectDetails.demo} target="_blank" rel="noreferrer">🔗 {viewingProjectDetails.demo}</a></p>
                </div>
              )}
              {viewingProjectDetails.github && (
                <div className="form-group">
                  <label><strong>GitHub Link:</strong></label>
                  <p><a href={viewingProjectDetails.github} target="_blank" rel="noreferrer">💻 {viewingProjectDetails.github}</a></p>
                </div>
              )}
              {viewingProjectDetails.projectFile && (
                <div className="form-group">
                  <label><strong>Project File:</strong></label>
                  <button className="download-btn" onClick={() => handleDownloadFile(viewingProjectDetails.projectFile, viewingProjectDetails.projectFile.name)}>
                    📥 Download {viewingProjectDetails.projectFile.name}
                  </button>
                </div>
              )}
              {viewingProjectDetails.screenshot && (
                <div className="form-group">
                  <label><strong>Screenshot:</strong></label>
                  <button className="download-btn" onClick={() => handleDownloadFile(viewingProjectDetails.screenshot, viewingProjectDetails.screenshot.name)}>
                    📥 Download {viewingProjectDetails.screenshot.name}
                  </button>
                </div>
              )}
            </div>
            <div className="form-actions">
              <button className="cancel-btn" onClick={() => setViewingProjectDetails(null)}>Close</button>
            </div>
          </div>
        </div>
      )}

      {viewingPortfolio && (
        <div className="modal portfolio-modal" onClick={() => setViewingPortfolio(null)}>
          <div className="modal-content portfolio-content" onClick={(e) => e.stopPropagation()}>
            <div className="portfolio-header">
              <h2>📋 {viewingPortfolio.name}'s Portfolio</h2>
              <button className="close-btn" onClick={() => setViewingPortfolio(null)}>✕</button>
            </div>

            <div className="portfolio-sections">
              <div className="portfolio-section">
                <h3>👤 Personal Information</h3>
                <div className="info-display">
                  <p><strong>Name:</strong> {viewingPortfolio.portfolio.personalInfo.firstName} {viewingPortfolio.portfolio.personalInfo.lastName}</p>
                  <p><strong>Email:</strong> {viewingPortfolio.portfolio.personalInfo.email}</p>
                  <p><strong>Phone:</strong> {viewingPortfolio.portfolio.personalInfo.phone}</p>
                  {viewingPortfolio.portfolio.personalInfo.linkedin && (
                    <p><strong>LinkedIn:</strong> <a href={viewingPortfolio.portfolio.personalInfo.linkedin} target="_blank" rel="noreferrer">{viewingPortfolio.portfolio.personalInfo.linkedin}</a></p>
                  )}
                  {viewingPortfolio.portfolio.personalInfo.github && (
                    <p><strong>GitHub:</strong> <a href={viewingPortfolio.portfolio.personalInfo.github} target="_blank" rel="noreferrer">{viewingPortfolio.portfolio.personalInfo.github}</a></p>
                  )}
                </div>
                <button className="download-btn-small" onClick={() => handleDownloadResume(viewingPortfolio)}>📥 Download Resume</button>
              </div>

              <div className="portfolio-section">
                <h3>💻 Skills ({viewingPortfolio.portfolio.skills.length})</h3>
                {viewingPortfolio.portfolio.skills.map(skill => (
                  <div key={skill.id} className="portfolio-item">
                    <div>
                      <strong>{skill.category}:</strong> {skill.name}
                    </div>
                    <button className="delete-btn-small" onClick={() => handleDeletePortfolioItem('skills', skill.id)}>🗑️</button>
                  </div>
                ))}
                <button className="feedback-btn-small" onClick={() => setFeedbackSection('skills')}>💬 Feedback</button>
              </div>

              <div className="portfolio-section">
                <h3>📁 Projects ({viewingPortfolio.portfolio.projects.length})</h3>
                {viewingPortfolio.portfolio.projects.map(project => (
                  <div key={project.id} className="portfolio-item">
                    <div>
                      <strong>{project.title}</strong>
                      <p>{project.description}</p>
                      {project.demo && <p><a href={project.demo} target="_blank" rel="noreferrer">🔗 Demo Link</a></p>}
                      {project.github && <p><a href={project.github} target="_blank" rel="noreferrer">💻 GitHub Link</a></p>}
                      {project.projectFile && (
                        <p>
                          <button className="download-btn-small" onClick={() => handleDownloadFile(project.projectFile, project.projectFile.name)}>📥 Download Project File</button>
                        </p>
                      )}
                      <div className="progress-bar">
                        <div className="progress-fill" style={{ width: `${project.progress}%` }}></div>
                      </div>
                      <small>Progress: {project.progress}%</small>
                    </div>
                    <button className="delete-btn-small" onClick={() => handleDeletePortfolioItem('projects', project.id)}>🗑️</button>
                  </div>
                ))}
                <button className="feedback-btn-small" onClick={() => setFeedbackSection('projects')}>💬 Feedback</button>
              </div>

              <div className="portfolio-section">
                <h3>🏆 Hackathons ({viewingPortfolio.portfolio.hackathons.length})</h3>
                {viewingPortfolio.portfolio.hackathons.map(hackathon => (
                  <div key={hackathon.id} className="portfolio-item">
                    <div>
                      <strong>{hackathon.name}</strong>
                      <p>{hackathon.summary}</p>
                    </div>
                    <button className="delete-btn-small" onClick={() => handleDeletePortfolioItem('hackathons', hackathon.id)}>🗑️</button>
                  </div>
                ))}
                {viewingPortfolio.portfolio.hackathons.length === 0 && <p className="empty-msg">No hackathons added</p>}
                <button className="feedback-btn-small" onClick={() => setFeedbackSection('hackathons')}>💬 Feedback</button>
              </div>

              <div className="portfolio-section">
                <h3>💼 Internships ({viewingPortfolio.portfolio.internships.length})</h3>
                {viewingPortfolio.portfolio.internships.map(internship => (
                  <div key={internship.id} className="portfolio-item">
                    <div>
                      <strong>{internship.role}</strong> at {internship.company}
                      <p>Duration: {internship.duration}</p>
                    </div>
                    <button className="delete-btn-small" onClick={() => handleDeletePortfolioItem('internships', internship.id)}>🗑️</button>
                  </div>
                ))}
                {viewingPortfolio.portfolio.internships.length === 0 && <p className="empty-msg">No internships added</p>}
                <button className="feedback-btn-small" onClick={() => setFeedbackSection('internships')}>💬 Feedback</button>
              </div>

              <div className="portfolio-section">
                <h3>📜 Certifications ({viewingPortfolio.portfolio.certifications.length})</h3>
                {viewingPortfolio.portfolio.certifications.map(cert => (
                  <div key={cert.id} className="portfolio-item">
                    <div>
                      <strong>{cert.name}</strong>
                      <p>Issued: {cert.issueDate}</p>
                    </div>
                    <button className="delete-btn-small" onClick={() => handleDeletePortfolioItem('certifications', cert.id)}>🗑️</button>
                  </div>
                ))}
                {viewingPortfolio.portfolio.certifications.length === 0 && <p className="empty-msg">No certifications added</p>}
                <button className="feedback-btn-small" onClick={() => setFeedbackSection('certifications')}>💬 Feedback</button>
              </div>

              {feedbackSection && (
                <div className="feedback-box">
                  <h4>Feedback for {feedbackSection}</h4>
                  <textarea 
                    value={portfolioFeedback}
                    onChange={(e) => setPortfolioFeedback(e.target.value)}
                    placeholder="Enter your feedback..."
                  />
                  <div className="form-actions">
                    <button className="cancel-btn" onClick={() => { setFeedbackSection(''); setPortfolioFeedback(''); }}>Cancel</button>
                    <button className="add-btn" onClick={() => handlePortfolioFeedback(feedbackSection)}>Send Feedback</button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminDashboard;
