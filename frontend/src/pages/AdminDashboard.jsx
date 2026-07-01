import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import './Admin.css';
import { FaTrash } from 'react-icons/fa';

const AdminDashboard = ({ portfolioData, onUpdate }) => {
  const [data, setData] = useState(portfolioData);
  const [messages, setMessages] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('adminToken');
    if (!token) {
      navigate('/admin/login');
    } else {
      fetchMessages();
    }
    if (portfolioData) {
      setData(portfolioData);
    }
  }, [navigate, portfolioData]);

  const fetchMessages = async () => {
    try {
      const token = localStorage.getItem('adminToken');
      const res = await axios.get('/api/contact', {
        headers: { 'x-auth-token': token }
      });
      setMessages(res.data);
    } catch (err) {
      console.error('Failed to fetch messages', err);
    }
  };

  const handleDeleteMessage = async (id) => {
    if (!window.confirm('Are you sure you want to delete this message?')) return;
    try {
      const token = localStorage.getItem('adminToken');
      await axios.delete(`/api/contact/${id}`, {
        headers: { 'x-auth-token': token }
      });
      setMessages(messages.filter(m => m._id !== id));
      toast.success('Message deleted');
    } catch (err) {
      toast.error('Failed to delete message');
    }
  };

  const handleSave = async () => {
    try {
      const token = localStorage.getItem('adminToken');
      await axios.put('/api/portfolio', data, {
        headers: {
          'x-auth-token': token
        }
      });
      toast.success('Portfolio updated successfully!');
      onUpdate();
    } catch (err) {
      toast.error('Failed to update portfolio');
      if (err.response?.status === 401) {
        navigate('/admin/login');
      }
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    navigate('/');
  };

  const updateProject = (index, field, value) => {
    const newProjects = [...data.projects];
    newProjects[index][field] = value;
    setData({...data, projects: newProjects});
  };

  const deleteProject = (index) => {
    const newProjects = [...data.projects];
    newProjects.splice(index, 1);
    setData({...data, projects: newProjects});
  };

  const addProject = () => {
    setData({
      ...data, 
      projects: [...data.projects, {
        title: 'New Project', 
        description: '', 
        technologies: [], 
        repoLink: '', 
        liveLink: ''
      }]
    });
  };

  if (!data) return <div className="admin-container" style={{color: '#fff'}}>Loading...</div>;

  return (
    <div className="admin-dashboard">
      <div className="admin-header glass">
        <h2>Admin Dashboard</h2>
        <div>
          <button onClick={() => navigate('/')} className="btn btn-outline" style={{marginRight: '1rem'}}>View Site</button>
          <button onClick={handleLogout} className="btn btn-primary">Logout</button>
        </div>
      </div>
      
      <div className="admin-grid">
        {/* Hero Section */}
        <div className="admin-card glass">
          <h3>Hero & Resume Links</h3>
          <div className="form-group">
            <label>Name</label>
            <input value={data.hero?.name || ''} onChange={e => setData({...data, hero: {...data.hero, name: e.target.value}})} className="admin-input" />
          </div>
          <div className="form-group">
            <label>Roles</label>
            <input value={data.hero?.roles || ''} onChange={e => setData({...data, hero: {...data.hero, roles: e.target.value}})} className="admin-input" />
          </div>
          <div className="form-group">
            <label>Subtitle</label>
            <textarea value={data.hero?.subtitle || ''} onChange={e => setData({...data, hero: {...data.hero, subtitle: e.target.value}})} className="admin-textarea" />
          </div>
          <div className="form-group">
            <label>Resume View Link</label>
            <input value={data.hero?.resumeViewLink || ''} onChange={e => setData({...data, hero: {...data.hero, resumeViewLink: e.target.value}})} className="admin-input" />
          </div>
          <div className="form-group">
            <label>Resume Download Link</label>
            <input value={data.hero?.resumeDownloadLink || ''} onChange={e => setData({...data, hero: {...data.hero, resumeDownloadLink: e.target.value}})} className="admin-input" />
          </div>
          <div className="form-group">
            <label>Resume Drive Link (Optional)</label>
            <input value={data.hero?.resumeDriveLink || ''} onChange={e => setData({...data, hero: {...data.hero, resumeDriveLink: e.target.value}})} className="admin-input" />
          </div>
          <div className="form-group">
            <label>Other Support Link (Optional)</label>
            <input value={data.hero?.otherSupportLink || ''} onChange={e => setData({...data, hero: {...data.hero, otherSupportLink: e.target.value}})} className="admin-input" />
          </div>
        </div>

        {/* About Section */}
        <div className="admin-card glass">
          <h3>About Section</h3>
          <div className="form-group">
            <label>Bio</label>
            <textarea value={data.about?.bio || ''} onChange={e => setData({...data, about: {...data.about, bio: e.target.value}})} className="admin-textarea" />
          </div>
          <div className="form-group">
            <label>Skills (comma separated)</label>
            <input 
              value={(data.about?.skills || []).join(', ')} 
              onChange={e => setData({...data, about: {...data.about, skills: e.target.value.split(',').map(s => s.trim())}})} 
              className="admin-input" 
            />
          </div>
        </div>

        {/* Contact & Social Section */}
        <div className="admin-card glass">
          <h3>Contact & Social</h3>
          <div className="form-group">
            <label>Contact Email</label>
            <input value={data.contactEmail || ''} onChange={e => setData({...data, contactEmail: e.target.value})} className="admin-input" />
          </div>
          <div className="form-group">
            <label>Github URL</label>
            <input value={data.socialLinks?.github || ''} onChange={e => setData({...data, socialLinks: {...data.socialLinks, github: e.target.value}})} className="admin-input" />
          </div>
          <div className="form-group">
            <label>LinkedIn URL</label>
            <input value={data.socialLinks?.linkedin || ''} onChange={e => setData({...data, socialLinks: {...data.socialLinks, linkedin: e.target.value}})} className="admin-input" />
          </div>
        </div>

        {/* Contact Messages Section */}
        <div className="admin-card glass">
          <h3>Recent Contact Messages</h3>
          {messages.length === 0 ? (
            <p style={{color: 'var(--text-secondary)'}}>No messages yet.</p>
          ) : (
            <div style={{display: 'flex', flexDirection: 'column', gap: '1rem'}}>
              {messages.map((msg) => (
                <div key={msg._id} style={{padding: '1rem', background: 'rgba(255,255,255,0.05)', borderRadius: '8px', position: 'relative'}}>
                  <button 
                    onClick={() => handleDeleteMessage(msg._id)}
                    style={{position: 'absolute', top: '10px', right: '10px', background: 'transparent', border: 'none', color: '#ff4444', cursor: 'pointer'}}
                  ><FaTrash /></button>
                  <h4 style={{marginBottom: '0.5rem'}}>{msg.name}</h4>
                  <a href={`mailto:${msg.email}?subject=Reply from Ganesh`} style={{color: 'var(--accent-color)', fontSize: '0.9rem'}}>{msg.email}</a>
                  <p style={{marginTop: '0.5rem', fontSize: '0.95rem'}}>{msg.message}</p>
                  <small style={{color: 'var(--text-secondary)', display: 'block', marginTop: '0.5rem'}}>
                    {new Date(msg.createdAt).toLocaleString()}
                  </small>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Projects Section */}
        <div className="admin-card glass" style={{ gridColumn: '1 / -1' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <h3>Projects Management</h3>
            <button onClick={addProject} className="btn btn-outline" style={{padding: '0.5rem 1rem'}}>+ Add Project</button>
          </div>
          
          <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '1.5rem'}}>
            {(data.projects || []).map((proj, idx) => (
              <div key={idx} style={{padding: '1.5rem', background: 'rgba(255,255,255,0.05)', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.1)'}}>
                <div className="form-group">
                  <label>Title</label>
                  <input value={proj.title || ''} onChange={e => updateProject(idx, 'title', e.target.value)} className="admin-input" />
                </div>
                <div className="form-group">
                  <label>Description</label>
                  <textarea value={proj.description || ''} onChange={e => updateProject(idx, 'description', e.target.value)} className="admin-textarea" style={{minHeight: '80px'}} />
                </div>
                <div className="form-group">
                  <label>Technologies (comma separated)</label>
                  <input 
                    value={(proj.technologies || []).join(', ')} 
                    onChange={e => updateProject(idx, 'technologies', e.target.value.split(',').map(s => s.trim()))} 
                    className="admin-input" 
                  />
                </div>
                <div className="form-group">
                  <label>Github Repo Link</label>
                  <input value={proj.repoLink || ''} onChange={e => updateProject(idx, 'repoLink', e.target.value)} className="admin-input" />
                </div>
                <div className="form-group">
                  <label>Live Link (Optional)</label>
                  <input value={proj.liveLink || ''} onChange={e => updateProject(idx, 'liveLink', e.target.value)} className="admin-input" />
                </div>
                <button onClick={() => deleteProject(idx)} className="btn btn-outline" style={{width: '100%', borderColor: '#ff4444', color: '#ff4444'}}>Delete Project</button>
              </div>
            ))}
          </div>
        </div>

      </div>

      <div className="admin-actions">
        <button onClick={handleSave} className="btn btn-primary save-btn">Save All Changes</button>
      </div>
    </div>
  );
};

export default AdminDashboard;
