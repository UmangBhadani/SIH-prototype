import React, { useState, useRef } from 'react';
import { Upload, FileText, Filter } from 'lucide-react';

function App() {
  const [documents, setDocuments] = useState([]);
  const [selectedDepartment, setSelectedDepartment] = useState('All');
  const fileInputRef = useRef(null);

  const dummyData = [
    {
      title: "Safety Circular - Depot Helmets",
      department: "Safety",
      summary: [
        "All depot workers must wear helmets starting Oct 15.",
        "Update training material with new safety rules."
      ],
      pdfLink: "dummy_safety.pdf"
    },
    {
      title: "Invoice Payment - Vendor ABC",
      department: "Finance",
      summary: [
        "Vendor ABC invoice #1234 due for payment by Sept 25.",
        "Verify invoice details against purchase order."
      ],
      pdfLink: "dummy_invoice.pdf"
    },
    {
      title: "Refresher Training - Station Staff",
      department: "HR",
      summary: [
        "Refresher training scheduled for all station staff by Oct 10.",
        "Notify staff via email."
      ],
      pdfLink: "dummy_training.pdf"
    },
    {
      title: "Design Update - Rolling Stock",
      department: "Engineering",
      summary: [
        "New rolling stock design modification approved.",
        "Update maintenance manuals."
      ],
      pdfLink: "dummy_design.pdf"
    },
    {
      title: "Budget Allocation Q4",
      department: "Finance",
      summary: [
        "Q4 budget approved for operational expenses.",
        "Monitor expenditure against allocation."
      ],
      pdfLink: "dummy_budget.pdf"
    },
    {
      title: "Equipment Maintenance Schedule",
      department: "Engineering",
      summary: [
        "Monthly maintenance schedule for all equipment.",
        "Schedule downtime during off-peak hours."
      ],
      pdfLink: "dummy_maintenance.pdf"
    },
    {
      title: "Staff Performance Review",
      department: "HR",
      summary: [
        "Annual performance reviews due by month end.",
        "Submit completed forms to HR department."
      ],
      pdfLink: "dummy_performance.pdf"
    },
    {
      title: "Emergency Response Protocol",
      department: "Safety",
      summary: [
        "Updated emergency procedures for all stations.",
        "Conduct drill exercises monthly."
      ],
      pdfLink: "dummy_emergency.pdf"
    }
  ];

  const departments = ['All', 'Safety', 'Finance', 'HR', 'Engineering'];

  const handleFileUpload = (event) => {
    const files = Array.from(event.target.files);
    
    files.forEach(() => {
      const randomDoc = dummyData[Math.floor(Math.random() * dummyData.length)];
      const newDoc = {
        id: Date.now() + Math.random(),
        ...randomDoc
      };
      setDocuments(prev => [newDoc, ...prev]);
    });
    
    fileInputRef.current.value = '';
  };

  const filteredDocuments = selectedDepartment === 'All' 
    ? documents 
    : documents.filter(doc => doc.department === selectedDepartment);

  const getDepartmentColor = (department) => {
    const colors = {
      'Safety': { bg: 'linear-gradient(135deg, #ef4444, #dc2626)', shadow: '0 4px 14px rgba(239, 68, 68, 0.3)' },
      'Finance': { bg: 'linear-gradient(135deg, #10b981, #059669)', shadow: '0 4px 14px rgba(16, 185, 129, 0.3)' },
      'HR': { bg: 'linear-gradient(135deg, #3b82f6, #2563eb)', shadow: '0 4px 14px rgba(59, 130, 246, 0.3)' },
      'Engineering': { bg: 'linear-gradient(135deg, #8b5cf6, #7c3aed)', shadow: '0 4px 14px rgba(139, 92, 246, 0.3)' }
    };
    return colors[department] || { bg: 'linear-gradient(135deg, #6b7280, #4b5563)', shadow: '0 4px 14px rgba(107, 114, 128, 0.3)' };
  };

  const styles = {
    container: {
      minHeight: '100vh',
      width: '100vw',
      background: 'linear-gradient(135deg, #dbeafe 0%, #ffffff 50%, #faf5ff 100%)',
      padding: '24px',
      fontFamily: 'system-ui, -apple-system, sans-serif',
      boxSizing: 'border-box',
      margin: 0,
      overflow: 'hidden'
    },
    wrapper: {
      maxWidth: '1280px',
      margin: '0 auto'
    },
    header: {
      marginBottom: '40px',
      textAlign: 'center'
    },
    title: {
      fontSize: '48px',
      fontWeight: 'bold',
      background: 'linear-gradient(135deg, #2563eb, #8b5cf6)',
      WebkitBackgroundClip: 'text',
      backgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      marginBottom: '12px'
    },
    subtitle: {
      color: '#6b7280',
      fontSize: '18px'
    },
    uploadSection: {
      background: 'rgba(255, 255, 255, 0.8)',
      backdropFilter: 'blur(10px)',
      borderRadius: '16px',
      boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)',
      border: '1px solid rgba(255, 255, 255, 0.2)',
      padding: '32px',
      marginBottom: '32px'
    },
    uploadControls: {
      display: 'flex',
      flexDirection: window.innerWidth < 768 ? 'column' : 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: '24px'
    },
    leftControls: {
      display: 'flex',
      flexDirection: window.innerWidth < 640 ? 'column' : 'row',
      alignItems: 'center',
      gap: '16px'
    },
    uploadButton: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '12px',
      background: 'linear-gradient(135deg, #2563eb, #1d4ed8)',
      color: 'white',
      padding: '12px 24px',
      borderRadius: '12px',
      border: 'none',
      fontSize: '16px',
      fontWeight: '500',
      cursor: 'pointer',
      boxShadow: '0 4px 14px rgba(37, 99, 235, 0.4)',
      transition: 'all 0.2s ease',
      transform: 'translateY(0)'
    },
    uploadButtonHover: {
      background: 'linear-gradient(135deg, #1d4ed8, #1e40af)',
      transform: 'translateY(-2px)',
      boxShadow: '0 8px 25px rgba(37, 99, 235, 0.5)'
    },
    counter: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      background: '#f3f4f6',
      padding: '8px 16px',
      borderRadius: '8px'
    },
    filterSection: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      background: '#f9fafb',
      padding: '12px',
      borderRadius: '12px',
      border: '1px solid #e5e7eb'
    },
    select: {
      background: 'white',
      border: '1px solid #d1d5db',
      borderRadius: '8px',
      padding: '8px 16px',
      fontSize: '14px',
      fontWeight: '500',
      color: '#374151',
      minWidth: '140px',
      cursor: 'pointer'
    },
    emptyState: {
      background: 'rgba(255, 255, 255, 0.9)',
      backdropFilter: 'blur(10px)',
      borderRadius: '24px',
      boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1)',
      border: '1px solid rgba(255, 255, 255, 0.3)',
      padding: '64px',
      textAlign: 'center'
    },
    emptyIcon: {
      width: '80px',
      height: '80px',
      background: 'linear-gradient(135deg, #f3f4f6, #e5e7eb)',
      borderRadius: '50%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      margin: '0 auto 24px'
    },
    grid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
      gap: '32px'
    },
    card: {
      background: 'rgba(255, 255, 255, 0.9)',
      backdropFilter: 'blur(10px)',
      borderRadius: '16px',
      boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)',
      border: '1px solid rgba(255, 255, 255, 0.3)',
      overflow: 'hidden',
      transition: 'all 0.3s ease',
      transform: 'translateY(0)'
    },
    cardHover: {
      boxShadow: '0 20px 40px rgba(0, 0, 0, 0.15)',
      transform: 'translateY(-8px)'
    },
    cardContent: {
      padding: '28px'
    },
    cardHeader: {
      marginBottom: '20px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-start'
    },
    statusDot: {
      width: '12px',
      height: '12px',
      borderRadius: '50%',
      background: 'linear-gradient(135deg, #10b981, #059669)',
      boxShadow: '0 2px 8px rgba(16, 185, 129, 0.4)'
    },
    cardTitle: {
      fontWeight: 'bold',
      color: '#1f2937',
      marginBottom: '20px',
      fontSize: '18px',
      lineHeight: '1.4',
      transition: 'color 0.2s ease'
    },
    summaryList: {
      marginBottom: '24px'
    },
    summaryItem: {
      color: '#6b7280',
      fontSize: '14px',
      display: 'flex',
      alignItems: 'flex-start',
      marginBottom: '12px',
      lineHeight: '1.5'
    },
    bullet: {
      width: '8px',
      height: '8px',
      background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
      borderRadius: '50%',
      marginTop: '8px',
      marginRight: '12px',
      flexShrink: 0,
      boxShadow: '0 2px 4px rgba(59, 130, 246, 0.3)'
    },
    footer: {
      paddingTop: '20px',
      borderTop: '1px solid #f3f4f6'
    },
    pdfButton: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      color: '#2563eb',
      fontSize: '14px',
      fontWeight: 'bold',
      background: 'transparent',
      border: 'none',
      padding: '12px',
      borderRadius: '8px',
      cursor: 'pointer',
      width: '100%',
      justifyContent: 'center',
      transition: 'all 0.2s ease'
    },
    pdfButtonHover: {
      background: '#eff6ff',
      color: '#1d4ed8'
    },
    pdfLink: {
      fontSize: '12px',
      color: '#6b7280',
      background: '#f3f4f6',
      padding: '4px 8px',
      borderRadius: '4px'
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.wrapper}>
        {/* Header */}
        <div style={styles.header}>
          <h1 style={styles.title}>PDF Dashboard</h1>
          <p style={styles.subtitle}>Upload PDFs and manage documents by department</p>
        </div>

        {/* Upload Section */}
        <div style={styles.uploadSection}>
          <div style={styles.uploadControls}>
            <div style={styles.leftControls}>
              <input
                ref={fileInputRef}
                type="file"
                accept=".pdf"
                multiple
                onChange={handleFileUpload}
                style={{ display: 'none' }}
              />
              <button
                style={styles.uploadButton}
                onClick={() => fileInputRef.current?.click()}
                onMouseEnter={(e) => {
                  Object.assign(e.target.style, styles.uploadButtonHover);
                }}
                onMouseLeave={(e) => {
                  Object.assign(e.target.style, styles.uploadButton);
                }}
              >
                <Upload size={22} />
                Upload PDFs
              </button>
              <div style={styles.counter}>
                <FileText size={18} style={{ color: '#6b7280' }} />
                <span style={{ color: '#374151', fontWeight: '500' }}>
                  {documents.length} documents uploaded
                </span>
              </div>
            </div>

            <div style={styles.filterSection}>
              <Filter size={20} style={{ color: '#6b7280' }} />
              <span style={{ color: '#374151', fontWeight: '500', fontSize: '14px' }}>Filter:</span>
              <select
                style={styles.select}
                value={selectedDepartment}
                onChange={(e) => setSelectedDepartment(e.target.value)}
              >
                {departments.map(dept => (
                  <option key={dept} value={dept}>{dept}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Documents Grid */}
        {filteredDocuments.length === 0 ? (
          <div style={styles.emptyState}>
            <div style={styles.emptyIcon}>
              <FileText size={40} style={{ color: '#6b7280' }} />
            </div>
            <h3 style={{ fontSize: '24px', fontWeight: 'bold', color: '#1f2937', marginBottom: '12px' }}>
              {documents.length === 0 ? 'No documents uploaded' : 'No documents in this department'}
            </h3>
            <p style={{ color: '#6b7280', fontSize: '18px', maxWidth: '400px', margin: '0 auto' }}>
              {documents.length === 0 
                ? 'Upload your first PDF to get started with the dashboard'
                : 'Try selecting a different department from the filter'
              }
            </p>
          </div>
        ) : (
          <div style={styles.grid}>
            {filteredDocuments.map((doc) => {
              const departmentStyle = getDepartmentColor(doc.department);
              return (
                <div
                  key={doc.id}
                  style={styles.card}
                  onMouseEnter={(e) => {
                    Object.assign(e.currentTarget.style, styles.cardHover);
                    e.currentTarget.querySelector('.card-title').style.color = '#2563eb';
                  }}
                  onMouseLeave={(e) => {
                    Object.assign(e.currentTarget.style, styles.card);
                    e.currentTarget.querySelector('.card-title').style.color = '#1f2937';
                  }}
                >
                  <div style={styles.cardContent}>
                    <div style={styles.cardHeader}>
                      <span style={{
                        padding: '8px 16px',
                        fontSize: '14px',
                        fontWeight: 'bold',
                        borderRadius: '20px',
                        background: departmentStyle.bg,
                        color: 'white',
                        boxShadow: departmentStyle.shadow
                      }}>
                        {doc.department}
                      </span>
                      <div style={styles.statusDot}></div>
                    </div>

                    <h3 className="card-title" style={styles.cardTitle}>
                      {doc.title}
                    </h3>

                    <div style={styles.summaryList}>
                      {doc.summary.map((point, index) => (
                        <div key={index} style={styles.summaryItem}>
                          <span style={styles.bullet}></span>
                          {point}
                        </div>
                      ))}
                    </div>

                    <div style={styles.footer}>
                      <button
                        style={styles.pdfButton}
                        onMouseEnter={(e) => {
                          Object.assign(e.target.style, { ...styles.pdfButton, ...styles.pdfButtonHover });
                        }}
                        onMouseLeave={(e) => {
                          Object.assign(e.target.style, styles.pdfButton);
                        }}
                      >
                        <FileText size={18} />
                        <span>View PDF</span>
                        <span style={styles.pdfLink}>
                          {doc.pdfLink}
                        </span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;