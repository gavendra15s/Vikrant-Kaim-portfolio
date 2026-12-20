import Banner from '../components/Banner.jsx';

export default function Teaching() {
  return (
    <>
      <Banner heading="Teaching" />
      <main><div className="content"><p>Teaching interests of the group:</p><ol><li><a href="/teaching-em-theory">Electromagnetic Theory</a></li><li><a href="/teaching-antenna-theory">Antenna Theory</a></li><li><a href="/teaching-rf-measurements">RF &amp; Microwave Measurements</a></li><li><a href="/teaching-bio-electromagnetics">Bio-electromagnetics</a></li></ol><p>See <a href="/invited-talks">Invited Talks</a> for talks, FDPs, and workshops delivered.</p></div></main>
    </>
  );
}
