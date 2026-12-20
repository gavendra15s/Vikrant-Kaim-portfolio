import { useEffect } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import Topbar from './components/Topbar.jsx';
import Footer from './components/Footer.jsx';
import { pages } from './searchIndex.js';

import Home from './pages/Home.jsx';
import Research from './pages/Research.jsx';
import ResearchTopics from './pages/ResearchTopics.jsx';
import ResearchFunding from './pages/ResearchFunding.jsx';
import Facilities from './pages/Facilities.jsx';
import ProfessionalServices from './pages/ProfessionalServices.jsx';
import InvitedTalks from './pages/InvitedTalks.jsx';
import Publications from './pages/Publications.jsx';
import Teaching from './pages/Teaching.jsx';
import TeachingEmTheory from './pages/TeachingEmTheory.jsx';
import TeachingAntennaTheory from './pages/TeachingAntennaTheory.jsx';
import TeachingRfMeasurements from './pages/TeachingRfMeasurements.jsx';
import TeachingBioElectromagnetics from './pages/TeachingBioElectromagnetics.jsx';
import People from './pages/People.jsx';
import Group from './pages/Group.jsx';
import Pi from './pages/Pi.jsx';
import Gallery from './pages/Gallery.jsx';

function NotFound() {
  return (
    <>
      <div className="banner "><h1>Page not found</h1></div>
      <main>
        <div className="content">
          <p>Sorry, that page doesn&rsquo;t exist. <Link to="/">Go to the home page</Link>.</p>
        </div>
      </main>
    </>
  );
}

function ScrollAndTitle() {
  const location = useLocation();
  useEffect(() => {
    const entry = pages.find(([url]) => url === location.pathname);
    document.title = entry
      ? `${entry[1]} | Dr. Vikrant Kaim, CARE, IIT Delhi`
      : 'Dr. Vikrant Kaim, CARE, IIT Delhi';
    if (location.hash) {
      const el = document.getElementById(location.hash.slice(1));
      if (el) {
        el.scrollIntoView();
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [location.pathname, location.hash]);
  return null;
}

export default function App() {
  return (
    <>
      <Topbar />
      <ScrollAndTitle />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/research" element={<Research />} />
        <Route path="/research-topics" element={<ResearchTopics />} />
        <Route path="/research-funding" element={<ResearchFunding />} />
        <Route path="/facilities" element={<Facilities />} />
        <Route path="/professional-services" element={<ProfessionalServices />} />
        <Route path="/invited-talks" element={<InvitedTalks />} />
        <Route path="/publications" element={<Publications />} />
        <Route path="/teaching" element={<Teaching />} />
        <Route path="/teaching-em-theory" element={<TeachingEmTheory />} />
        <Route path="/teaching-antenna-theory" element={<TeachingAntennaTheory />} />
        <Route path="/teaching-rf-measurements" element={<TeachingRfMeasurements />} />
        <Route path="/teaching-bio-electromagnetics" element={<TeachingBioElectromagnetics />} />
        <Route path="/people" element={<People />} />
        <Route path="/group" element={<Group />} />
        <Route path="/pi" element={<Pi />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </>
  );
}
