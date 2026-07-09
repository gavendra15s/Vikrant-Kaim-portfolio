import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaFileAlt, FaExternalLinkAlt, FaFilter, FaBook } from 'react-icons/fa';
import './Publications.css';

// Publications data - using local data instead of backend API
const publicationsData = [
  { _id: '1', title: 'Advances in Antenna Design Through Characteristic Modes: A Review of Simulation Techniques and Development', type: 'Journal', authors: 'S. Modak, V. Kaim, T. Khan, B. K. Kanaujia, S. R. Rengarajan, A. A. Kishk, Y. M. M. Antar', journal: 'Frequenz (De Gruyter)', year: 2025, volume: '', pages: '', doi: '', authorship: 'Multi-Author', note: 'Accepted' },
  { _id: '2', title: 'Design of Electrically Small Intraocular Antenna for Retinal Prosthesis System and Its Validation', type: 'Journal', authors: 'S. Modak, V. Kaim*, A. M. Zaidi, B. K. Kanaujia, K. Rambabu', journal: 'IEEE Transactions on Biomedical Engineering', year: 2024, volume: '71(12)', pages: '3402-3412', doi: '10.1109/TBME.2024.3424199', authorship: 'Multi-Author', note: 'Featured article & front cover, December 2024 issue' },
  { _id: '3', title: 'Novel Strategies for Efficient Computational Electromagnetic (CEM) Simulation of Microstrip Circuits, Antennas, Arrays and Metamaterials — Part-I: Introduction, Layered Medium Green\u2019s Function, Equivalent Medium Approach', type: 'Journal', authors: 'Raj Mittra, O. Ozgun, V. Kaim, A. Nasri, P. Chaudhary, R. K. Arya', journal: 'The Applied Computational Electromagnetics Society (ACES) Journal', year: 2024, volume: '', pages: '', doi: '', authorship: 'Multi-Author', note: 'Accepted with revision' },
  { _id: '4', title: 'Gaussian Pulse Generator Design Techniques for UWB Systems', type: 'Journal', authors: 'A. M. Zaidi, R. Feghhi, K. Rambabu, V. Kaim, B. K. Kanaujia, D. Sharma, S. Ahlawat, S. R. Rengarajan', journal: 'IEEE Microwave Magazine', year: 2024, volume: '', pages: '', doi: '', authorship: 'Multi-Author', note: 'Accepted' },
  { _id: '5', title: 'Conformal Wideband Two-Port MIMO Ingestible Capsule Antenna System for Multichannel Communication in Biotelemetry', type: 'Journal', authors: 'L. Harlan, V. Kaim, S. Kumar, M. Susila, S. K. Palaniswamy, B. K. Kanaujia', journal: 'AEU International Journal of Electronics and Communication (Elsevier)', year: 2024, volume: '178', pages: '1-12', doi: '10.1016/j.aeue.2024.155305', authorship: 'Multi-Author' },
  { _id: '6', title: 'Design and Performance Measurement of Worn-on-Body Instrumental Ultra-Miniaturized UWB Wearable Patch for e-Health Monitoring', type: 'Journal', authors: 'S. Modak, V. Kaim, T. Khan, B. K. Kanaujia, L. Matekovits, K. Rambabu', journal: 'IEEE Access', year: 2024, volume: '12', pages: '25719-25730', doi: '10.1109/ACCESS.2024.3365938', authorship: 'Multi-Author' },
  { _id: '7', title: 'Design Techniques for Passive Planar Reconfigurable Radio Frequency Circuits', type: 'Journal', authors: 'A. M. Zaidi, B. K. Kanaujia, J. Kishor, S. S. Singhwal, V. Kaim, A. Kumar, K. Rambabu, S. R. Rengarajan', journal: 'IEEE Microwave Magazine', year: 2024, volume: '25(9)', pages: '29-42', doi: '10.1109/MMM.2024.3412448', authorship: 'Multi-Author' },
  { _id: '8', title: 'Design and Validation of Loop-based Ultraminiature Low-Profile Ultrawideband Capsule Antenna inside Wistar Rat', type: 'Journal', authors: 'R. N. Tiwari, D. Sharma, P. Singh, V. Kaim, T. Khan, B. K. Kanaujia', journal: 'IEEE Transactions on Antennas and Propagation', year: 2023, volume: '71(10)', pages: '8326-8331', doi: '10.1109/TAP.2023.3301952', authorship: 'Multi-Author' },
  { _id: '9', title: 'Semi-Flexible Diversified Circularly Polarized Broadband Millimeter-Wave MIMO Antenna for Wearable Biotechnologies', type: 'Journal', authors: 'R. N. Tiwari, V. Kaim, P. Singh, T. Khan, B. K. Kanaujia', journal: 'IEEE Transactions on Antennas and Propagation', year: 2023, volume: '71(5)', pages: '3968-3982', doi: '10.1109/TAP.2023.3255507', authorship: 'Multi-Author' },
  { _id: '10', title: 'Multi-Channel Implantable Cubic Rectenna MIMO System with CP Diversity in Orthogonal Space for Enhanced Wireless Power Transfer in Biotelemetry', type: 'Journal', authors: 'V. Kaim, N. Singh, B. K. Kanaujia, L. Matekovits, K. P. Esselle, K. Rambabu', journal: 'IEEE Transactions on Antennas and Propagation', year: 2023, volume: '71(1)', pages: '200-214', doi: '10.1109/TAP.2022.3222695', authorship: 'Multi-Author' },
  { _id: '11', title: 'Design and Performance Measurement of Implantable Differential Antenna System for Wireless Biomedical Instrumentation Applications', type: 'Journal', authors: 'S. Ahlawat, V. Kaim, B. K. Kanaujia, N. Singh, K. Rambabu, S. P. Singh, Aime Lay-Ekuakille', journal: 'IEEE Transactions on Instrumentation and Measurement', year: 2022, volume: '71', pages: '1-10', doi: '10.1109/TIM.2022.31856225', authorship: 'Multi-Author' },
  { _id: '12', title: 'Electrically Small Circularly Polarized UWB Intraocular Antenna System for Retinal Prosthesis', type: 'Journal', authors: 'V. Kaim, B. K. Kanaujia, S. Kumar, H. C. Choi, K. W. Kim, K. Rambabu', journal: 'IEEE Transactions on Biomedical Engineering', year: 2022, volume: '69(11)', pages: '3504-3515', doi: '10.1109/TBME.2022.3171842', authorship: 'Multi-Author', note: 'Featured article & front cover, November 2022 issue' },
  { _id: '13', title: 'Design and Implementation of Compact Dual-Band Circularly Polarized Conformal Antenna for Leadless Cardiac Pacemaker System', type: 'Journal', authors: 'D. Sharma, B. K. Kanaujia, V. Kaim, R. Mittra, R. K. Arya, L. Matekovits', journal: 'Scientific Reports, Nature', year: 2022, volume: '12', pages: '1-17', doi: '10.1038/s41598-022-06904-2', authorship: 'Multi-Author' },
  { _id: '14', title: 'A Triple Band Circularly Polarized Antenna for Leadless Cardiac Transcatheter Pacing System', type: 'Journal', authors: 'D. Sharma, V. Kaim, B. K. Kanaujia, N. Singh, S. Kumar, K. Rambabu', journal: 'IEEE Transactions on Antennas and Propagation', year: 2022, volume: '70(6)', pages: '4287-4298', doi: '10.1109/TAP.2022.3145461', authorship: 'Multi-Author' },
  { _id: '15', title: 'Quadrilateral Spatial Diversity Circularly Polarized MIMO Cubic Implantable Antenna System for Biotelemetry', type: 'Journal', authors: 'V. Kaim, B. K. Kanaujia, K. Rambabu', journal: 'IEEE Transactions on Antennas and Propagation', year: 2021, volume: '69(3)', pages: '1260-1272', doi: '10.1109/TAP.2020.3016483', authorship: 'Multi-Author', note: 'Top accessed publication, March 2021' },
  { _id: '16', title: 'Ultra-Miniature Circularly Polarized CPW-Fed Implantable Antenna Design and its Validation for Biotelemetry Applications', type: 'Journal', authors: 'V. Kaim, B. K. Kanaujia, S. Kumar, H. C. Choi, K. W. Kim, K. Rambabu', journal: 'Scientific Reports, Nature', year: 2020, volume: '10(1)', pages: '1-16', doi: '10.1038/s41598-020-63780-4', authorship: 'Multi-Author' },
  { _id: '17', title: 'Design of a miniaturised broadband 3 x 3 mm antenna for intraocular retinal prosthesis application', type: 'Journal', authors: 'V. Kaim, B. K. Kanaujia, K. Rambabu', journal: 'Electronics Letters, IET', year: 2018, volume: '54(20)', pages: '1150-1152', doi: '10.1049/el.2018.5772', authorship: 'Multi-Author' },
  { _id: '18', title: 'Flower Shaped Slotted Microstrip Patch Antenna for Circular Polarization', type: 'Journal', authors: 'V. Kaim, A. Birwal, R. K. Jaiswal, K. R. Ranjan, K. Patel', journal: 'IOSR Journal of Electrical and Electronics Engineering (IOSR-JEEE)', year: 2016, volume: '11(1-1)', pages: '85-90', doi: '10.9790/1676-11118590', authorship: 'Multi-Author' },

  { _id: '19', title: 'Antenna Design using Artificial Intelligence', type: 'Conference', authors: 'Raj Mittra, R. K. Arya, V. Kaim, P. Chaudhary, S. Nair', journal: '2025 IEEE International Symposium on Antennas and Propagation and North American Radio Science Meeting, Ottawa, Canada', year: 2025, pages: '', authorship: 'Multi-Author' },
  { _id: '20', title: 'Enhancing the 5G Network Systems in Indoor Environments', type: 'Conference', authors: 'Raj Mittra, P. Chaudhary, V. Kaim, R. K. Arya', journal: '2025 IEEE International Symposium on Antennas and Propagation and North American Radio Science Meeting, Ottawa, Canada', year: 2025, pages: '', authorship: 'Multi-Author' },
  { _id: '21', title: 'Dual Band Ingestible Antenna System for Wireless Capsule Endoscopy: Design Challenges', type: 'Conference', authors: 'V. Kaim*, S. Modak, D. Samantaray, B. K. Kanaujia', journal: '2025 IEEE Wireless, Antenna & Microwave Symposium (WAMS), Chennai, India', year: 2025, pages: '', authorship: 'Multi-Author' },
  { _id: '22', title: 'A Wearable Dual-Band Circularly Polarized Patch Antenna for Wearable Applications', type: 'Conference', authors: 'Sasank, Deepak, Kalyani, D. Samantaray, V. Kaim, S. Bhattacharyya', journal: '2025 IEEE Wireless, Antenna & Microwave Symposium (WAMS), Chennai, India', year: 2025, pages: '', authorship: 'Multi-Author' },
  { _id: '23', title: 'Novel Strategy for Implantable Antenna Design in the vicinity of Anatomical Model for low Simulation Time', type: 'Conference', authors: 'Ravi, V. Kaim*, A. Birwal, B. K. Kanaujia', journal: '2024 IEEE Asia-Pacific Microwave Conference (APMC), Bali, Indonesia', year: 2024, pages: '', doi: '10.1109/APMC60911.2024.10867458', authorship: 'Multi-Author' },
  { _id: '24', title: 'Performance Enhancement of 6G Millimeter Wave Systems in Indoor Environments', type: 'Conference', authors: 'Raj Mittra, P. Chaudhary, V. Kaim, R. K. Arya', journal: '2024 IEEE International Symposium on Antennas and Propagation and ITNC-USNC-URSI Radio Science Meeting, Florence, Italy', year: 2024, pages: '', doi: '10.1109/AP-S/INC-USNC-URSI52054.2024.10686868', authorship: 'Multi-Author' },
  { _id: '25', title: 'New Strategies for Computational Electromagnetic Simulation of Antennas and Related Circuits in the Context of 5G and Beyond', type: 'Conference', authors: 'Raj Mittra, A. Nasri, P. Chaudhary, V. Kaim, R. K. Arya, J. Dong', journal: '2022 IEEE 10th Asia-Pacific Conference on Antennas and Propagation (APCAP), China', year: 2022, doi: '10.1109/APCAP56600.2022.10069492', authorship: 'Multi-Author' },
  { _id: '26', title: 'Dual Band Slot Antenna with Suppressed Higher Order Harmonics for Wireless Power Transmission', type: 'Conference', authors: 'N. Singh, V. Kaim, B. K. Kanaujia', journal: '2021 IEEE International Symposium on Antennas and Propagation and USNC-URSI Radio Science Meeting, Singapore', year: 2021, doi: '10.23919/USNC-URSI51813.2021.9703537', authorship: 'Multi-Author' },
  { _id: '27', title: 'A Dual Band Gysel Power Divider with Wide Band Ratio', type: 'Conference', authors: 'A. M. Zaidi, B. K. Kanaujia, M. T. Beg, V. Kaim, Mainuddin', journal: '2019 IEEE Asia-Pacific Microwave Conference (APMC), Singapore', year: 2019, pages: '291-293', doi: '10.1109/APMC46564.2019.9038792', authorship: 'Multi-Author' }
];

const Publications = () => {
  const [publications] = useState(publicationsData);
  const [filter, setFilter] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredPublications = publications.filter(pub => {
    const matchesFilter = filter === 'All' || pub.type === filter;
    const matchesSearch = 
      pub.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      pub.authors.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (pub.journal && pub.journal.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesFilter && matchesSearch;
  });

  const typeColors = {
    'Journal': '#0066cc',
    'Conference': '#ffc107'
  };

  return (
    <div className="publications">
      <section className="publications-hero">
        <div className="section-container">
          <h1 className="page-title">Academic Publications</h1>
         <p className="page-subtitle">
  Research contributions in RF & Microwave Engineering, Applied Electromagnetics, and Antennas for Wireless Biomedical Devices
</p>
        </div>
      </section>

      <section className="publications-content">
        <div className="section-container">
          <div className="publications-controls">
            <div className="search-box">
              <input
                type="text"
                placeholder="Search publications by title, author, or journal..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
              />
            </div>

            <div className="filter-buttons">
              <button 
                className={filter === 'All' ? 'active' : ''}
                onClick={() => setFilter('All')}
              >
                All Publications
              </button>
              <button 
                className={filter === 'Journal' ? 'active' : ''}
                onClick={() => setFilter('Journal')}
              >
                Journal Articles
              </button>
               <button 
                className={filter === 'Conference' ? 'active' : ''}
                onClick={() => setFilter('Conference')}
              >
                Conferences
              </button>
            </div>
          </div>

          {filteredPublications.length === 0 ? (
            <div className="no-publications">
              <FaFileAlt size={60} />
              <p>No publications found matching your criteria.</p>
            </div>
          ) : (
            <div className="publications-list">
              {filteredPublications.map((pub, index) => (
                <motion.div
                  key={pub._id || index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="publication-card"
                >
                  <div className="publication-header">
                    <div 
                      className="publication-type"
                      style={{ backgroundColor: typeColors[pub.type] || '#6c757d' }}
                    >
                      {pub.type}
                    </div>
                    <div className="publication-year">{pub.year}</div>
                  </div>

                  <h3 className="publication-title">{pub.title}</h3>
                  
                  <p className="publication-authors">{pub.authors}</p>

                  {pub.journal && (
                    <p className="publication-journal">
                      <strong>{pub.journal}</strong>
                      {pub.volume && `, ${pub.volume}`}
                      {pub.pages && `, pp. ${pub.pages}`}
                    </p>
                  )}

                  {pub.note && (
                    <p className="publication-publisher">
                      <strong>Note:</strong> {pub.note}
                    </p>
                  )}

                  <div className="publication-meta">
                    {pub.doi && (
                      <span className="publication-issn">DOI: {pub.doi}</span>
                    )}
                    {pub.authorship && (
                      <span className="publication-authorship">Authorship: {pub.authorship}</span>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Publications;
