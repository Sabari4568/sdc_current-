import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  LogOut, Search, Plus, Edit2, Trash2, ArrowUp, ArrowDown,
  Download, Image, Check, AlertTriangle, Eye, Loader2,
  FolderOpen, Link, User, Briefcase, Calendar, BookOpen, ExternalLink, X
} from 'lucide-react';
import { CONFIG } from '../config';
import defaultTeamData from '../data/teamData.json';
import './AdminDashboard.css';

export default function AdminDashboard() {
  const navigate = useNavigate();

  // Authentication State
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return sessionStorage.getItem('sdc_admin_auth') === 'true';
  });
  const [passwordInput, setPasswordInput] = useState('');
  const [authError, setAuthError] = useState('');

  // Team Data State
  const [teamData, setTeamData] = useState(() => {
    const saved = localStorage.getItem('sdc_team_data');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse team data from localStorage.', e);
      }
    }
    return defaultTeamData;
  });

  // UI Filtering / Navigation States
  const [activeCategory, setActiveCategory] = useState('facultyCoordinators');
  const [searchQuery, setSearchQuery] = useState('');

  // Form Modals States
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [formMode, setFormMode] = useState('add'); // 'add' or 'edit'
  const [selectedMember, setSelectedMember] = useState(null);
  
  // Member Form Fields
  const [formData, setFormData] = useState({
    name: '',
    position: '',
    year: '',
    image: '',
    description: '',
    github: '',
    linkedin: '',
    portfolio: '',
    resume: ''
  });

  // Image Preview State (tracks the URL in real-time)
  const [imagePreviewUrl, setImagePreviewUrl] = useState('');

  // Delete Modal States
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [memberToDelete, setMemberToDelete] = useState(null);

  // Toast Notifications
  const [toasts, setToasts] = useState([]);

  // Save changes helper to localStorage and fire custom event
  const saveTeamData = (newData) => {
    setTeamData(newData);
    localStorage.setItem('sdc_team_data', JSON.stringify(newData));
    window.dispatchEvent(new Event('team-data-updated'));
  };

  // Toast helper
  const addToast = (message, type = 'success') => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3000);
  };

  // Handle Login
  const handleLogin = (e) => {
    e.preventDefault();
    if (passwordInput === CONFIG.ADMIN_PASSWORD) {
      sessionStorage.setItem('sdc_admin_auth', 'true');
      setIsAuthenticated(true);
      setAuthError('');
      addToast('Welcome to SDC Admin Portal!', 'success');
    } else {
      setAuthError('Incorrect admin password. Please try again.');
    }
  };

  // Handle Logout
  const handleLogout = () => {
    sessionStorage.removeItem('sdc_admin_auth');
    setIsAuthenticated(false);
    addToast('Logged out successfully.', 'info');
  };

  // Open Add Form
  const handleAddClick = () => {
    setFormMode('add');
    setSelectedMember(null);
    setFormData({
      name: '',
      position: '',
      year: '',
      image: '',
      description: '',
      github: '',
      linkedin: '',
      portfolio: '',
      resume: ''
    });
    setImagePreviewUrl('');
    setIsFormOpen(true);
  };

  // Open Edit Form
  const handleEditClick = (member) => {
    setFormMode('edit');
    setSelectedMember(member);
    setFormData({
      name: member.name || '',
      position: member.position || '',
      year: member.year || '',
      image: member.image || '',
      description: member.description || '',
      github: member.github || '',
      linkedin: member.linkedin || '',
      portfolio: member.portfolio || '',
      resume: member.resume || ''
    });
    setImagePreviewUrl(member.image || '');
    setIsFormOpen(true);
  };

  // Handle Form Change
  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (name === 'image') {
      setImagePreviewUrl(value);
    }
  };

  // Handle Form Submit
  const handleFormSubmit = (e) => {
    e.preventDefault();

    if (!formData.name.trim()) {
      addToast('Name is required!', 'error');
      return;
    }

    const currentMembers = [...(teamData[activeCategory] || [])];

    if (formMode === 'add') {
      // Create new member
      const newMember = {
        id: String(Date.now()),
        ...formData,
        // compute fallback initials & random color if not present
        initials: formData.name
          .split(' ')
          .map((n) => n[0])
          .join('')
          .slice(0, 2)
          .toUpperCase(),
        color: ['#2979ff', '#00b4d8', '#5ea3ff', '#00d4f5', '#1565d8'][
          Math.floor(Math.random() * 5)
        ]
      };
      const updatedMembers = [...currentMembers, newMember];
      const updatedData = { ...teamData, [activeCategory]: updatedMembers };
      saveTeamData(updatedData);
      addToast(`${formData.name} added successfully!`, 'success');
    } else {
      // Edit existing member
      const updatedMembers = currentMembers.map((m) => {
        if (m.id === selectedMember.id) {
          return {
            ...m,
            ...formData,
            // Recompute initials just in case name changed
            initials: formData.name
              .split(' ')
              .map((n) => n[0])
              .join('')
              .slice(0, 2)
              .toUpperCase()
          };
        }
        return m;
      });
      const updatedData = { ...teamData, [activeCategory]: updatedMembers };
      saveTeamData(updatedData);
      addToast(`${formData.name} updated successfully!`, 'success');
    }

    setIsFormOpen(false);
  };

  // Open Delete Modal
  const handleDeleteClick = (member) => {
    setMemberToDelete(member);
    setIsDeleteOpen(true);
  };

  // Confirm Delete
  const handleConfirmDelete = () => {
    if (!memberToDelete) return;

    const currentMembers = [...(teamData[activeCategory] || [])];
    const updatedMembers = currentMembers.filter((m) => m.id !== memberToDelete.id);
    const updatedData = { ...teamData, [activeCategory]: updatedMembers };
    
    saveTeamData(updatedData);
    addToast(`${memberToDelete.name} removed successfully.`, 'info');
    setIsDeleteOpen(false);
    setMemberToDelete(null);
  };

  // Reorder Members (Move Up)
  const handleMoveUp = (index) => {
    if (index === 0) return; // already at top
    const currentMembers = [...(teamData[activeCategory] || [])];
    const temp = currentMembers[index];
    currentMembers[index] = currentMembers[index - 1];
    currentMembers[index - 1] = temp;

    const updatedData = { ...teamData, [activeCategory]: currentMembers };
    saveTeamData(updatedData);
    addToast('Member order updated.', 'success');
  };

  // Reorder Members (Move Down)
  const handleMoveDown = (index) => {
    const currentMembers = [...(teamData[activeCategory] || [])];
    if (index === currentMembers.length - 1) return; // already at bottom
    const temp = currentMembers[index];
    currentMembers[index] = currentMembers[index + 1];
    currentMembers[index + 1] = temp;

    const updatedData = { ...teamData, [activeCategory]: currentMembers };
    saveTeamData(updatedData);
    addToast('Member order updated.', 'success');
  };

  // Export JSON (Download updated teamData.json)
  const handleExportJSON = () => {
    // Strip unnecessary UI keys (if any) or just output standard schema
    const cleanData = {};
    Object.keys(teamData).forEach((cat) => {
      cleanData[cat] = teamData[cat].map((member) => ({
        id: member.id,
        name: member.name,
        position: member.position,
        year: member.year,
        image: member.image,
        description: member.description,
        github: member.github,
        linkedin: member.linkedin,
        portfolio: member.portfolio,
        resume: member.resume,
        email: member.email || '',
        initials: member.initials,
        color: member.color
      }));
    });

    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(cleanData, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", "teamData.json");
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    addToast('teamData.json downloaded successfully! Replace this file in src/data/ to save changes permanently.', 'success');
  };

  // Category Info Mapping
  const categories = [
    { key: 'facultyCoordinators', label: 'Faculty Coordinators' },
    { key: 'studentLeadership', label: 'Student Leadership' },
    { key: 'presidentsTeam', label: 'President\'s Team' },
    { key: 'coreTeam', label: 'Core Team' },
    { key: 'developmentTeam', label: 'Development Team' }
  ];

  // Filter and Search Members
  const activeMembersList = teamData[activeCategory] || [];
  const filteredMembers = activeMembersList.filter((m) =>
    m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    m.position.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Non-authenticated render (Login screen)
  if (!isAuthenticated) {
    return (
      <div className="admin-login-container">
        <div className="admin-login-glow" />
        <div className="admin-login-box">
          <div className="admin-login-header">
            <img src="/SDC.png" alt="SDC Logo" className="admin-logo" />
            <h2>SDC Admin Portal</h2>
            <p>Enter the administrator credentials to manage club members.</p>
          </div>
          
          <form onSubmit={handleLogin} className="admin-login-form">
            <div className="form-group">
              <label htmlFor="adminPassword">Password</label>
              <input
                type="password"
                id="adminPassword"
                placeholder="Enter password..."
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                required
              />
            </div>

            {authError && <div className="login-error-msg">{authError}</div>}

            <button type="submit" className="admin-login-btn">
              Authenticate Portal
            </button>
          </form>

          <button className="admin-back-btn" onClick={() => navigate('/')}>
            ← Return to Main Site
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-dashboard-container">
      {/* Sidebar Navigation */}
      <aside className="admin-sidebar">
        <div className="sidebar-brand">
          <img src="/SDC.png" alt="SDC" className="brand-logo" />
          <div>
            <h3>SDC Portal</h3>
            <span className="brand-badge">CLUB ADMIN</span>
          </div>
        </div>

        <nav className="sidebar-nav">
          <span className="nav-heading">TEAM CATEGORIES</span>
          {categories.map((cat) => (
            <button
              key={cat.key}
              className={`nav-item ${activeCategory === cat.key ? 'nav-item--active' : ''}`}
              onClick={() => {
                setActiveCategory(cat.key);
                setSearchQuery('');
              }}
            >
              <FolderOpen size={16} />
              <span>{cat.label}</span>
              <span className="nav-item-count">
                {teamData[cat.key]?.length || 0}
              </span>
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          <button className="export-json-btn" onClick={handleExportJSON}>
            <Download size={15} />
            <span>Export database</span>
          </button>

          <button className="logout-btn" onClick={handleLogout}>
            <LogOut size={15} />
            <span>Logout Portal</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="admin-main">
        <header className="admin-header">
          <div>
            <h2>{categories.find((c) => c.key === activeCategory)?.label}</h2>
            <p>Manage, reorder, add, and update team members of SDC.</p>
          </div>

          <button className="add-member-btn" onClick={handleAddClick}>
            <Plus size={16} />
            <span>Add Member</span>
          </button>
        </header>

        {/* Filters and Search */}
        <section className="admin-filters">
          <div className="search-bar-wrapper">
            <Search size={16} className="search-icon" />
            <input
              type="text"
              placeholder="Search by name or position..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            {searchQuery && (
              <button className="search-clear-btn" onClick={() => setSearchQuery('')}>
                <X size={14} />
              </button>
            )}
          </div>

          <div className="category-stats-badge">
            Showing {filteredMembers.length} of {activeMembersList.length} members
          </div>
        </section>

        {/* Member Grid/List */}
        <section className="admin-members-list">
          {filteredMembers.length === 0 ? (
            <div className="empty-results-box">
              <User size={48} className="empty-icon" />
              <h3>No members found</h3>
              <p>
                {searchQuery
                  ? "Try adjusting your search query or filters."
                  : "Click the 'Add Member' button above to get started."}
              </p>
            </div>
          ) : (
            <div className="admin-members-grid">
              {filteredMembers.map((member, index) => {
                const isImg = member.image && member.image.trim() !== '';
                return (
                  <div key={member.id} className="admin-member-row">
                    <div className="member-row-avatar-col">
                      {isImg ? (
                        <img src={member.image} alt={member.name} className="row-avatar-img" />
                      ) : (
                        <div
                          className="row-avatar-fallback"
                          style={{ backgroundColor: member.color || '#2979ff' }}
                        >
                          {member.initials}
                        </div>
                      )}
                    </div>

                    <div className="member-row-info-col">
                      <h4>{member.name}</h4>
                      <div className="member-row-badges">
                        <span className="badge-position">{member.position}</span>
                        {member.year && <span className="badge-year">{member.year}</span>}
                      </div>
                    </div>

                    <div className="member-row-reorder-col">
                      <button
                        className="order-btn"
                        onClick={() => handleMoveUp(index)}
                        disabled={index === 0}
                        title="Move Up"
                      >
                        <ArrowUp size={14} />
                      </button>
                      <button
                        className="order-btn"
                        onClick={() => handleMoveDown(index)}
                        disabled={index === activeMembersList.length - 1}
                        title="Move Down"
                      >
                        <ArrowDown size={14} />
                      </button>
                    </div>

                    <div className="member-row-actions-col">
                      <button
                        className="action-edit-btn"
                        onClick={() => handleEditClick(member)}
                        title="Edit Member"
                      >
                        <Edit2 size={14} />
                      </button>
                      <button
                        className="action-delete-btn"
                        onClick={() => handleDeleteClick(member)}
                        title="Delete Member"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </main>

      {/* Member Add/Edit Modal */}
      {isFormOpen && (
        <div className="modal-wrapper" onClick={() => setIsFormOpen(false)}>
          <div className="modal-box form-modal-box" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>{formMode === 'add' ? 'Add New Member' : 'Edit Member Details'}</h3>
              <button className="modal-close-btn" onClick={() => setIsFormOpen(false)}>
                <X size={16} />
              </button>
            </div>

            <form onSubmit={handleFormSubmit} className="member-details-form">
              <div className="form-double-row">
                <div className="form-group">
                  <label>Full Name *</label>
                  <div className="input-with-icon">
                    <User size={14} />
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleFormChange}
                      placeholder="e.g. Mr. John Doe"
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Position / Role *</label>
                  <div className="input-with-icon">
                    <Briefcase size={14} />
                    <input
                      type="text"
                      name="position"
                      value={formData.position}
                      onChange={handleFormChange}
                      placeholder="e.g. Technical Director"
                      required
                    />
                  </div>
                </div>
              </div>

              <div className="form-double-row">
                <div className="form-group">
                  <label>Year / Department *</label>
                  <div className="input-with-icon">
                    <Calendar size={14} />
                    <input
                      type="text"
                      name="year"
                      value={formData.year}
                      onChange={handleFormChange}
                      placeholder="e.g. III / CS or CS (CY)"
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Profile Image URL (ImageKit)</label>
                  <div className="input-with-icon">
                    <Image size={14} />
                    <input
                      type="url"
                      name="image"
                      value={formData.image}
                      onChange={handleFormChange}
                      placeholder="https://ik.imagekit.io/..."
                    />
                  </div>
                </div>
              </div>

              {/* Real-time Image Kit URL Preview */}
              <div className="image-preview-panel">
                <span className="preview-label">Image Preview</span>
                <div className="preview-container">
                  {imagePreviewUrl ? (
                    <img
                      src={imagePreviewUrl}
                      alt="Preview"
                      className="preview-img"
                      onError={() => setImagePreviewUrl('')}
                    />
                  ) : (
                    <div className="preview-fallback">
                      <Image size={24} />
                      <span>No image preview available</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="form-group">
                <label>Description / Biography</label>
                <div className="textarea-with-icon">
                  <BookOpen size={14} />
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleFormChange}
                    placeholder="Provide a short background or vision note..."
                    rows={3}
                  />
                </div>
              </div>

              <span className="form-section-title">PROFESSIONAL LINKS</span>
              <div className="form-double-row">
                <div className="form-group">
                  <label>GitHub URL</label>
                  <div className="input-with-icon">
                    <Link size={14} />
                    <input
                      type="url"
                      name="github"
                      value={formData.github}
                      onChange={handleFormChange}
                      placeholder="https://github.com/..."
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>LinkedIn URL</label>
                  <div className="input-with-icon">
                    <Link size={14} />
                    <input
                      type="url"
                      name="linkedin"
                      value={formData.linkedin}
                      onChange={handleFormChange}
                      placeholder="https://linkedin.com/in/..."
                    />
                  </div>
                </div>
              </div>

              <div className="form-double-row">
                <div className="form-group">
                  <label>Portfolio Website</label>
                  <div className="input-with-icon">
                    <Link size={14} />
                    <input
                      type="url"
                      name="portfolio"
                      value={formData.portfolio}
                      onChange={handleFormChange}
                      placeholder="https://mywebsite.com"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Resume Document Link</label>
                  <div className="input-with-icon">
                    <Link size={14} />
                    <input
                      type="url"
                      name="resume"
                      value={formData.resume}
                      onChange={handleFormChange}
                      placeholder="https://drive.google.com/..."
                    />
                  </div>
                </div>
              </div>

              <div className="modal-actions">
                <button type="button" className="cancel-btn" onClick={() => setIsFormOpen(false)}>
                  Cancel
                </button>
                <button type="submit" className="save-btn">
                  Save Member Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Member Confirmation Modal */}
      {isDeleteOpen && (
        <div className="modal-wrapper" onClick={() => setIsDeleteOpen(false)}>
          <div className="modal-box delete-modal-box" onClick={(e) => e.stopPropagation()}>
            <div className="delete-modal-content">
              <AlertTriangle size={36} className="warn-icon" />
              <h3>Confirm Deletion</h3>
              <p>
                Are you sure you want to delete <strong>{memberToDelete?.name}</strong>?
                This action is permanent and will remove them from the club roster.
              </p>
            </div>

            <div className="modal-actions">
              <button className="cancel-btn" onClick={() => setIsDeleteOpen(false)}>
                Keep Member
              </button>
              <button className="confirm-delete-btn" onClick={handleConfirmDelete}>
                Delete Member
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Custom Toast Container */}
      <div className="toast-container">
        {toasts.map((toast) => (
          <div key={toast.id} className={`toast-card toast-${toast.type}`}>
            <Check size={16} />
            <span>{toast.message}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
