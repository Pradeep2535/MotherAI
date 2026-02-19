import React, { useState, useEffect } from 'react';
import UserNavbar from './Usernavbar';
import UserSidebar from './usersidebar';
import { Upload, FileText, Download, Trash2, Eye, Filter, Plus, X, Calendar, Search } from 'lucide-react';
import axios from 'axios';
import '../cssonly/reports.css';

const CATEGORIES = [
  { id: 'all', name: 'All Reports', icon: '📋' },
  { id: 'ultrasound', name: 'Ultrasound / Scan', icon: '📷' },
  { id: 'blood_test', name: 'Blood Test', icon: '🩸' },
  { id: 'urine_test', name: 'Urine Test', icon: '🧪' },
  { id: 'prescription', name: 'Prescription', icon: '💊' },
  { id: 'vaccination', name: 'Vaccination', icon: '💉' },
  { id: 'checkup', name: 'Check-up Report', icon: '📋' },
  { id: 'diet_plan', name: 'Diet Plan', icon: '🥗' },
  { id: 'other', name: 'Other', icon: '📄' }
];

const ReportsPage = () => {
  const [activeTab, setActiveTab] = useState('reports');
  const [user, setUser] = useState(null);
  const [pregnancyInfo, setPregnancyInfo] = useState(null);
  const [reports, setReports] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [stats, setStats] = useState({ total: 0, by_category: {} });

  // Upload form state
  const [uploadForm, setUploadForm] = useState({
    title: '',
    description: '',
    category: 'other',
    report_date: new Date().toISOString().split('T')[0],
    file: null
  });
  const [uploadPreview, setUploadPreview] = useState(null);
  const [isUploading, setIsUploading] = useState(false);

  useEffect(() => {
    const fetchUserAndPregnancy = async () => {
      const email = localStorage.getItem('userEmail');
      if (!email) return;
      
      try {
        const usersRes = await fetch('http://localhost:5000/users');
        const users = await usersRes.json();
        const u = users.find(u => u.email === email);
        setUser(u);
        
        if (u) {
          const pregRes = await fetch(`http://localhost:5000/user/dashboard?email=${encodeURIComponent(u.email)}`);
          const pregData = await pregRes.json();
          if (pregData && pregData.pregnancy) setPregnancyInfo(pregData.pregnancy);
          
          // Fetch reports
          fetchReports(u.patient_id);
          fetchStats(u.patient_id);
        }
      } catch (error) {
        console.error('Error fetching user data:', error);
      }
    };
    fetchUserAndPregnancy();
  }, []);

  const fetchReports = async (userId, category = 'all') => {
    try {
      setIsLoading(true);
      const response = await axios.get(`http://localhost:5000/api/reports`, {
        params: { user_id: userId, category: category === 'all' ? '' : category }
      });
      setReports(response.data.reports || []);
    } catch (error) {
      console.error('Error fetching reports:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchStats = async (userId) => {
    try {
      const response = await axios.get(`http://localhost:5000/api/reports/stats`, {
        params: { user_id: userId }
      });
      setStats(response.data);
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    if (user) {
      fetchReports(user.patient_id, category);
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setUploadForm({ ...uploadForm, file });
      
      // Create preview for images
      if (file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = (e) => setUploadPreview(e.target.result);
        reader.readAsDataURL(file);
      } else {
        setUploadPreview(null);
      }
    }
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    
    if (!uploadForm.file) {
      alert('Please select a file');
      return;
    }
    
    if (!uploadForm.title.trim()) {
      alert('Please enter a title');
      return;
    }
    
    setIsUploading(true);
    
    try {
      const formData = new FormData();
      formData.append('file', uploadForm.file);
      formData.append('user_id', user.patient_id);
      formData.append('title', uploadForm.title);
      formData.append('description', uploadForm.description);
      formData.append('category', uploadForm.category);
      formData.append('report_date', uploadForm.report_date);
      
      await axios.post('http://localhost:5000/api/reports', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      
      // Reset form and refresh
      setUploadForm({
        title: '',
        description: '',
        category: 'other',
        report_date: new Date().toISOString().split('T')[0],
        file: null
      });
      setUploadPreview(null);
      setShowUploadModal(false);
      
      // Refresh reports
      fetchReports(user.patient_id, selectedCategory);
      fetchStats(user.patient_id);
      
      alert('Report uploaded successfully!');
    } catch (error) {
      console.error('Error uploading report:', error);
      alert('Failed to upload report. Please try again.');
    } finally {
      setIsUploading(false);
    }
  };

  const handleDownload = async (reportId) => {
    try {
      window.open(`http://localhost:5000/api/reports/${reportId}/download`, '_blank');
    } catch (error) {
      console.error('Error downloading report:', error);
    }
  };

  const handleView = (reportId) => {
    window.open(`http://localhost:5000/api/reports/${reportId}/view`, '_blank');
  };

  const handleDelete = async (reportId) => {
    if (!window.confirm('Are you sure you want to delete this report?')) {
      return;
    }
    
    try {
      await axios.delete(`http://localhost:5000/api/reports/${reportId}`);
      fetchReports(user.patient_id, selectedCategory);
      fetchStats(user.patient_id);
    } catch (error) {
      console.error('Error deleting report:', error);
      alert('Failed to delete report');
    }
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return 'N/A';
    return new Date(dateStr).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  };

  const formatFileSize = (bytes) => {
    if (!bytes) return 'N/A';
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  const getFileIcon = (fileType) => {
    if (!fileType) return '📄';
    if (fileType.includes('pdf')) return '📕';
    if (fileType.includes('image')) return '🖼️';
    if (fileType.includes('word') || fileType.includes('doc')) return '📘';
    if (fileType.includes('excel') || fileType.includes('spreadsheet')) return '📗';
    return '📄';
  };

  const filteredReports = reports.filter(report =>
    report.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    report.description?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Calculate pregnancy week
  function getPregnancyWeek(lmc) {
    if (!lmc) return null;
    const lmcDate = new Date(lmc);
    const now = new Date();
    const diff = now - lmcDate;
    const week = Math.floor(diff / (1000 * 60 * 60 * 24 * 7));
    return week > 0 ? week : 0;
  }
  
  let week = pregnancyInfo && pregnancyInfo.lmc ? getPregnancyWeek(pregnancyInfo.lmc) : null;
  let trimester = null;
  if (week !== null) {
    if (week < 13) trimester = '1st Trimester';
    else if (week < 27) trimester = '2nd Trimester';
    else trimester = '3rd Trimester';
  }

  return (
    <div className="reports-page">
      <UserNavbar user={user} />
      <div className="reports-layout">
        <UserSidebar activeTab={activeTab} setActiveTab={setActiveTab} lmc={pregnancyInfo?.lmc} week={week} trimester={trimester} />
        
        <main className="reports-main">
          {/* Header */}
          <div className="reports-header">
            <div className="header-left">
              <h1>📋 My Reports</h1>
              <p>Manage and organize your medical reports</p>
            </div>
            <button className="upload-btn" onClick={() => setShowUploadModal(true)}>
              <Plus size={20} />
              Upload Report
            </button>
          </div>

          {/* Stats */}
          <div className="reports-stats">
            <div className="stat-card total">
              <FileText size={24} />
              <div>
                <span className="stat-number">{stats.total}</span>
                <span className="stat-label">Total Reports</span>
              </div>
            </div>
            {Object.entries(stats.by_category || {}).slice(0, 4).map(([cat, count]) => {
              const category = CATEGORIES.find(c => c.id === cat);
              return (
                <div key={cat} className="stat-card">
                  <span className="stat-icon">{category?.icon || '📄'}</span>
                  <div>
                    <span className="stat-number">{count}</span>
                    <span className="stat-label">{category?.name || cat}</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Filters */}
          <div className="reports-filters">
            <div className="search-box">
              <Search size={18} />
              <input
                type="text"
                placeholder="Search reports..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="category-filters">
              {CATEGORIES.map(cat => (
                <button
                  key={cat.id}
                  className={`category-btn ${selectedCategory === cat.id ? 'active' : ''}`}
                  onClick={() => handleCategoryChange(cat.id)}
                >
                  <span>{cat.icon}</span>
                  <span>{cat.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Reports List */}
          <div className="reports-list">
            {isLoading ? (
              <div className="loading">Loading reports...</div>
            ) : filteredReports.length === 0 ? (
              <div className="empty-state">
                <FileText size={64} />
                <h3>No reports found</h3>
                <p>{selectedCategory === 'all' ? 'Upload your first report to get started' : 'No reports in this category'}</p>
                <button onClick={() => setShowUploadModal(true)}>
                  <Upload size={18} /> Upload Report
                </button>
              </div>
            ) : (
              <div className="reports-grid">
                {filteredReports.map(report => {
                  const category = CATEGORIES.find(c => c.id === report.category);
                  return (
                    <div key={report.id} className="report-card">
                      <div className="report-icon">
                        {getFileIcon(report.file_type)}
                      </div>
                      <div className="report-info">
                        <h3>{report.title}</h3>
                        {report.description && <p className="description">{report.description}</p>}
                        <div className="report-meta">
                          <span className="category-badge">
                            {category?.icon} {category?.name || report.category}
                          </span>
                          <span className="date">
                            <Calendar size={14} /> {formatDate(report.report_date)}
                          </span>
                          <span className="size">{formatFileSize(report.file_size)}</span>
                        </div>
                      </div>
                      <div className="report-actions">
                        <button className="action-btn view" onClick={() => handleView(report.id)} title="View">
                          <Eye size={18} />
                        </button>
                        <button className="action-btn download" onClick={() => handleDownload(report.id)} title="Download">
                          <Download size={18} />
                        </button>
                        <button className="action-btn delete" onClick={() => handleDelete(report.id)} title="Delete">
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </main>
      </div>

      {/* Upload Modal */}
      {showUploadModal && (
        <div className="modal-overlay" onClick={() => setShowUploadModal(false)}>
          <div className="upload-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>📤 Upload Report</h2>
              <button className="close-btn" onClick={() => setShowUploadModal(false)}>
                <X size={24} />
              </button>
            </div>
            
            <form onSubmit={handleUpload} className="upload-form">
              <div className="form-group">
                <label>Report Title *</label>
                <input
                  type="text"
                  placeholder="e.g., Blood Test - February 2026"
                  value={uploadForm.title}
                  onChange={(e) => setUploadForm({ ...uploadForm, title: e.target.value })}
                  required
                />
              </div>
              
              <div className="form-row">
                <div className="form-group">
                  <label>Category</label>
                  <select
                    value={uploadForm.category}
                    onChange={(e) => setUploadForm({ ...uploadForm, category: e.target.value })}
                  >
                    {CATEGORIES.filter(c => c.id !== 'all').map(cat => (
                      <option key={cat.id} value={cat.id}>{cat.icon} {cat.name}</option>
                    ))}
                  </select>
                </div>
                
                <div className="form-group">
                  <label>Report Date</label>
                  <input
                    type="date"
                    value={uploadForm.report_date}
                    onChange={(e) => setUploadForm({ ...uploadForm, report_date: e.target.value })}
                  />
                </div>
              </div>
              
              <div className="form-group">
                <label>Description (Optional)</label>
                <textarea
                  placeholder="Add notes about this report..."
                  value={uploadForm.description}
                  onChange={(e) => setUploadForm({ ...uploadForm, description: e.target.value })}
                  rows={2}
                />
              </div>
              
              <div className="form-group">
                <label>Select File *</label>
                <div className="file-upload-area">
                  <input
                    type="file"
                    accept=".pdf,.png,.jpg,.jpeg,.gif,.doc,.docx,.xls,.xlsx"
                    onChange={handleFileChange}
                    id="file-input"
                  />
                  <label htmlFor="file-input" className="file-label">
                    <Upload size={32} />
                    <span>Click to select or drag & drop</span>
                    <span className="file-types">PDF, Images, DOC, XLS</span>
                  </label>
                  {uploadForm.file && (
                    <div className="file-preview">
                      {uploadPreview ? (
                        <img src={uploadPreview} alt="Preview" />
                      ) : (
                        <span className="file-icon">{getFileIcon(uploadForm.file.type)}</span>
                      )}
                      <div className="file-info">
                        <span className="file-name">{uploadForm.file.name}</span>
                        <span className="file-size">{formatFileSize(uploadForm.file.size)}</span>
                      </div>
                      <button type="button" onClick={() => {
                        setUploadForm({ ...uploadForm, file: null });
                        setUploadPreview(null);
                      }}>
                        <X size={16} />
                      </button>
                    </div>
                  )}
                </div>
              </div>
              
              <div className="form-actions">
                <button type="button" className="cancel-btn" onClick={() => setShowUploadModal(false)}>
                  Cancel
                </button>
                <button type="submit" className="submit-btn" disabled={isUploading}>
                  {isUploading ? 'Uploading...' : 'Upload Report'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ReportsPage; 