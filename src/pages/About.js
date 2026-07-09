import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaEnvelope, FaMapMarkerAlt, FaPhoneAlt, FaGraduationCap, FaGoogle, FaLinkedin, FaUserTie, FaHistory, FaGlobe } from 'react-icons/fa';
import './About.css';

// Import your profile image - adjust the path according to your project structure
import profileImage from '../assets/images/vk-profile.png';

const About = () => {
  const [profile] = useState({
    name: 'Prof. Vikrant Kaim',
    title: 'Assistant Professor',
    department: 'Centre for Applied Research in Electronics (CARE)',
    institution: 'Indian Institute of Technology Delhi (IIT Delhi)',
    email: 'vkaim@care.iitd.ac.in (official)  |  vikrant.kaim@gmail.com (personal)',
    address: '323-D, Block-III, Centre for Applied Research in Electronics, Indian Institute of Technology Delhi, Hauz Khas, New Delhi - 110016, INDIA',
    phone: '+91-11-26591983 (Off.)  |  +91-9910264115 (M)',
    bio: 'Vikrant Kaim is currently working as an Assistant Professor in the Centre for Applied Research in Electronics (CARE) at the Indian Institute of Technology Delhi (IIT Delhi), since Dec. 2024. In Dec. 2023, he joined the Department of Electronics and Communication Engineering as an Assistant Professor at the Faculty of Technology, University of Delhi, Delhi, India.',
    researchInterests: [
      'Retinal Implants',
      'Cardiac Implants',
      'Neural Implants',
      'Capsule Endoscopy',
      'Microwave Imaging',
      'Magnetic Field Stimulation',
      'Stimulating Electrodes',
      'In-Vitro, In-Vivo and Ex-Vivo Measurements'
    ],
    professionalMemberships: [
      'Reviewer, IEEE Transactions on Microwave Theory and Techniques (IEEE-MTT)',
      'Reviewer, IEEE Transactions on Biomedical Engineering (IEEE-TBME)',
      'Reviewer, IEEE Transactions on Antennas and Propagation (IEEE-TAP)',
      'Reviewer, IEEE Antennas and Wireless Propagation Letters (IEEE-AWPL)',
      'Reviewer, IETE Journal of Research (Taylor & Francis)',
      'Reviewer, Cell Reports Physical Science',
      'Reviewer, Scientific Reports, Nature'
    ],
    awards: [
      'Recipient of the prestigious CSIR Senior Research Fellowship (SRF), 2019',
      'Research on Electrically Small Intraocular Antenna for Retinal Prosthesis selected as featured article and front cover, IEEE Transactions on Biomedical Engineering, December issue, 2024',
      'Research on UWB Intraocular Antenna System for Retinal Prosthesis selected as featured article and front cover, IEEE Transactions on Biomedical Engineering, November issue, 2022',
      'Research on Multi-Channel Implantable Cubic MIMO Antenna System recognized among top accessed publications, IEEE Transactions on Antennas and Propagation, March 2021'
    ]
  });

  const [education] = useState([
    {
      _id: '1',
      degree: 'Ph.D.',
      institution: 'Jawaharlal Nehru University (JNU), New Delhi',
      year: '2022',
      field: 'Electronics and Communication'
    },
    {
      _id: '2',
      degree: 'M.Tech',
      institution: 'University of Delhi',
      year: '2016',
      field: 'Microwave Electronics'
    },
    {
      _id: '3',
      degree: 'B.Tech',
      institution: 'Guru Gobind Singh Indraprastha University',
      year: '2014',
      field: 'Electronics and Communication Engineering'
    }
  ]);

  const [loading] = useState(false);

  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  if (loading) {
    return (
      <div className="about-loading">
        <div className="loading-spinner"></div>
        <p>Loading Academic Profile...</p>
      </div>
    );
  }

  return (
    <div className="about">
      {/* Hero Section */}
      <section className="about-hero">
        <div className="section-container">
          <div className="about-content">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="about-image"
            >
              <div className="profile-image-container">
                <img 
                  src={profileImage} 
                  alt="Professor Vikrant Kaim"
                  className="profile-image loaded"
                />
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="about-text"
            >
              <h1>{profile?.name || 'Prof. Vikrant Kaim'}</h1>
              <h2>{profile?.title || 'Assistant Professor'}</h2>
              
              <div className="contact-info-mini">
                <div className="contact-item">
                  <FaEnvelope className="contact-icon" />
                  <span>{profile?.email || 'vkaim@care.iitd.ac.in'}</span>
                </div>

                <div className="contact-item">
                  <FaMapMarkerAlt className="contact-icon" />
                  <span>{profile?.address || '323-D, Block-III, Centre for Applied Research in Electronics, IIT Delhi, Hauz Khas, New Delhi - 110016'}</span>
                </div>

                <div className="contact-item">
                  <FaPhoneAlt className="contact-icon" />
                  <span>{profile?.phone}</span>
                </div>
              </div>
              <p className="department">{profile?.department || 'Centre for Applied Research in Electronics (CARE)'}</p>
              <p className="institution">{profile?.institution || 'Indian Institute of Technology Delhi'}</p>

              <div className="social-links">
                <a href="https://care.iitd.ac.in/" className="social-link">
                  <FaGlobe /> CARE, IIT Delhi
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
      {/* Bio Section */}
      <section className="about-bio">
        <div className="section-container">
          <div className="section-header">
            <h2 className="section-title">Academic Profile</h2>
           <p className="section-subtitle">
  Assistant Professor at the Centre for Applied Research in Electronics (CARE), IIT Delhi, with expertise in RF & microwave engineering, applied electromagnetics, and antennas for wireless biomedical devices
</p>
         </div>
          <div className="bio-content">
            <p>Vikrant Kaim is currently working as an Assistant Professor in the Centre for Applied Research in Electronics (CARE) at the Indian Institute of Technology Delhi (IIT Delhi), since Dec. 2024. In Dec. 2023, he joined the Department of Electronics and Communication Engineering as an Assistant Professor at the Faculty of Technology, University of Delhi, Delhi, India.</p>

            <p>He was a Postdoctoral Fellow with the Department of Electrical and Computer Engineering, University of Alberta, Edmonton, Canada, from Jan. to Dec. 2023. He earned his Ph.D. (Electronics and Communication, 2022), M.Tech (Microwave Electronics, 2016), and B.Tech (Electronics and Communication Engineering, 2014) from Jawaharlal Nehru University, University of Delhi, and Guru Gobind Singh Indraprastha University, respectively.</p>

            <p>His research interests include RF & microwave engineering, applied electromagnetics, and antennas with a focus on bio-electromagnetics and wireless biomedical devices — implantables, ingestibles, and injectibles. His work spans retinal, cardiac, and neural implants, capsule endoscopy, microwave imaging, magnetic field stimulation, stimulating electrodes, and in-vitro, in-vivo and ex-vivo measurements.</p>

            <p>Dr. Kaim's research contributions include publications in high-impact IEEE journals such as IEEE Transactions on Biomedical Engineering and IEEE Transactions on Antennas and Propagation, as well as Scientific Reports (Nature). His work on intraocular antennas for retinal prosthesis has twice been selected as a featured article and front cover by the editorial board of IEEE Transactions on Biomedical Engineering.</p>

            <p>Dr. Kaim has been a recipient of the prestigious CSIR Senior Research Fellowship in 2019, and continues to actively contribute as a reviewer for several leading IEEE and Nature-portfolio journals.</p>
          </div>
        </div>
      </section>

      {/* Career Highlights */}
      <section className="career-highlights">
        <div className="section-container">
          <div className="section-header">
            <h2 className="section-title">Career Highlights</h2>
          </div>
          <div className="highlights-grid">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="highlight-card"
            >
              <FaUserTie className="highlight-icon" />
              <h3>Assistant Professor</h3>
              <p>Centre for Applied Research in Electronics (CARE)<br />Indian Institute of Technology Delhi</p>
              <span className="highlight-year">Dec 2024 - Present</span>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="highlight-card"
            >
              <FaUserTie className="highlight-icon" />
              <h3>Assistant Professor</h3>
              <p>Department of Electronics and Communication Engineering<br />Faculty of Technology, University of Delhi</p>
              <span className="highlight-year">Dec 2023 - Dec 2024</span>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="highlight-card"
            >
              <FaGlobe className="highlight-icon" />
              <h3>Postdoctoral Fellow</h3>
              <p>Department of Electrical and Computer Engineering<br />University of Alberta, Edmonton, Canada</p>
              <span className="highlight-year">Jan 2023 - Dec 2023</span>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="highlight-card"
            >
              <FaGraduationCap className="highlight-icon" />
              <h3>Research Excellence</h3>
              <p>18 Journal Publications & 9 Conference Papers<br />IEEE, Nature & Elsevier Peer-Reviewed Venues</p>
              <span className="highlight-year">2016 - Present</span>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Research Interests */}
      {profile?.researchInterests && profile.researchInterests.length > 0 && (
        <section className="research-interests">
          <div className="section-container">
            <div className="section-header">
              <h2 className="section-title">Research Specializations</h2>
              <p className="section-subtitle">Areas of academic expertise and scholarly focus</p>
            </div>
            <div className="interests-grid">
              {profile.researchInterests.map((interest, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  className="interest-card"
                >
                  <div className="interest-icon">
                    <FaGraduationCap />
                  </div>
                  <h3>{interest}</h3>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Education Section */}
      {education.length > 0 && (
        <section className="education-section">
          <div className="section-container">
            <div className="section-header">
              <h2 className="section-title">
                <FaGraduationCap /> Academic Qualifications
              </h2>
              <p className="section-subtitle">Educational background and academic achievements</p>
            </div>
            <div className="education-timeline">
              {education.map((edu, index) => (
                <motion.div
                  key={edu._id || index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="education-item"
                >
                  <div className="education-year">{edu.year}</div>
                  <div className="education-content">
                    <h3>{edu.degree}</h3>
                    <p className="education-institution">{edu.institution}</p>
                    {edu.field && <p className="education-field">{edu.field}</p>}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Administrative Roles */}
      {profile?.administrativeRoles && profile.administrativeRoles.length > 0 && (
        <section className="administrative-roles">
          <div className="section-container">
            <div className="section-header">
              <h2 className="section-title">Administrative Roles & Services</h2>
              <p className="section-subtitle">Professional service and academic leadership contributions</p>
            </div>
            <div className="roles-list">
              {profile.administrativeRoles.map((role, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="role-item"
                >
                  <div className="role-bullet">•</div>
                  <p>{role}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Professional Memberships */}
      {profile?.professionalMemberships && profile.professionalMemberships.length > 0 && (
        <section className="professional-memberships">
          <div className="section-container">
            <div className="section-header">
              <h2 className="section-title">Professional Services</h2>
              <p className="section-subtitle">Editorial and peer-review contributions to academic journals</p>
            </div>
            <div className="memberships-grid">
              {profile.professionalMemberships.map((membership, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  className="membership-card"
                >
                  <FaGraduationCap className="membership-icon" />
                  <p>{membership}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Honors & Awards */}
      {profile?.awards && profile.awards.length > 0 && (
        <section className="honors-awards">
          <div className="section-container">
            <div className="section-header">
              <h2 className="section-title">Honors & Awards</h2>
              <p className="section-subtitle">Academic recognition and excellence awards</p>
            </div>
            <div className="awards-list">
              {profile.awards.map((award, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="award-item"
                >
                  <div className="award-bullet">★</div>
                  <p>{award}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default About;