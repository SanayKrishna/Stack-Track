import { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

const API_BASE = 'http://127.0.0.1:8000/api/companies/';

function App() {
  const [companies, setCompanies] = useState([]);
  const [form, setForm] = useState({
    company_name: '',
    email_id: '',
    company_code: '',
    website: ''
  });
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState('');
  
  // Live Clock State
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    loadCompanies();
    // Clock Timer
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const loadCompanies = async () => {
    try {
      const res = await axios.get(API_BASE);
      setCompanies(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (form.company_name.length < 5) {
      setError("Validation Error: Company Name must be at least 5 characters.");
      return;
    }

    const payload = {
      ...form,
      company_code: form.company_code.trim() === '' ? null : form.company_code,
      website: form.website.trim() === '' ? null : form.website
    };

    try {
      if (editingId) {
        await axios.put(`${API_BASE}${editingId}/`, payload);
      } else {
        await axios.post(API_BASE, payload);
      }
      setForm({ company_name: '', email_id: '', company_code: '', website: '' });
      setEditingId(null);
      loadCompanies();
    } catch (err) {
      if (err.response && err.response.data) {
        const msgs = Object.values(err.response.data).flat().join(' ');
        setError(msgs);
      } else {
        setError("Network Error: Backend is not reachable.");
      }
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Permanently delete this record?")) return;
    try {
      await axios.delete(`${API_BASE}${id}/`);
      loadCompanies();
    } catch (err) {
      console.error(err);
    }
  };

  const handleEdit = (item) => {
    setForm({
      company_name: item.company_name,
      email_id: item.email_id,
      company_code: item.company_code || '',
      website: item.website || ''
    });
    setEditingId(item.id);
    setError('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Stats Calculations
  const totalRecs = companies.length;
  const lastEntry = companies.length > 0 
    ? new Date(companies[0].created_time).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})
    : '--:--';

  return (
    <div className="app-wrapper">
      
      {/* 1. TOP NAVBAR */}
      <header className="top-nav">
        <div className="brand-wrapper">
          {/* ANIMATED PULSE LOGO */}
          <div className="logo-pulse">
            <div className="bar"></div>
            <div className="bar"></div>
            <div className="bar"></div>
            <div className="bar"></div>
          </div>
          <div className="logo-text">Stack Track</div>
        </div>

        {/* LIVE CLOCK */}
        <div className="live-clock">
          <div className="live-dot"></div>
          {time.toLocaleTimeString()}
        </div>
      </header>

      <div className="dashboard-container">
        
        {/* 2. STATS ROW */}
        <div className="stats-row">
          <div className="stat-card">
            <span className="stat-label">Active Records</span>
            <span className="stat-value">{totalRecs}</span>
          </div>
          <div className="stat-card">
            <span className="stat-label">System Status</span>
            <span className="stat-value" style={{color:'#10b981'}}>Operational</span>
          </div>
          <div className="stat-card">
            <span className="stat-label">Last Activity</span>
            <span className="stat-value">{lastEntry}</span>
          </div>
        </div>

        {/* 3. MAIN GRID */}
        <div className="main-grid">
          
          {/* LEFT: DATA TABLE */}
          <div className="table-card">
            <div className="card-header">
              <h3>Registry Database</h3>
            </div>
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Entity Details</th>
                  <th>Communication</th>
                  <th>Ref Code</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {companies.length === 0 ? (
                  <tr>
                    <td colSpan="5" style={{textAlign:'center', padding:'3rem', color:'#94a3b8'}}>
                      System idle. Waiting for new data input...
                    </td>
                  </tr>
                ) : (
                  companies.map((item) => (
                    <tr key={item.id}>
                      <td style={{fontFamily:'var(--font-mono)', color:'#64748b'}}>#{item.id}</td>
                      <td>
                        <strong>{item.company_name}</strong>
                        <div style={{fontSize:'0.75rem', color:'#94a3b8', marginTop:'4px'}}>
                           Date: {new Date(item.created_time).toLocaleDateString()}
                        </div>
                      </td>
                      <td>
                        <div>{item.email_id}</div>
                        {item.website && <a href={item.website} target="_blank" rel="noreferrer" style={{fontSize:'0.75rem', color:'#3b82f6'}}>Visit Website</a>}
                      </td>
                      <td>
                        <span className="code-pill">{item.company_code || 'N/A'}</span>
                      </td>
                      <td>
                        <div className="action-row">
                          <button className="action-btn" onClick={() => handleEdit(item)}>Edit</button>
                          <button className="action-btn del" onClick={() => handleDelete(item.id)}>Delete</button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* RIGHT: FORM PANEL */}
          <div className="form-card">
            <div className="form-title">
                {editingId ? 'EDITING RECORD' : 'NEW DATA ENTRY'}
            </div>
            
            <form onSubmit={handleSubmit}>
              <div className="input-group">
                <label>Company Name *</label>
                <input 
                  name="company_name" 
                  value={form.company_name} 
                  onChange={handleChange} 
                  placeholder="Legal Entity Name" 
                  autoComplete="off"
                />
              </div>

              <div className="input-group">
                <label>Email Address *</label>
                <input 
                  type="email" 
                  name="email_id" 
                  value={form.email_id} 
                  onChange={handleChange} 
                  placeholder="authorized@domain.com" 
                  autoComplete="off"
                />
              </div>

              <div className="input-group">
                <label>Unique Code</label>
                <input 
                  name="company_code" 
                  value={form.company_code} 
                  onChange={handleChange} 
                  placeholder="Optional ID (e.g. STK-01)" 
                  autoComplete="off"
                />
              </div>

              <div className="input-group">
                <label>Website</label>
                <input 
                  type="url" 
                  name="website" 
                  value={form.website} 
                  onChange={handleChange} 
                  placeholder="https://" 
                  autoComplete="off"
                />
              </div>

              {error && <div className="error-alert">{error}</div>}

              <button type="submit" className="btn-primary">
                {editingId ? 'SAVE CHANGES' : 'SUBMIT RECORD'}
              </button>
              
              {editingId && (
                 <button 
                    type="button" 
                    onClick={() => {setEditingId(null); setForm({company_name:'', email_id:'', company_code:'', website:''});}}
                    style={{width:'100%', background:'transparent', border:'1px solid #e2e8f0', padding:'0.8rem', marginTop:'0.5rem', borderRadius:'8px', cursor:'pointer', color:'#64748b', fontWeight:'600'}}
                 >
                    CANCEL EDIT
                 </button>
              )}
            </form>
          </div>

        </div>
      </div>
    </div>
  );
}

export default App;