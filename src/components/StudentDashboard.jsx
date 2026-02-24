import { useState } from 'react';
import html2pdf from 'html2pdf.js';
import { useTheme } from '../ThemeContext';
import './StudentDashboard.css';

function StudentDashboard({ user, onLogout }) {
  const { theme, toggleTheme } = useTheme();
  const [activeSection, setActiveSection] = useState('overview');
  const [portfolio, setPortfolio] = useState({
    firstName: '', middleName: '', lastName: '', gender: '', dob: '', identification: '', languages: '', photo: null,
    contact: '', email: '', linkedin: '', github: '', summary: '',
    educationLevel: '', // 'graduation' or 'postgraduation'
    postGrad: { type: '', branch: '', institution: '', cgpa: '', doc: null },
    graduation: { type: '', branch: '', institution: '', cgpa: '', doc: null },
    preUniversity: { type: '', institution: '', marks: '', doc: null },
    secondary: { board: '', institution: '', marks: '', doc: null },
    technicalSkills: [], softSkills: [], resume: null
  });
  const [projects, setProjects] = useState([]);
  const [hackathons, setHackathons] = useState([]);
  const [internships, setInternships] = useState([]);
  const [certifications, setCertifications] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState('');
  const [editingItem, setEditingItem] = useState(null);
  const [formData, setFormData] = useState({});
  const [isEditingBasicInfo, setIsEditingBasicInfo] = useState(false);

  const openModal = (type, item = null) => {
    setModalType(type);
    setEditingItem(item);
    setFormData(item || {});
    setShowModal(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (modalType === 'project') {
      if (!formData.title?.trim()) {
        alert('Project title is required!');
        return;
      }
      if (!formData.description?.trim()) {
        alert('Project description is required!');
        return;
      }
      if (!formData.technologies?.trim()) {
        alert('Technologies used is required!');
        return;
      }
    }
    
    const data = { ...formData, id: editingItem?.id || Date.now() };
    
    if (modalType === 'project') {
      setProjects(editingItem ? projects.map(p => p.id === editingItem.id ? data : p) : [...projects, data]);
    } else if (modalType === 'hackathon') {
      if (!formData.name?.trim()) {
        alert('Hackathon name is required!');
        return;
      }
      setHackathons(editingItem ? hackathons.map(h => h.id === editingItem.id ? data : h) : [...hackathons, data]);
    } else if (modalType === 'internship') {
      if (!formData.company?.trim()) {
        alert('Company name is required!');
        return;
      }
      if (!formData.role?.trim()) {
        alert('Role is required!');
        return;
      }
      setInternships(editingItem ? internships.map(i => i.id === editingItem.id ? data : i) : [...internships, data]);
    } else if (modalType === 'certification') {
      if (!formData.name?.trim()) {
        alert('Certification name is required!');
        return;
      }
      if (!formData.issueDate) {
        alert('Issue date is required!');
        return;
      }
      setCertifications(editingItem ? certifications.map(c => c.id === editingItem.id ? data : c) : [...certifications, data]);
    } else if (modalType === 'milestone') {
      setProjects(projects.map(p => p.id === editingItem.id ? {...p, milestones: formData.milestones, progress: formData.progress} : p));
    } else if (modalType === 'skill') {
      if (!formData.category) {
        alert('Skill category is required!');
        return;
      }
      if (!formData.skills?.trim()) {
        alert('Skills are required!');
        return;
      }
      setPortfolio({...portfolio, technicalSkills: editingItem 
        ? portfolio.technicalSkills.map((s, i) => i === editingItem.index ? data : s)
        : [...portfolio.technicalSkills, data]
      });
    }
    
    setShowModal(false);
    setFormData({});
  };

  const handleDownloadPDF = () => {
    const element = document.querySelector('.resume-content');
    const opt = {
      margin: 0.5,
      filename: `${portfolio.firstName}_${portfolio.lastName}_Resume.pdf`,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2, useCORS: true },
      jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
    };
    html2pdf().set(opt).from(element).save();
  };

  const handleDelete = (type, id) => {
    if (!window.confirm('Delete this item?')) return;
    if (type === 'project') setProjects(projects.filter(p => p.id !== id));
    if (type === 'hackathon') setHackathons(hackathons.filter(h => h.id !== id));
    if (type === 'internship') setInternships(internships.filter(i => i.id !== id));
    if (type === 'certification') setCertifications(certifications.filter(c => c.id !== id));
  };

  const renderContent = () => {
    switch(activeSection) {
      case 'overview':
        return (
          <div className="section">
            <h2>📊 Dashboard Overview</h2>
            <div className="stats-grid">
              <div className="stat-card"><h3>{projects.length}</h3><p>Projects</p></div>
              <div className="stat-card"><h3>{hackathons.length}</h3><p>Hackathons</p></div>
              <div className="stat-card"><h3>{certifications.length}</h3><p>Certifications</p></div>
              <div className="stat-card"><h3>{portfolio.technicalSkills.length}</h3><p>Skills</p></div>
            </div>
          </div>
        );
      
      case 'portfolio':
        const postGradOptions = {
          'MBA': ['MBA Finance', 'MBA Marketing', 'MBA HR', 'MBA Operations'],
          'MTech': ['CSE', 'Mechanical', 'ECE', 'EEE', 'Civil']
        };
        const gradOptions = {
          'BTech': ['CSE', 'AIDS', 'ECE', 'ETE', 'EEE', 'Mechanical', 'Civil', 'Aerospace'],
          'BSc': ['Computer Science', 'Physics', 'Chemistry', 'Mathematics'],
          'BBA': ['General', 'Finance', 'Marketing'],
          'BCA': ['General']
        };
        
        return (
          <div className="section">
            <div className="section-header">
              <h2>📝 Basic Information</h2>
              {!isEditingBasicInfo ? (
                <button className="add-btn" onClick={() => setIsEditingBasicInfo(true)}>✏️ Edit</button>
              ) : (
                <button className="add-btn" onClick={() => { setIsEditingBasicInfo(false); alert('Portfolio saved!'); }}>💾 Save</button>
              )}
            </div>
            
            <div className="info-card">
              <h3>👤 Personal Details</h3>
              <div className="form-group">
                <label>Upload Photo</label>
                <input 
                  type="file" 
                  accept=".jpg,.jpeg,.png" 
                  onChange={(e) => {
                    const file = e.target.files[0];
                    if (file) {
                      const reader = new FileReader();
                      reader.onloadend = () => setPortfolio({...portfolio, photo: reader.result});
                      reader.readAsDataURL(file);
                    }
                  }}
                  style={{display: portfolio.photo ? 'none' : 'block'}}
                  disabled={!isEditingBasicInfo}
                />
                {portfolio.photo && (
                  <div style={{position: 'relative', display: 'inline-block'}}>
                    <img src={portfolio.photo} alt="Profile" style={{width: '150px', height: '150px', objectFit: 'cover', borderRadius: '50%', marginTop: '1rem'}} />
                    <button 
                      type="button"
                      onClick={() => setPortfolio({...portfolio, photo: null})}
                      style={{position: 'absolute', top: '1rem', right: '0', background: '#dc3545', color: 'white', border: 'none', borderRadius: '50%', width: '30px', height: '30px', cursor: 'pointer', fontSize: '1.2rem'}}
                    >×</button>
                  </div>
                )}
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>First Name *</label>
                  <input value={portfolio.firstName} onChange={(e) => setPortfolio({...portfolio, firstName: e.target.value})} required disabled={!isEditingBasicInfo} />
                </div>
                <div className="form-group">
                  <label>Middle Name</label>
                  <input value={portfolio.middleName} onChange={(e) => setPortfolio({...portfolio, middleName: e.target.value})} placeholder="Optional" disabled={!isEditingBasicInfo} />
                </div>
                <div className="form-group">
                  <label>Last Name *</label>
                  <input value={portfolio.lastName} onChange={(e) => setPortfolio({...portfolio, lastName: e.target.value})} required disabled={!isEditingBasicInfo} />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Gender</label>
                  <select value={portfolio.gender} onChange={(e) => setPortfolio({...portfolio, gender: e.target.value})}>
                    <option value="">-- Select --</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Date of Birth</label>
                  <input type="date" value={portfolio.dob} onChange={(e) => setPortfolio({...portfolio, dob: e.target.value})} />
                </div>
              </div>
              <div className="form-group">
                <label>Identification (Aadhar/Passport/Other)</label>
                <input value={portfolio.identification} onChange={(e) => setPortfolio({...portfolio, identification: e.target.value})} placeholder="Enter ID number" />
              </div>
              <div className="form-group">
                <label>Languages Known</label>
                <input value={portfolio.languages} onChange={(e) => setPortfolio({...portfolio, languages: e.target.value})} placeholder="e.g., English, Hindi, Telugu" />
              </div>
            </div>

            <div className="info-card">
              <h3>🎓 Education Level</h3>
              <div className="form-group">
                <label>Select Education Level</label>
                <select value={portfolio.educationLevel} onChange={(e) => setPortfolio({...portfolio, educationLevel: e.target.value})}>
                  <option value="">-- Select --</option>
                  <option value="graduation">Graduation Only</option>
                  <option value="postgraduation">Post Graduation</option>
                </select>
              </div>
            </div>

            {portfolio.educationLevel === 'postgraduation' && (
              <>
                <h3 style={{marginTop: '2rem'}}>Post Graduation Details</h3>
                <div className="form-group">
                  <label>Post Graduation Type</label>
                  <select value={portfolio.postGrad.type} onChange={(e) => setPortfolio({...portfolio, postGrad: {...portfolio.postGrad, type: e.target.value, specialization: ''}})}>
                    <option value="">-- Select --</option>
                    <option value="MBA">MBA</option>
                    <option value="MTech">MTech</option>
                  </select>
                </div>
                {portfolio.postGrad.type && (
                  <div className="form-group">
                    <label>Specialization</label>
                    <select value={portfolio.postGrad.specialization} onChange={(e) => setPortfolio({...portfolio, postGrad: {...portfolio.postGrad, specialization: e.target.value}})}>
                      <option value="">-- Select --</option>
                      {postGradOptions[portfolio.postGrad.type]?.map(spec => <option key={spec} value={spec}>{spec}</option>)}
                    </select>
                  </div>
                )}
                <div className="form-group">
                  <label>Institution Name</label>
                  <input value={portfolio.postGrad.institution} onChange={(e) => setPortfolio({...portfolio, postGrad: {...portfolio.postGrad, institution: e.target.value}})} />
                </div>
                <div className="form-group">
                  <label>CGPA</label>
                  <input type="number" step="0.01" value={portfolio.postGrad.cgpa} onChange={(e) => setPortfolio({...portfolio, postGrad: {...portfolio.postGrad, cgpa: e.target.value}})} />
                </div>
                <div className="form-group">
                  <label>Upload Certificate (.pdf, .jpg, .jpeg)</label>
                  <input type="file" accept=".pdf,.jpg,.jpeg" onChange={(e) => setPortfolio({...portfolio, postGrad: {...portfolio.postGrad, doc: e.target.files[0]}})} />
                  {portfolio.postGrad.doc && <small>✓ {portfolio.postGrad.doc.name}</small>}
                </div>
              </>
            )}

            {(portfolio.educationLevel === 'graduation' || portfolio.educationLevel === 'postgraduation') && (
              <>
                <h3 style={{marginTop: '2rem'}}>Graduation Details</h3>
                <div className="form-group">
                  <label>Graduation Type</label>
                  <select value={portfolio.graduation.type} onChange={(e) => setPortfolio({...portfolio, graduation: {...portfolio.graduation, type: e.target.value, specialization: ''}})}>
                    <option value="">-- Select --</option>
                    <option value="BTech">BTech</option>
                    <option value="BSc">BSc</option>
                    <option value="BBA">BBA</option>
                    <option value="BCA">BCA</option>
                  </select>
                </div>
                {portfolio.graduation.type && (
                  <div className="form-group">
                    <label>Specialization</label>
                    <select value={portfolio.graduation.specialization} onChange={(e) => setPortfolio({...portfolio, graduation: {...portfolio.graduation, specialization: e.target.value}})}>
                      <option value="">-- Select --</option>
                      {gradOptions[portfolio.graduation.type]?.map(spec => <option key={spec} value={spec}>{spec}</option>)}
                    </select>
                  </div>
                )}
                <div className="form-group">
                  <label>Institution Name</label>
                  <input value={portfolio.graduation.institution} onChange={(e) => setPortfolio({...portfolio, graduation: {...portfolio.graduation, institution: e.target.value}})} />
                </div>
                <div className="form-group">
                  <label>CGPA</label>
                  <input type="number" step="0.01" value={portfolio.graduation.cgpa} onChange={(e) => setPortfolio({...portfolio, graduation: {...portfolio.graduation, cgpa: e.target.value}})} />
                </div>
                <div className="form-group">
                  <label>Upload Certificate (.pdf, .jpg, .jpeg)</label>
                  <input type="file" accept=".pdf,.jpg,.jpeg" onChange={(e) => setPortfolio({...portfolio, graduation: {...portfolio.graduation, doc: e.target.files[0]}})} />
                  {portfolio.graduation.doc && <small>✓ {portfolio.graduation.doc.name}</small>}
                </div>
              </>
            )}

            <h3 style={{marginTop: '2rem'}}>Pre-University Education</h3>
            <div className="form-group">
              <label>Stream</label>
              <select value={portfolio.preUniversity.type} onChange={(e) => setPortfolio({...portfolio, preUniversity: {...portfolio.preUniversity, type: e.target.value}})}>
                <option value="">-- Select --</option>
                <option value="MPC">MPC</option>
                <option value="BiPC">BiPC</option>
                <option value="MBiPC">MBiPC</option>
                <option value="ITI">ITI</option>
              </select>
            </div>
            <div className="form-group">
              <label>Institution Name</label>
              <input value={portfolio.preUniversity.institution} onChange={(e) => setPortfolio({...portfolio, preUniversity: {...portfolio.preUniversity, institution: e.target.value}})} />
            </div>
            <div className="form-group">
              <label>Marks/Percentage/GPA</label>
              <input value={portfolio.preUniversity.marks} onChange={(e) => setPortfolio({...portfolio, preUniversity: {...portfolio.preUniversity, marks: e.target.value}})} />
            </div>
            <div className="form-group">
              <label>Upload Certificate</label>
              <input type="file" accept=".pdf,.jpg,.jpeg" onChange={(e) => setPortfolio({...portfolio, preUniversity: {...portfolio.preUniversity, doc: e.target.files[0]}})} />
              {portfolio.preUniversity.doc && <small>✓ {portfolio.preUniversity.doc.name}</small>}
            </div>

            <h3 style={{marginTop: '2rem'}}>Secondary Education (10th)</h3>
            <div className="form-group">
              <label>Board</label>
              <select value={portfolio.secondary.board} onChange={(e) => setPortfolio({...portfolio, secondary: {...portfolio.secondary, board: e.target.value}})}>
                <option value="">-- Select --</option>
                <option value="ICSE">ICSE</option>
                <option value="CBSE">CBSE</option>
                <option value="SSC">SSC</option>
              </select>
            </div>
            <div className="form-group">
              <label>Institution Name</label>
              <input value={portfolio.secondary.institution} onChange={(e) => setPortfolio({...portfolio, secondary: {...portfolio.secondary, institution: e.target.value}})} />
            </div>
            <div className="form-group">
              <label>Marks/Percentage/GPA</label>
              <input value={portfolio.secondary.marks} onChange={(e) => setPortfolio({...portfolio, secondary: {...portfolio.secondary, marks: e.target.value}})} />
            </div>
            <div className="form-group">
              <label>Upload Certificate</label>
              <input type="file" accept=".pdf,.jpg,.jpeg" onChange={(e) => setPortfolio({...portfolio, secondary: {...portfolio.secondary, doc: e.target.files[0]}})} />
              {portfolio.secondary.doc && <small>✓ {portfolio.secondary.doc.name}</small>}
            </div>

            <h3 style={{marginTop: '2rem'}}>Contact Information</h3>
            <div className="form-group">
              <label>Contact Number</label>
              <input value={portfolio.contact} onChange={(e) => setPortfolio({...portfolio, contact: e.target.value})} />
            </div>
            <div className="form-group">
              <label>Email</label>
              <input type="email" value={portfolio.email} onChange={(e) => setPortfolio({...portfolio, email: e.target.value})} />
            </div>
            <div className="form-group">
              <label>LinkedIn Profile Link</label>
              <input value={portfolio.linkedin} onChange={(e) => setPortfolio({...portfolio, linkedin: e.target.value})} />
            </div>
            <div className="form-group">
              <label>GitHub Profile Link</label>
              <input value={portfolio.github} onChange={(e) => setPortfolio({...portfolio, github: e.target.value})} />
            </div>
            <div className="form-group">
              <label>Professional Summary (2-3 lines)</label>
              <textarea value={portfolio.summary} onChange={(e) => setPortfolio({...portfolio, summary: e.target.value})} rows="3" />
            </div>
            <button className="add-btn" onClick={() => { setIsEditingBasicInfo(false); alert('Portfolio saved!'); }} style={{marginTop: '1rem'}}>💾 Save Portfolio</button>
          </div>
        );
      
      case 'skills':
        return (
          <div className="section">
            <div className="section-header">
              <h2>💻 Skills</h2>
              <button className="add-btn" onClick={() => openModal('skill')}>+ Add Skill</button>
            </div>
            <div className="skills-list">
              {portfolio.technicalSkills.map((skill, idx) => (
                <div key={idx} className="skill-card">
                  <h4>{skill.category}</h4>
                  <p>{skill.skills}</p>
                  {skill.certLink && <a href={skill.certLink} target="_blank" rel="noreferrer">📄 Certificate</a>}
                  <div style={{display: 'flex', gap: '0.5rem', marginTop: '0.5rem'}}>
                    <button className="edit-btn-small" onClick={() => {
                      setEditingItem({...skill, index: idx});
                      setFormData(skill);
                      setShowModal(true);
                      setModalType('skill');
                    }}>✏️ Edit</button>
                    <button className="delete-btn-small" onClick={() => {
                      setPortfolio({...portfolio, technicalSkills: portfolio.technicalSkills.filter((_, i) => i !== idx)});
                    }}>🗑️ Delete</button>
                  </div>
                </div>
              ))}
            </div>
            {portfolio.technicalSkills.length === 0 && (
              <p style={{textAlign: 'center', color: '#6c757d', padding: '2rem'}}>No skills added yet. Click "+ Add Skill" to get started!</p>
            )}
          </div>
        );
      
      case 'projects':
        return (
          <div className="section">
            <div className="section-header">
              <h2>🔥 Projects</h2>
              <button className="add-btn" onClick={() => openModal('project')}>+ Add Project</button>
            </div>
            <div className="projects-grid">
              {projects.map(project => (
                <div key={project.id} className="project-card">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <p><strong>Technologies:</strong> {project.technologies}</p>
                  <p><strong>Role:</strong> {project.role}</p>
                  {project.demo && <p><a href={project.demo} target="_blank" rel="noreferrer">🔗 Demo</a></p>}
                  {project.github && <p><a href={project.github} target="_blank" rel="noreferrer">💻 GitHub</a></p>}
                  {project.screenshot && <p>📸 Screenshot: {project.screenshot.name}</p>}
                  {project.projectFile && <p>📁 Project File: {project.projectFile.name}</p>}
                  {project.feedback && project.feedback.length > 0 && (
                    <div style={{marginTop: '1rem', padding: '1rem', background: 'var(--glass-bg)', borderRadius: '10px', border: '1px solid var(--accent-purple)'}}>
                      <strong style={{color: 'var(--accent-purple)'}}>💬 Faculty Feedback:</strong>
                      {project.feedback.map((fb, idx) => (
                        <div key={idx} style={{marginTop: '0.5rem', padding: '0.5rem', background: 'var(--bg-card)', borderRadius: '5px'}}>
                          <p style={{margin: 0, fontSize: '0.9rem'}}><strong>{fb.from}:</strong> {fb.message}</p>
                        </div>
                      ))}
                    </div>
                  )}
                  {project.milestones && (
                    <div style={{marginTop: '1rem'}}>
                      <strong>Milestones:</strong>
                      <pre style={{whiteSpace: 'pre-wrap', fontSize: '0.9rem', marginTop: '0.5rem', background: '#f8f9fa', padding: '0.5rem', borderRadius: '5px'}}>{project.milestones}</pre>
                    </div>
                  )}
                  {project.progress !== undefined && (
                    <div style={{marginTop: '1rem'}}>
                      <strong>Progress: {project.progress}%</strong>
                      <div className="progress-bar" style={{marginTop: '0.5rem'}}>
                        <div className="progress-fill" style={{width: `${project.progress}%`}}></div>
                      </div>
                    </div>
                  )}
                  <div className="action-buttons">
                    <button className="add-btn" onClick={() => {
                      setEditingItem(project);
                      setFormData({milestones: project.milestones || '', progress: project.progress || 0});
                      setModalType('milestone');
                      setShowModal(true);
                    }}>📈 Track Progress</button>
                    <button className="edit-btn" onClick={() => openModal('project', project)}>✏️ Edit</button>
                    <button className="delete-btn" onClick={() => handleDelete('project', project.id)}>🗑️ Delete</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      
      case 'hackathons':
        return (
          <div className="section">
            <div className="section-header">
              <h2>🏆 Hackathons/Skillathons</h2>
              <button className="add-btn" onClick={() => openModal('hackathon')}>+ Add Hackathon</button>
            </div>
            <div className="projects-grid">
              {hackathons.map(hack => (
                <div key={hack.id} className="project-card">
                  <h3>{hack.name}</h3>
                  <p>{hack.summary}</p>
                  {hack.website && <p><a href={hack.website} target="_blank" rel="noreferrer">🔗 Website</a></p>}
                  {hack.certificate && <p>🏅 Certificate attached</p>}
                  <div className="action-buttons">
                    <button className="edit-btn" onClick={() => openModal('hackathon', hack)}>✏️ Edit</button>
                    <button className="delete-btn" onClick={() => handleDelete('hackathon', hack.id)}>🗑️ Delete</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      
      case 'internships':
        return (
          <div className="section">
            <div className="section-header">
              <h2>💼 Internships/Experience</h2>
              <button className="add-btn" onClick={() => openModal('internship')}>+ Add Internship</button>
            </div>
            <div className="projects-grid">
              {internships.map(intern => (
                <div key={intern.id} className="project-card">
                  <h3>{intern.company}</h3>
                  <p><strong>Role:</strong> {intern.role}</p>
                  <p><strong>Duration:</strong> {intern.duration}</p>
                  <p>{intern.work}</p>
                  <div className="action-buttons">
                    <button className="edit-btn" onClick={() => openModal('internship', intern)}>✏️ Edit</button>
                    <button className="delete-btn" onClick={() => handleDelete('internship', intern.id)}>🗑️ Delete</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      
      case 'certifications':
        return (
          <div className="section">
            <div className="section-header">
              <h2>🎓 Certifications</h2>
              <button className="add-btn" onClick={() => openModal('certification')}>+ Add Certification</button>
            </div>
            <div className="projects-grid">
              {certifications.map(cert => (
                <div key={cert.id} className="project-card">
                  <h3>{cert.name}</h3>
                  <p><strong>Issue Date:</strong> {cert.issueDate}</p>
                  <p><strong>Expiry Date:</strong> {cert.expiryDate || 'No Expiration'}</p>
                  <p><strong>License ID:</strong> {cert.licenseId}</p>
                  {cert.link && <p><a href={cert.link} target="_blank" rel="noreferrer">🔗 Verify Credential</a></p>}
                  <div className="action-buttons">
                    <button className="edit-btn" onClick={() => openModal('certification', cert)}>✏️ Edit</button>
                    <button className="delete-btn" onClick={() => handleDelete('certification', cert.id)}>🗑️ Delete</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      
      case 'resume':
        return (
          <div className="section">
            <h2>📄 Resume Generator</h2>
            <p style={{color: '#6c757d', marginBottom: '2rem'}}>Generate and download your resume based on all the information you've entered</p>
            
            <div className="resume-preview">
              <h3>Resume Preview</h3>
              <div className="resume-content">
                <div className="resume-section" style={{display: 'flex', alignItems: 'flex-start', gap: '2rem'}}>
                  {portfolio.photo && (
                    <div>
                      <img src={portfolio.photo} alt="Profile" style={{width: '120px', height: '120px', objectFit: 'cover', borderRadius: '50%', border: '3px solid #667eea'}} />
                    </div>
                  )}
                  <div style={{flex: 1}}>
                    <h4>{`${portfolio.firstName} ${portfolio.middleName} ${portfolio.lastName}`.trim() || 'Your Name'}</h4>
                    <p style={{display: 'flex', flexWrap: 'wrap', gap: '0.5rem 1.5rem', marginTop: '0.5rem'}}>
                      {portfolio.email && <span>{portfolio.email}</span>}
                      {portfolio.contact && <span>| {portfolio.contact}</span>}
                      {portfolio.gender && <span>| {portfolio.gender}</span>}
                      {portfolio.dob && <span>| DOB: {portfolio.dob}</span>}
                    </p>
                    {portfolio.languages && <p>Languages: {portfolio.languages}</p>}
                    <p style={{display: 'flex', flexWrap: 'wrap', gap: '0.5rem 1.5rem'}}>
                      {portfolio.linkedin && <span>LinkedIn: <a href={portfolio.linkedin} target="_blank" rel="noreferrer">{portfolio.linkedin}</a></span>}
                      {portfolio.github && <span>| GitHub: <a href={portfolio.github} target="_blank" rel="noreferrer">{portfolio.github}</a></span>}
                    </p>
                  </div>
                </div>

                {portfolio.summary && (
                  <div className="resume-section">
                    <h4>Professional Summary</h4>
                    <p>{portfolio.summary}</p>
                  </div>
                )}

                <div className="resume-section">
                  <h4>Education</h4>
                  {portfolio.postGrad.type && <p><strong>Post Graduation:</strong> {portfolio.postGrad.type} - {portfolio.postGrad.specialization}, {portfolio.postGrad.institution} (CGPA: {portfolio.postGrad.cgpa})</p>}
                  {portfolio.graduation.type && <p><strong>Graduation:</strong> {portfolio.graduation.type} - {portfolio.graduation.specialization}, {portfolio.graduation.institution} (CGPA: {portfolio.graduation.cgpa})</p>}
                  {portfolio.preUniversity.type && <p><strong>Pre-University ({portfolio.preUniversity.type}):</strong> {portfolio.preUniversity.institution} - {portfolio.preUniversity.marks}</p>}
                  {portfolio.secondary.board && <p><strong>Secondary ({portfolio.secondary.board}):</strong> {portfolio.secondary.institution} - {portfolio.secondary.marks}</p>}
                </div>

                {portfolio.technicalSkills.length > 0 && (
                  <div className="resume-section">
                    <h4>Technical Skills</h4>
                    {portfolio.technicalSkills.map((skill, idx) => (
                      <p key={idx}><strong>{skill.category}:</strong> {skill.skills}</p>
                    ))}
                  </div>
                )}

                {projects.length > 0 && (
                  <div className="resume-section">
                    <h4>Projects</h4>
                    {projects.map((project, idx) => (
                      <div key={idx} style={{marginBottom: '1rem'}}>
                        <p><strong>{project.title}</strong></p>
                        <p>{project.description}</p>
                        <p><em>Technologies: {project.technologies}</em></p>
                        {project.github && <p>GitHub: {project.github}</p>}
                      </div>
                    ))}
                  </div>
                )}

                {hackathons.length > 0 && (
                  <div className="resume-section">
                    <h4>Hackathons & Competitions</h4>
                    {hackathons.map((hack, idx) => (
                      <p key={idx}><strong>{hack.name}</strong> - {hack.summary}</p>
                    ))}
                  </div>
                )}

                {internships.length > 0 && (
                  <div className="resume-section">
                    <h4>Experience</h4>
                    {internships.map((intern, idx) => (
                      <div key={idx} style={{marginBottom: '1rem'}}>
                        <p><strong>{intern.role}</strong> at {intern.company}</p>
                        <p>{intern.duration}</p>
                        <p>{intern.work}</p>
                      </div>
                    ))}
                  </div>
                )}

                {certifications.length > 0 && (
                  <div className="resume-section">
                    <h4>Certifications</h4>
                    {certifications.map((cert, idx) => (
                      <p key={idx}>
                        <strong>{cert.name}</strong> - {cert.issueDate}
                        {cert.link && <> | <a href={cert.link} target="_blank" rel="noreferrer">Verify Credential</a></>}
                      </p>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div style={{marginTop: '2rem', display: 'flex', gap: '1rem'}}>
              <button className="add-btn" onClick={handleDownloadPDF}>📥 Download as PDF</button>
              <button className="add-btn" onClick={() => alert('Resume data copied!')}>📋 Copy Resume Text</button>
            </div>

            <div style={{marginTop: '3rem'}}>
              <h3>Portfolio Website Link</h3>
              <div className="form-group">
                <label>Your Portfolio URL</label>
                <input placeholder="https://yourportfolio.com" />
                <small style={{color: '#6c757d'}}>Share this link to showcase your complete portfolio</small>
              </div>
            </div>
          </div>
        );
      
      default:
        return null;
    }
  };

  const renderModal = () => {
    if (modalType === 'project') {
      return (
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Project Title</label>
            <input value={formData.title || ''} onChange={(e) => setFormData({...formData, title: e.target.value})} required />
          </div>
          <div className="form-group">
            <label>Description (What problem it solves)</label>
            <textarea value={formData.description || ''} onChange={(e) => setFormData({...formData, description: e.target.value})} required />
          </div>
          <div className="form-group">
            <label>Technologies Used</label>
            <input value={formData.technologies || ''} onChange={(e) => setFormData({...formData, technologies: e.target.value})} required />
          </div>
          <div className="form-group">
            <label>Your Role</label>
            <input value={formData.role || ''} onChange={(e) => setFormData({...formData, role: e.target.value})} />
          </div>
          <div className="form-group">
            <label>Screenshots (.jpg, .pdf)</label>
            <input type="file" accept=".jpg,.jpeg,.pdf" onChange={(e) => setFormData({...formData, screenshot: e.target.files[0]})} />
            {formData.screenshot && <small>✓ {formData.screenshot.name}</small>}
          </div>
          <div className="form-group">
            <label>Upload Project Files (.zip, .rar, .pdf, .docx)</label>
            <input type="file" accept=".zip,.rar,.pdf,.docx" onChange={(e) => setFormData({...formData, projectFile: e.target.files[0]})} />
            {formData.projectFile && <small>✓ {formData.projectFile.name}</small>}
          </div>
          <div className="form-group">
            <label>Demo Link</label>
            <input type="url" value={formData.demo || ''} onChange={(e) => setFormData({...formData, demo: e.target.value})} />
          </div>
          <div className="form-group">
            <label>GitHub Repository</label>
            <input type="url" value={formData.github || ''} onChange={(e) => setFormData({...formData, github: e.target.value})} />
          </div>
          <div className="form-actions">
            <button type="button" className="cancel-btn" onClick={() => setShowModal(false)}>Cancel</button>
            <button type="submit" className="add-btn">{editingItem ? 'Update' : 'Add'}</button>
          </div>
        </form>
      );
    } else if (modalType === 'hackathon') {
      return (
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Hackathon Name</label>
            <input value={formData.name || ''} onChange={(e) => setFormData({...formData, name: e.target.value})} required />
          </div>
          <div className="form-group">
            <label>Summary</label>
            <textarea value={formData.summary || ''} onChange={(e) => setFormData({...formData, summary: e.target.value})} />
          </div>
          <div className="form-group">
            <label>Website Link</label>
            <input type="url" value={formData.website || ''} onChange={(e) => setFormData({...formData, website: e.target.value})} />
          </div>
          <div className="form-group">
            <label>Certificate (.pdf)</label>
            <input type="file" accept=".pdf" onChange={(e) => setFormData({...formData, certificate: e.target.files[0]})} />
          </div>
          <div className="form-actions">
            <button type="button" className="cancel-btn" onClick={() => setShowModal(false)}>Cancel</button>
            <button type="submit" className="add-btn">{editingItem ? 'Update' : 'Add'}</button>
          </div>
        </form>
      );
    } else if (modalType === 'internship') {
      return (
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Company Name</label>
            <input value={formData.company || ''} onChange={(e) => setFormData({...formData, company: e.target.value})} required />
          </div>
          <div className="form-group">
            <label>Role</label>
            <input value={formData.role || ''} onChange={(e) => setFormData({...formData, role: e.target.value})} required />
          </div>
          <div className="form-group">
            <label>Duration</label>
            <input placeholder="e.g., 3 months" value={formData.duration || ''} onChange={(e) => setFormData({...formData, duration: e.target.value})} />
          </div>
          <div className="form-group">
            <label>Work Done</label>
            <textarea value={formData.work || ''} onChange={(e) => setFormData({...formData, work: e.target.value})} />
          </div>
          <div className="form-actions">
            <button type="button" className="cancel-btn" onClick={() => setShowModal(false)}>Cancel</button>
            <button type="submit" className="add-btn">{editingItem ? 'Update' : 'Add'}</button>
          </div>
        </form>
      );
    } else if (modalType === 'skill') {
      return (
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Category</label>
            <select value={formData.category || ''} onChange={(e) => setFormData({...formData, category: e.target.value})} required>
              <option value="">-- Select Category --</option>
              <option value="Programming Languages">Programming Languages</option>
              <option value="Core CS Concepts">Core CS Concepts</option>
              <option value="Databases & Warehousing">Databases & Warehousing</option>
              <option value="Web Development">Web Development</option>
              <option value="Cloud & DevOps">Cloud & DevOps</option>
              <option value="Backend Frameworks">Backend Frameworks</option>
              <option value="Developer Tools">Developer Tools</option>
              <option value="Soft Skills">Soft Skills</option>
            </select>
          </div>
          <div className="form-group">
            <label>Skills (comma separated)</label>
            <textarea 
              placeholder="e.g., Java, Python, C++" 
              value={formData.skills || ''} 
              onChange={(e) => setFormData({...formData, skills: e.target.value})} 
              required 
              rows="3"
            />
          </div>
          <div className="form-group">
            <label>Certificate Link (Optional)</label>
            <input type="url" value={formData.certLink || ''} onChange={(e) => setFormData({...formData, certLink: e.target.value})} placeholder="https://..." />
          </div>
          <div className="form-group">
            <label>Or Upload Certificate (Optional)</label>
            <input type="file" accept=".pdf" onChange={(e) => setFormData({...formData, cert: e.target.files[0]})} />
          </div>
          <div className="form-actions">
            <button type="button" className="cancel-btn" onClick={() => setShowModal(false)}>Cancel</button>
            <button type="submit" className="add-btn">{editingItem ? 'Update' : 'Add'} Skill</button>
          </div>
        </form>
      );
    } else if (modalType === 'certification') {
      return (
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Certification Name</label>
            <input value={formData.name || ''} onChange={(e) => setFormData({...formData, name: e.target.value})} required />
          </div>
          <div className="form-group">
            <label>Issue Date</label>
            <input type="date" value={formData.issueDate || ''} onChange={(e) => setFormData({...formData, issueDate: e.target.value})} required />
          </div>
          <div className="form-group">
            <label>Expiry Date (Optional)</label>
            <input type="date" value={formData.expiryDate || ''} onChange={(e) => setFormData({...formData, expiryDate: e.target.value})} />
          </div>
          <div className="form-group">
            <label>License ID</label>
            <input value={formData.licenseId || ''} onChange={(e) => setFormData({...formData, licenseId: e.target.value})} placeholder="Enter license/credential ID" />
          </div>
          <div className="form-group">
            <label>Certification Link (Optional)</label>
            <input type="url" value={formData.link || ''} onChange={(e) => setFormData({...formData, link: e.target.value})} placeholder="https://..." />
          </div>
          <div className="form-actions">
            <button type="button" className="cancel-btn" onClick={() => setShowModal(false)}>Cancel</button>
            <button type="submit" className="add-btn">{editingItem ? 'Update' : 'Add'}</button>
          </div>
        </form>
      );
    } else if (modalType === 'milestone') {
      return (
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Milestones</label>
            <textarea 
              placeholder="e.g., Phase 1: Design - Completed&#10;Phase 2: Development - In Progress&#10;Phase 3: Testing - Pending" 
              value={formData.milestones || ''} 
              onChange={(e) => setFormData({...formData, milestones: e.target.value})} 
              rows="5"
            />
          </div>
          <div className="form-group">
            <label>Progress (%)</label>
            <input 
              type="number" 
              min="0" 
              max="100" 
              value={formData.progress || 0} 
              onChange={(e) => setFormData({...formData, progress: parseInt(e.target.value)})} 
            />
          </div>
          <div className="form-actions">
            <button type="button" className="cancel-btn" onClick={() => setShowModal(false)}>Cancel</button>
            <button type="submit" className="add-btn">Update Progress</button>
          </div>
        </form>
      );
    }
  };

  return (
    <div className="dashboard-layout">
      <button className="theme-toggle" onClick={toggleTheme}>
        {theme === 'dark' ? '☀️' : '🌙'}
      </button>
      <aside className="sidebar">
        <div className="sidebar-header"><h3>👨🎓 Student Portal</h3></div>
        <nav className="sidebar-nav">
          <button className={activeSection === 'overview' ? 'active' : ''} onClick={() => setActiveSection('overview')}>📊 Overview</button>
          <button className={activeSection === 'portfolio' ? 'active' : ''} onClick={() => setActiveSection('portfolio')}>📝 Basic Info</button>
          <button className={activeSection === 'skills' ? 'active' : ''} onClick={() => setActiveSection('skills')}>💻 Skills</button>
          <button className={activeSection === 'projects' ? 'active' : ''} onClick={() => setActiveSection('projects')}>🔥 Projects</button>
          <button className={activeSection === 'hackathons' ? 'active' : ''} onClick={() => setActiveSection('hackathons')}>🏆 Hackathons</button>
          <button className={activeSection === 'internships' ? 'active' : ''} onClick={() => setActiveSection('internships')}>💼 Internships</button>
          <button className={activeSection === 'certifications' ? 'active' : ''} onClick={() => setActiveSection('certifications')}>🎓 Certifications</button>
          <button className={activeSection === 'resume' ? 'active' : ''} onClick={() => setActiveSection('resume')}>📄 Resume</button>
        </nav>
        <button className="logout-btn" onClick={onLogout}>Logout</button>
      </aside>

      <main className="main-content">
        <header className="dashboard-header">
          <div style={{display: 'flex', alignItems: 'center', gap: '1rem'}}>
            {portfolio.photo && <img src={portfolio.photo} alt="Profile" style={{width: '60px', height: '60px', objectFit: 'cover', borderRadius: '50%', border: '3px solid #667eea'}} />}
            <h1>Welcome, {user.name || user.email}</h1>
          </div>
        </header>
        <div className="dashboard-content">{renderContent()}</div>
      </main>

      {showModal && (
        <div className="modal" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>{editingItem ? 'Edit' : 'Add'} {modalType.charAt(0).toUpperCase() + modalType.slice(1)}</h2>
            {renderModal()}
          </div>
        </div>
      )}
    </div>
  );
}

export default StudentDashboard;
