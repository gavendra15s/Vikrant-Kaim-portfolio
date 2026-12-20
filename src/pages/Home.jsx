import Banner from '../components/Banner.jsx';

export default function Home() {
  return (
    <>
      <Banner variant="home" heading={["Wirelessly Interfacing Life", "(Wi-BioLink) Research Group"]} sub="Centre for Applied Research in Electronics (CARE), IIT Delhi" />
      <main><div className="content"><h2 className="about">About</h2>
<p className="notice">Announcement: We are looking for motivated students to <a href="/group#join">join our group</a>.</p>
<section className="row"><div><p className="welcome">Welcome to our group webpage!</p>
<p>Wi-BioLink is part of the <a href="https://care.iitd.ac.in/Research/MW/Microwave.html">Microwave Group</a> at the Centre for Applied Research in Electronics (<a href="https://care.iitd.ac.in/">CARE</a>), <a href="https://iitd.ac.in/">IIT Delhi</a>.</p>
<p>Our group designs <em>antennas and wireless systems for implantable, ingestible and injectable biomedical devices</em>. How can a camera inside a swallowable capsule transmit images through tissue? How can an implant in the eye receive power and data without a wired connection?</p>
<p>We study these questions in our <a href="/research-topics">research on retinal prostheses, capsule endoscopy, cardiac implants and wireless power transfer</a>. We model how electromagnetic fields interact with the body, fabricate prototypes and test them in the <a href="/facilities">microwave laboratories at CARE</a>.</p></div>
<img src="/assets/campus.jpg" alt="IIT Delhi campus" /></section>
<section className="row"><div><h2 className="pi-label">Principal Investigator</h2><p>The Wi-BioLink group is led by Dr. Vikrant Kaim. Dr. Kaim joined CARE, IIT Delhi as an Assistant Professor in December 2024. Before joining IIT Delhi, he served as an Assistant Professor in the Department of Electronics and Communication Engineering, Faculty of Technology, University of Delhi (Dec 2023-Dec 2024), and as a Postdoctoral Fellow at the University of Alberta, Canada (Jan-Dec 2023), working on microwave imaging systems and algorithms using synthetic aperture radar principles.</p>
<p>He received the Ph.D. degree in Electronics and Communication from Jawaharlal Nehru University (2017-2022), with a thesis on the <i>Design and Analysis of Implantable Antennas for Biomedical Applications</i> under Prof. Binod Kumar Kanaujia; the M.Tech. degree in Microwave Electronics from the University of Delhi (2016), with an internship at SAMEER, IIT Bombay; and the B.Tech. degree in Electronics and Communication from Bharati Vidyapeeth College of Engineering (2014).</p>
<p>His research interests include RF and microwave engineering, applied electromagnetics, and antennas for wireless biomedical devices, implantable, ingestible, and injectable systems for retinal prosthesis, capsule endoscopy, cardiac implants, and wireless power transfer. He publishes in <i>IEEE Transactions on Biomedical Engineering</i>, <i>IEEE Transactions on Antennas and Propagation</i>, and <i>Scientific Reports</i> (Nature).</p>
<p>Dr. Kaim is a recipient of the INAE Young Associate &amp; Engineer Award (2025), the Young Faculty Incentive Fellowship, IIT Delhi (2024-2027), and held the CSIR Senior Research Fellowship (2019-2022). Two of his implantable-antenna papers were featured on the front cover of <i>IEEE Transactions on Biomedical Engineering</i> (November 2022 and December 2024).</p>
<a href="/pi">Dr. Kaim’s profile</a> · <a href="/assets/Vikrant-Kaim-CV.pdf">Curriculum vitae (PDF)</a></div>
<a href="/pi"><img src="/assets/vikrant_transparent.png" alt="Dr. Vikrant Kaim" /></a></section></div></main>
    </>
  );
}
