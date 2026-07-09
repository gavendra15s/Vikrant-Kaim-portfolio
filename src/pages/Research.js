import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaFlask, FaCalendar, FaUsers, FaCertificate } from 'react-icons/fa';
import './Research.css';

// Research data - Patents (using local data instead of backend API)
const researchData = [
  {
    _id: '1',
    title: 'An Ultra-Miniaturized Circular Shaped Triple Band Microstrip Antenna System for Intraocular Retinal Prosthesis and its Method Thereof',
    description: 'Patent covering a novel ultra-miniaturized, circular-shaped, triple-band microstrip antenna system designed for intraocular retinal prosthesis applications, along with its method of design and fabrication.',
    status: 'Granted',
    year: '2024',
    funding: 'Intellectual Property India — Patent No. 549033',
    duration: 'Date of Grant: 29 Aug. 2024',
    collaborators: ['V. Kaim', 'S. Modak', 'A. M. Zaidi', 'B. K. Kanaujia', 'D. Agarwal'],
    keywords: ['Retinal Prosthesis', 'Intraocular Antenna', 'Triple Band', 'Microstrip Antenna']
  },
  {
    _id: '2',
    title: 'A Textile Material Based Wideband MIMO Antenna',
    description: 'Patent describing the design of a wideband MIMO antenna system realized on textile material, intended for wearable and body-worn wireless communication applications.',
    status: 'Granted',
    year: '2023',
    funding: 'Intellectual Property India — Patent No. 433031',
    duration: 'Date of Grant: 29 May 2023',
    collaborators: ['H. Singh', 'B. K. Kanaujia', 'V. Kaim', 'S. Kumar', 'K. Srivastava', 'N. Verma'],
    keywords: ['Wearable Antenna', 'Textile Antenna', 'MIMO', 'Wideband']
  },
  {
    _id: '3',
    title: 'Electrically Small Circularly Polarized UWB Intraocular Antenna System for Retinal Prosthesis',
    description: 'Patent covering an electrically small, circularly polarized, ultra-wideband (UWB) intraocular antenna system developed for retinal prosthesis applications, enabling reliable wireless biotelemetry.',
    status: 'Granted',
    year: '2023',
    funding: 'Intellectual Property India — Patent No. 430696',
    duration: 'Date of Grant: 01 May 2023',
    collaborators: ['V. Kaim', 'B. K. Kanaujia', 'H. Singh', 'K. Srivastava', 'S. Kumar', 'R. Gupta', 'S. Ahlawat'],
    keywords: ['Retinal Prosthesis', 'UWB Antenna', 'Circular Polarization', 'Intraocular Antenna']
  }
];

const Research = () => {
  const [research] = useState(researchData);

  const statusColors = {
    'Granted': '#28a745',
    'Ongoing': '#0066cc',
    'Filed': '#ffc107'
  };

  return (
    <div className="research">
      <section className="research-hero">
        <div className="section-container">
          <h1 className="page-title">Research & Patents</h1>
          <p className="page-subtitle">
  Applied electromagnetics with a focus on bio-electromagnetics and wireless biomedical devices for implantable, ingestible, and injectible applications
</p>
        </div>
      </section>

      <section className="research-content">
        <div className="section-container">
          <div className="section-header">
            <h2 className="section-title">Research Interests</h2>
            <p className="section-subtitle">Areas of active research and technical expertise</p>
          </div>
          <div className="research-keywords" style={{ justifyContent: 'center', marginBottom: '4rem' }}>
            {['Retinal Implants', 'Cardiac Implants', 'Neural Implants', 'Capsule Endoscopy', 'Microwave Imaging', 'Magnetic Field Stimulation', 'Stimulating Electrodes', 'In-Vitro, In-Vivo and Ex-Vivo Measurements'].map((kw, i) => (
              <span key={i} className="keyword-tag">{kw}</span>
            ))}
          </div>

          <div className="section-header">
            <h2 className="section-title">Patents</h2>
            <p className="section-subtitle">Granted patents arising from research on implantable and wearable antenna systems</p>
          </div>
          {research.length === 0 ? (
            <div className="no-research">
              <FaFlask size={60} />
              <p>No patents found. Check back later!</p>
            </div>
          ) : (
            <div className="research-grid">
              {research.map((project, index) => (
                <motion.div
                  key={project._id || index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="research-card"
                >
                  <div className="research-header">
                    <div 
                      className="status-badge"
                      style={{ backgroundColor: statusColors[project.status] }}
                    >
                      {project.status} • {project.year}
                    </div>
                    <h3>{project.title}</h3>
                  </div>

                  <p className="research-description">{project.description}</p>

                  <div className="research-details">
                    {project.funding && (
                      <div className="detail-item">
                        <FaCertificate /> <span>{project.funding}</span>
                      </div>
                    )}
                    {project.duration && (
                      <div className="detail-item">
                        <FaCalendar /> <span>{project.duration}</span>
                      </div>
                    )}
                    {project.collaborators && project.collaborators.length > 0 && (
                      <div className="detail-item">
                        <FaUsers /> <span>{project.collaborators.join(', ')}</span>
                      </div>
                    )}
                  </div>

                  {project.keywords && project.keywords.length > 0 && (
                    <div className="research-keywords">
                      {project.keywords.map((keyword, idx) => (
                        <span key={idx} className="keyword-tag">{keyword}</span>
                      ))}
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Research;
