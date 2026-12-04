import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  LogOut, Search, Plus, Edit2, Trash2, ArrowUp, ArrowDown,
  Download, Image, Check, AlertTriangle, X,
  FolderOpen, Link, User, Briefcase, Calendar, BookOpen,
  Mail, Tag, PlusCircle, Phone, Star, Award, Code2
} from 'lucide-react';
import { CONFIG } from '../config';
import defaultTeamData from '../data/team.json';
import './AdminDashboard.css';

const EMPTY_FORM = {
  name: '', position: '', year: '', department: '', email: '', phone: '',
  image: '', description: '', github: '', linkedin: '',
  portfolio: '', resume: '', cgpa: '', skills: [],
  specializations: [], achievements: [], projects: [], responsibilities: [],
};

export default function AdminDashboard() {
  const navigate = useNavigate();

  /* ── Auth ─────────────────────────────────────────────── */
  const [isAuthenticated, setIsAuthenticated] = useState(
    () => sessionStorage.getItem('sdc_admin_auth') === 'true'
  );
  const [passwordInput, setPasswordInput] = useState('');
  const [authError, setAuthError] = useState('');

  /* ── Team Data ────────────────────────────────────────── */
  const [teamData, setTeamData] = useState(() => {
    const saved = localStorage.getItem('sdc_team_data');
    if (saved) { try { return JSON.parse(saved); } catch { /* ignore malformed storage */ } }
    return defaultTeamData;
  });

  /* ── UI state ─────────────────────────────────────────── */
  const [activeCategory, setActiveCategory] = useState('facultyCoordinators');
  const [searchQuery, setSearchQuery]       = useState('');
  const [isFormOpen, setIsFormOpen]         = useState(false);
  const [formMode, setFormMode]             = useState('add');
  const [selectedMember, setSelectedMember] = useState(null);
  const [formData, setFormData]             = useState(EMPTY_FORM);
  const [imagePreviewUrl, setImagePreviewUrl] = useState('');
  const [isDeleteOpen, setIsDeleteOpen]     = useState(false);
  const [memberToDelete, setMemberToDelete] = useState(null);
  const [toasts, setToasts]                 = useState([]);

  /* ── Skill tag input ──────────────────────────────────── */
  const [skillInput, setSkillInput] = useState('');
  const skillInputRef = useRef(null);

  /* ── Specialization tag input ─────────────────────────── */
  const [specializationInput, setSpecializationInput] = useState('');
  const specializationInputRef = useRef(null);

  /* ── Achievement tag input ────────────────────────────── */
  const [achievementInput, setAchievementInput] = useState('');
  const achievementInputRef = useRef(null);

  /* ── Project tag input ────────────────────────────────── */
  const [projectInput, setProjectInput] = useState('');
  const projectInputRef = useRef(null);

  /* ── Responsibility tag input ─────────────────────────── */
  const [responsibilityInput, setResponsibilityInput] = useState('');
  const responsibilityInputRef = useRef(null);

  /* ─────── helpers ─────── */
  const saveTeamData = (newData) => {
    setTeamData(newData);
    localStorage.setItem('sdc_team_data', JSON.stringify(newData));
    window.dispatchEvent(new Event('team-data-updated'));
  };

  const addToast = (message, type = 'success') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 3000);
  };

  /* ─────── auth ─────── */
  const handleLogin = (e) => {
    e.preventDefault();
    if (passwordInput === CONFIG.ADMIN_PASSWORD) {
      sessionStorage.setItem('sdc_admin_auth', 'true');
      setIsAuthenticated(true);
      setAuthError('');
    } else {
      setAuthError('Incorrect admin password. Please try again.');
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem('sdc_admin_auth');
    setIsAuthenticated(false);
  };

  /* ─────── skill tag management ─────── */
  const addSkill = () => {
    const skill = skillInput.trim();
    if (!skill) return;
    if (formData.skills.includes(skill)) {
      setSkillInput('');
      return;
    }
    setFormData(prev => ({ ...prev, skills: [...prev.skills, skill] }));
    setSkillInput('');
    skillInputRef.current?.focus();
  };

  const removeSkill = (skill) => {
    setFormData(prev => ({ ...prev, skills: prev.skills.filter(s => s !== skill) }));
  };

  const handleSkillKeyDown = (e) => {
    if (e.key === 'Enter') { e.preventDefault(); addSkill(); }
    if (e.key === 'Backspace' && !skillInput && formData.skills.length) {
      removeSkill(formData.skills[formData.skills.length - 1]);
    }
  };

  /* ─────── specialization tag management ─────── */
  const addSpecialization = () => {
    const val = specializationInput.trim();
    if (!val) return;
    if (formData.specializations.includes(val)) {
      setSpecializationInput('');
      return;
    }
    setFormData(prev => ({ ...prev, specializations: [...prev.specializations, val] }));
    setSpecializationInput('');
    specializationInputRef.current?.focus();
  };

  const removeSpecialization = (val) => {
    setFormData(prev => ({ ...prev, specializations: prev.specializations.filter(s => s !== val) }));
  };

  const handleSpecializationKeyDown = (e) => {
    if (e.key === 'Enter') { e.preventDefault(); addSpecialization(); }
    if (e.key === 'Backspace' && !specializationInput && formData.specializations.length) {
      removeSpecialization(formData.specializations[formData.specializations.length - 1]);
    }
  };

  /* ─────── achievement tag management ─────── */
  const addAchievement = () => {
    const val = achievementInput.trim();
    if (!val) return;
    if (formData.achievements.includes(val)) {
      setAchievementInput('');
      return;
    }
    setFormData(prev => ({ ...prev, achievements: [...prev.achievements, val] }));
    setAchievementInput('');
    achievementInputRef.current?.focus();
  };

  const removeAchievement = (val) => {
    setFormData(prev => ({ ...prev, achievements: prev.achievements.filter(s => s !== val) }));
  };

  const handleAchievementKeyDown = (e) => {
    if (e.key === 'Enter') { e.preventDefault(); addAchievement(); }
    if (e.key === 'Backspace' && !achievementInput && formData.achievements.length) {
      removeAchievement(formData.achievements[formData.achievements.length - 1]);
    }
  };

  /* ─────── project tag management ─────── */
  const addProject = () => {
    const val = projectInput.trim();
    if (!val) return;
    if (formData.projects.includes(val)) {
      setProjectInput('');
      return;
    }
    setFormData(prev => ({ ...prev, projects: [...prev.projects, val] }));
    setProjectInput('');
    projectInputRef.current?.focus();
  };

  const removeProject = (val) => {
    setFormData(prev => ({ ...prev, projects: prev.projects.filter(s => s !== val) }));
  };

  const handleProjectKeyDown = (e) => {
    if (e.key === 'Enter') { e.preventDefault(); addProject(); }
    if (e.key === 'Backspace' && !projectInput && formData.projects.length) {
      removeProject(formData.projects[formData.projects.length - 1]);
    }
  };

  /* ─────── responsibility tag management ─────── */
  const addResponsibility = () => {
    const val = responsibilityInput.trim();
    if (!val) return;
    if (formData.responsibilities.includes(val)) {
      setResponsibilityInput('');
      return;
    }
    setFormData(prev => ({ ...prev, responsibilities: [...prev.responsibilities, val] }));
    setResponsibilityInput('');
    responsibilityInputRef.current?.focus();
  };

  const removeResponsibility = (val) => {
    setFormData(prev => ({ ...prev, responsibilities: prev.responsibilities.filter(s => s !== val) }));
  };

  const handleResponsibilityKeyDown = (e) => {
    if (e.key === 'Enter') { e.preventDefault(); addResponsibility(); }
    if (e.key === 'Backspace' && !responsibilityInput && formData.responsibilities.length) {
      removeResponsibility(formData.responsibilities[formData.responsibilities.length - 1]);
    }
  };

  /* ─────── form open/close ─────── */
  const openAddForm = () => {
    setFormMode('add');
    setSelectedMember(null);
    setFormData(EMPTY_FORM);
    setSkillInput('');
    setSpecializationInput('');
    setAchievementInput('');
    setProjectInput('');
    setResponsibilityInput('');
    setImagePreviewUrl('');
    setIsFormOpen(true);
  };

  const openEditForm = (member) => {
    setFormMode('edit');
    setSelectedMember(member);
    setFormData({
      name:            member.name            || '',
      position:        member.position        || '',
      year:            member.year            || '',
      department:      member.department      || '',
      email:           member.email           || '',
      phone:           member.phone           || '',
      image:           member.image           || '',
      description:     member.description     || '',
      github:          member.github          || '',
      linkedin:        member.linkedin        || '',
      portfolio:       member.portfolio       || '',
      resume:          member.resume          || '',
      cgpa:            member.cgpa            || '',
      skills:          Array.isArray(member.skills)           ? [...member.skills]           : [],
      specializations: Array.isArray(member.specializations) ? [...member.specializations] : [],
      achievements:    Array.isArray(member.achievements)    ? [...member.achievements]    : [],
      projects:        Array.isArray(member.projects)        ? [...member.projects]        : [],
      responsibilities:Array.isArray(member.responsibilities) ? [...member.responsibilities] : [],
    });
    setSkillInput('');
    setSpecializationInput('');
    setAchievementInput('');
    setProjectInput('');
    setResponsibilityInput('');
    setImagePreviewUrl(member.image || '');
    setIsFormOpen(true);
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (name === 'image') setImagePreviewUrl(value);
  };

  /* ─────── form submit ─────── */
  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim()) { addToast('Name is required!', 'error'); return; }

    const current = [...(teamData[activeCategory] || [])];

    if (formMode === 'add') {
      const newMember = {
        id: String(Date.now()),
        ...formData,
        initials: formData.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase(),
        color: ['#2979ff','#00b4d8','#5ea3ff','#00d4f5','#1565d8'][Math.floor(Math.random() * 5)],
      };
      saveTeamData({ ...teamData, [activeCategory]: [...current, newMember] });
      addToast(`${formData.name} added successfully!`, 'success');
    } else {
      const updated = current.map(m => m.id === selectedMember.id
        ? { ...m, ...formData, initials: formData.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase() }
        : m
      );
      saveTeamData({ ...teamData, [activeCategory]: updated });
      addToast(`${formData.name} updated!`, 'success');
    }
    setIsFormOpen(false);
  };

  /* ─────── delete ─────── */
  const confirmDelete = () => {
    if (!memberToDelete) return;
    const updated = (teamData[activeCategory] || []).filter(m => m.id !== memberToDelete.id);
    saveTeamData({ ...teamData, [activeCategory]: updated });
    addToast(`${memberToDelete.name} removed.`, 'info');
    setIsDeleteOpen(false);
    setMemberToDelete(null);
  };

  /* ─────── reorder ─────── */
  const moveUp = (idx) => {
    if (idx === 0) return;
    const arr = [...(teamData[activeCategory] || [])];
    [arr[idx], arr[idx - 1]] = [arr[idx - 1], arr[idx]];
    saveTeamData({ ...teamData, [activeCategory]: arr });
  };

  const moveDown = (idx) => {
    const arr = [...(teamData[activeCategory] || [])];
    if (idx >= arr.length - 1) return;
    [arr[idx], arr[idx + 1]] = [arr[idx + 1], arr[idx]];
    saveTeamData({ ...teamData, [activeCategory]: arr });
  };

  /* ─────── export ─────── */
  const exportJSON = () => {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(teamData, null, 2));
    const a = document.createElement('a');
    a.setAttribute('href', dataStr);
    a.setAttribute('download', 'team.json');
    document.body.appendChild(a);
    a.click();
    a.remove();
    addToast('team.json exported! Replace src/data/team.json to make changes permanent.', 'success');
  };

  /* ─────── derived ─────── */
  const categories = [
    { key: 'facultyCoordinators', label: 'Faculty Coordinators' },
    { key: 'studentLeadership',   label: 'Student Leadership' },
    { key: 'presidentsTeam',      label: "President's Team" },
    { key: 'coreTeam',            label: 'Core Team' },
    { key: 'developmentTeam',     label: 'Development Team' },
  ];

  const activeList    = teamData[activeCategory] || [];
  const filteredList  = activeList.filter(m =>
    m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    m.position.toLowerCase().includes(searchQuery.toLowerCase())
  );

  /* ══════════════════ LOGIN SCREEN ══════════════════ */
  if (!isAuthenticated) {
    return (
      <div className="admin-login-container">
        <div className="admin-login-glow" />
        <div className="admin-login-box">
          <div className="admin-login-header">
            <img src="/SDC-small.png" alt="SDC Logo" className="admin-logo" />
            <h2>SDC Admin Portal</h2>
            <p>Enter administrator credentials to manage club members.</p>
          </div>
          <form onSubmit={handleLogin} className="admin-login-form">
            <div className="form-group">
              <label htmlFor="adminPassword">Password</label>
              <input
                type="password" id="adminPassword"
                placeholder="Enter password..."
                value={passwordInput}
                onChange={e => setPasswordInput(e.target.value)}
                required
              />
            </div>
            {authError && <div className="login-error-msg">{authError}</div>}
            <button type="submit" className="admin-login-btn">Authenticate Portal</button>
          </form>
          <button className="admin-back-btn" onClick={() => navigate('/')}>← Return to Main Site</button>
        </div>
      </div>
    );
  }

  /* ══════════════════ DASHBOARD ══════════════════ */
  return (
    <div className="admin-dashboard-container">
      {/* Sidebar */}
      <aside className="admin-sidebar">
        <div className="sidebar-brand">
          <img src="/SDC-small.png" alt="SDC" className="brand-logo" />
          <div>
            <h3>SDC Portal</h3>
            <span className="brand-badge">CLUB ADMIN</span>
          </div>
        </div>

        <nav className="sidebar-nav">
          <span className="nav-heading">TEAM CATEGORIES</span>
          {categories.map(cat => (
            <button
              key={cat.key}
              className={`nav-item ${activeCategory === cat.key ? 'nav-item--active' : ''}`}
              onClick={() => { setActiveCategory(cat.key); setSearchQuery(''); }}
            >
              <FolderOpen size={16} />
              <span>{cat.label}</span>
              <span className="nav-item-count">{teamData[cat.key]?.length || 0}</span>
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          <button className="export-json-btn" onClick={exportJSON}>
            <Download size={15} /><span>Export team.json</span>
          </button>
          <button className="logout-btn" onClick={handleLogout}>
            <LogOut size={15} /><span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main */}
      <main className="admin-main">
        <header className="admin-header">
          <div>
            <h2>{categories.find(c => c.key === activeCategory)?.label}</h2>
            <p>Manage, reorder, add, and update team members.</p>
          </div>
          <button className="add-member-btn" onClick={openAddForm}>
            <Plus size={16} /><span>Add Member</span>
          </button>
        </header>

        <section className="admin-filters">
          <div className="search-bar-wrapper">
            <Search size={16} className="search-icon" />
            <input
              type="text" placeholder="Search by name or position..."
              value={searchQuery} onChange={e => setSearchQuery(e.target.value)}
            />
            {searchQuery && (
              <button className="search-clear-btn" onClick={() => setSearchQuery('')}><X size={14} /></button>
            )}
          </div>
          <div className="category-stats-badge">
            Showing {filteredList.length} of {activeList.length} members
          </div>
        </section>

        <section className="admin-members-list">
          {filteredList.length === 0 ? (
            <div className="empty-results-box">
              <User size={48} className="empty-icon" />
              <h3>No members found</h3>
              <p>{searchQuery ? 'Try adjusting your search.' : "Click 'Add Member' to get started."}</p>
            </div>
          ) : (
            <div className="admin-members-grid">
              {filteredList.map((member, index) => {
                const hasImg = member.image && member.image.trim() !== '';
                return (
                  <div key={member.id} className="admin-member-row">
                    <div className="member-row-avatar-col">
                      {hasImg
                        ? <img src={member.image} alt={member.name} className="row-avatar-img" />
                        : <div className="row-avatar-fallback" style={{ backgroundColor: member.color || '#2979ff' }}>{member.initials}</div>
                      }
                    </div>
                    <div className="member-row-info-col">
                      <h4>{member.name}</h4>
                      <div className="member-row-badges">
                        <span className="badge-position">{member.position}</span>
                        {member.year && <span className="badge-year">{member.year}</span>}
                        {member.email && <span className="badge-email">{member.email}</span>}
                      </div>
                      {member.skills?.length > 0 && (
                        <div className="member-row-skills">
                          {member.skills.slice(0, 3).map((s, i) => <span key={i} className="skill-mini-tag">{s}</span>)}
                          {member.skills.length > 3 && <span className="skill-mini-tag skill-mini-tag--more">+{member.skills.length - 3}</span>}
                        </div>
                      )}
                    </div>
                    <div className="member-row-reorder-col">
                      <button className="order-btn" onClick={() => moveUp(index)} disabled={index === 0} title="Move Up"><ArrowUp size={14} /></button>
                      <button className="order-btn" onClick={() => moveDown(index)} disabled={index === activeList.length - 1} title="Move Down"><ArrowDown size={14} /></button>
                    </div>
                    <div className="member-row-actions-col">
                      <button className="action-edit-btn" onClick={() => openEditForm(member)} title="Edit"><Edit2 size={14} /></button>
                      <button className="action-delete-btn" onClick={() => { setMemberToDelete(member); setIsDeleteOpen(true); }} title="Delete"><Trash2 size={14} /></button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </main>

      {/* ── Add/Edit Modal ── */}
      {isFormOpen && (
        <div className="modal-wrapper" onClick={() => setIsFormOpen(false)}>
          <div className="modal-box form-modal-box" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3>{formMode === 'add' ? 'Add New Member' : 'Edit Member Details'}</h3>
              <button className="modal-close-btn" onClick={() => setIsFormOpen(false)}><X size={16} /></button>
            </div>

            <form onSubmit={handleFormSubmit} className="member-details-form">

              {/* Row 1: Name + Position */}
              <div className="form-double-row">
                <div className="form-group">
                  <label>Full Name *</label>
                  <div className="input-with-icon"><User size={14} />
                    <input type="text" name="name" value={formData.name} onChange={handleFormChange} placeholder="e.g. Mr. John Doe" required />
                  </div>
                </div>
                <div className="form-group">
                  <label>Position / Role *</label>
                  <div className="input-with-icon"><Briefcase size={14} />
                    <input type="text" name="position" value={formData.position} onChange={handleFormChange} placeholder="e.g. Technical Director" required />
                  </div>
                </div>
              </div>

              {/* Row 2: Year + Department */}
              <div className="form-double-row">
                <div className="form-group">
                  <label>Year *</label>
                  <div className="input-with-icon"><Calendar size={14} />
                    <input type="text" name="year" value={formData.year} onChange={handleFormChange} placeholder="e.g. III Year" required />
                  </div>
                </div>
                <div className="form-group">
                  <label>Department</label>
                  <div className="input-with-icon"><Briefcase size={14} />
                    <input type="text" name="department" value={formData.department} onChange={handleFormChange} placeholder="e.g. CS / CS (CY)" />
                  </div>
                </div>
              </div>

              {/* Row 3: Email + CGPA */}
              <div className="form-double-row">
                <div className="form-group">
                  <label>Email Address</label>
                  <div className="input-with-icon"><Mail size={14} />
                    <input type="email" name="email" value={formData.email} onChange={handleFormChange} placeholder="member@kce.ac.in" />
                  </div>
                </div>
                <div className="form-group">
                  <label>CGPA (optional)</label>
                  <div className="input-with-icon"><BookOpen size={14} />
                    <input type="text" name="cgpa" value={formData.cgpa} onChange={handleFormChange} placeholder="e.g. 8.7" />
                  </div>
                </div>
              </div>

              {/* Row 3.5: Phone Number */}
              <div className="form-double-row">
                <div className="form-group">
                  <label>Phone Number (optional)</label>
                  <div className="input-with-icon"><Phone size={14} />
                    <input type="tel" name="phone" value={formData.phone} onChange={handleFormChange} placeholder="e.g. +91 98765 43210" />
                  </div>
                </div>
                <div className="form-group" style={{ opacity: 0, pointerEvents: 'none' }}>
                  <label>Spacer</label>
                  <input type="text" disabled />
                </div>
              </div>

              {/* Row 4: Image URL + Preview */}
              <div className="form-double-row">
                <div className="form-group">
                  <label>Profile Image URL</label>
                  <div className="input-with-icon"><Image size={14} />
                    <input type="url" name="image" value={formData.image} onChange={handleFormChange} placeholder="https://ik.imagekit.io/..." />
                  </div>
                </div>
                <div className="image-preview-panel image-preview-panel--inline">
                  <span className="preview-label">Preview</span>
                  <div className="preview-container preview-container--sm">
                    {imagePreviewUrl
                      ? <img src={imagePreviewUrl} alt="Preview" className="preview-img" onError={() => setImagePreviewUrl('')} />
                      : <div className="preview-fallback"><Image size={20} /><span>No preview</span></div>
                    }
                  </div>
                </div>
              </div>

              {/* Description */}
              <div className="form-group">
                <label>Bio / Description</label>
                <div className="textarea-with-icon"><BookOpen size={14} />
                  <textarea name="description" value={formData.description} onChange={handleFormChange}
                    placeholder="Short background or vision note..." rows={3} />
                </div>
              </div>

              {/* ── SKILLS TAG INPUT ── */}
              <div className="form-group">
                <label><Tag size={13} style={{ marginRight: 5, verticalAlign: 'middle' }} />Skills</label>
                <div className="skill-tag-editor">
                  <div className="skill-tags-display">
                    {formData.skills.map((skill, i) => (
                      <span key={i} className="skill-tag-pill">
                        {skill}
                        <button type="button" className="skill-tag-remove" onClick={() => removeSkill(skill)}>
                          <X size={10} />
                        </button>
                      </span>
                    ))}
                    <input
                      ref={skillInputRef}
                      type="text"
                      className="skill-tag-input"
                      value={skillInput}
                      onChange={e => setSkillInput(e.target.value)}
                      onKeyDown={handleSkillKeyDown}
                      placeholder={formData.skills.length === 0 ? 'Type a skill, press Enter...' : 'Add more...'}
                    />
                  </div>
                  <button type="button" className="skill-add-btn" onClick={addSkill} disabled={!skillInput.trim()}>
                    <PlusCircle size={15} />
                  </button>
                </div>
                <p className="form-hint">Press Enter or click + to add. Backspace removes last tag.</p>
              </div>

              {/* ── SPECIALIZATIONS TAG INPUT ── */}
              <div className="form-group">
                <label><Star size={13} style={{ marginRight: 5, verticalAlign: 'middle' }} />Area of Specialization</label>
                <div className="skill-tag-editor">
                  <div className="skill-tags-display">
                    {formData.specializations.map((spec, i) => (
                      <span key={i} className="skill-tag-pill">
                        {spec}
                        <button type="button" className="skill-tag-remove" onClick={() => removeSpecialization(spec)}>
                          <X size={10} />
                        </button>
                      </span>
                    ))}
                    <input
                      ref={specializationInputRef}
                      type="text"
                      className="skill-tag-input"
                      value={specializationInput}
                      onChange={e => setSpecializationInput(e.target.value)}
                      onKeyDown={handleSpecializationKeyDown}
                      placeholder={formData.specializations.length === 0 ? 'Type a specialization, press Enter...' : 'Add more...'}
                    />
                  </div>
                  <button type="button" className="skill-add-btn" onClick={addSpecialization} disabled={!specializationInput.trim()}>
                    <PlusCircle size={15} />
                  </button>
                </div>
                <p className="form-hint">Press Enter or click + to add. Backspace removes last tag.</p>
              </div>

              {/* ── ACHIEVEMENTS TAG INPUT ── */}
              <div className="form-group">
                <label><Award size={13} style={{ marginRight: 5, verticalAlign: 'middle' }} />Achievements</label>
                <div className="skill-tag-editor">
                  <div className="skill-tags-display">
                    {formData.achievements.map((ach, i) => (
                      <span key={i} className="skill-tag-pill">
                        {ach}
                        <button type="button" className="skill-tag-remove" onClick={() => removeAchievement(ach)}>
                          <X size={10} />
                        </button>
                      </span>
                    ))}
                    <input
                      ref={achievementInputRef}
                      type="text"
                      className="skill-tag-input"
                      value={achievementInput}
                      onChange={e => setAchievementInput(e.target.value)}
                      onKeyDown={handleAchievementKeyDown}
                      placeholder={formData.achievements.length === 0 ? 'Type an achievement, press Enter...' : 'Add more...'}
                    />
                  </div>
                  <button type="button" className="skill-add-btn" onClick={addAchievement} disabled={!achievementInput.trim()}>
                    <PlusCircle size={15} />
                  </button>
                </div>
                <p className="form-hint">Press Enter or click + to add. Backspace removes last tag.</p>
              </div>

              {/* ── PROJECTS TAG INPUT ── */}
              <div className="form-group">
                <label><Code2 size={13} style={{ marginRight: 5, verticalAlign: 'middle' }} />Projects</label>
                <div className="skill-tag-editor">
                  <div className="skill-tags-display">
                    {formData.projects.map((proj, i) => (
                      <span key={i} className="skill-tag-pill">
                        {typeof proj === 'string' ? proj : proj.name}
                        <button type="button" className="skill-tag-remove" onClick={() => removeProject(proj)}>
                          <X size={10} />
                        </button>
                      </span>
                    ))}
                    <input
                      ref={projectInputRef}
                      type="text"
                      className="skill-tag-input"
                      value={projectInput}
                      onChange={e => setProjectInput(e.target.value)}
                      onKeyDown={handleProjectKeyDown}
                      placeholder={formData.projects.length === 0 ? 'Type a project name, press Enter...' : 'Add more...'}
                    />
                  </div>
                  <button type="button" className="skill-add-btn" onClick={addProject} disabled={!projectInput.trim()}>
                    <PlusCircle size={15} />
                  </button>
                </div>
                <p className="form-hint">Press Enter or click + to add. Backspace removes last tag.</p>
              </div>

              {/* ── RESPONSIBILITIES TAG INPUT ── */}
              <div className="form-group">
                <label><Briefcase size={13} style={{ marginRight: 5, verticalAlign: 'middle' }} />Responsibilities</label>
                <div className="skill-tag-editor">
                  <div className="skill-tags-display">
                    {formData.responsibilities.map((resp, i) => (
                      <span key={i} className="skill-tag-pill">
                        {resp}
                        <button type="button" className="skill-tag-remove" onClick={() => removeResponsibility(resp)}>
                          <X size={10} />
                        </button>
                      </span>
                    ))}
                    <input
                      ref={responsibilityInputRef}
                      type="text"
                      className="skill-tag-input"
                      value={responsibilityInput}
                      onChange={e => setResponsibilityInput(e.target.value)}
                      onKeyDown={handleResponsibilityKeyDown}
                      placeholder={formData.responsibilities.length === 0 ? 'Type a responsibility, press Enter...' : 'Add more...'}
                    />
                  </div>
                  <button type="button" className="skill-add-btn" onClick={addResponsibility} disabled={!responsibilityInput.trim()}>
                    <PlusCircle size={15} />
                  </button>
                </div>
                <p className="form-hint">Press Enter or click + to add. Backspace removes last tag.</p>
              </div>

              {/* Professional Links */}
              <span className="form-section-title">PROFESSIONAL LINKS</span>
              <div className="form-double-row">
                <div className="form-group">
                  <label>GitHub URL</label>
                  <div className="input-with-icon"><Link size={14} />
                    <input type="url" name="github" value={formData.github} onChange={handleFormChange} placeholder="https://github.com/..." />
                  </div>
                </div>
                <div className="form-group">
                  <label>LinkedIn URL</label>
                  <div className="input-with-icon"><Link size={14} />
                    <input type="url" name="linkedin" value={formData.linkedin} onChange={handleFormChange} placeholder="https://linkedin.com/in/..." />
                  </div>
                </div>
              </div>
              <div className="form-double-row">
                <div className="form-group">
                  <label>Portfolio Website</label>
                  <div className="input-with-icon"><Link size={14} />
                    <input type="url" name="portfolio" value={formData.portfolio} onChange={handleFormChange} placeholder="https://mywebsite.com" />
                  </div>
                </div>
                <div className="form-group">
                  <label>Resume Link (Google Drive)</label>
                  <div className="input-with-icon"><Link size={14} />
                    <input type="url" name="resume" value={formData.resume} onChange={handleFormChange} placeholder="https://drive.google.com/..." />
                  </div>
                </div>
              </div>

              <div className="modal-actions">
                <button type="button" className="cancel-btn" onClick={() => setIsFormOpen(false)}>Cancel</button>
                <button type="submit" className="save-btn">Save Member</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ── Delete Modal ── */}
      {isDeleteOpen && (
        <div className="modal-wrapper" onClick={() => setIsDeleteOpen(false)}>
          <div className="modal-box delete-modal-box" onClick={e => e.stopPropagation()}>
            <div className="delete-modal-content">
              <AlertTriangle size={36} className="warn-icon" />
              <h3>Confirm Deletion</h3>
              <p>Remove <strong>{memberToDelete?.name}</strong>? This is permanent.</p>
            </div>
            <div className="modal-actions">
              <button className="cancel-btn" onClick={() => setIsDeleteOpen(false)}>Keep Member</button>
              <button className="confirm-delete-btn" onClick={confirmDelete}>Delete Member</button>
            </div>
          </div>
        </div>
      )}

      {/* Toast */}
      <div className="toast-container">
        {toasts.map(toast => (
          <div key={toast.id} className={`toast-card toast-${toast.type}`}>
            <Check size={16} /><span>{toast.message}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
