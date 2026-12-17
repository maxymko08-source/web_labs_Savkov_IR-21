import Icon from '../ui/Icon';

export default function About() {
  return (
    <section id="about" className="about-section container" aria-labelledby="about-title">
      <div className="about-intro">
        <p className="eyebrow">ABOUT US</p>
        <h2 id="about-title">About Farm Manager</h2>
        <p>A farm marketplace concept that brings key information about farms together in one place.</p>
      </div>
      <div className="about-features">
        <article><span className="feature-icon"><Icon name="pin" /></span><div><h3>Location</h3><p>Explore farms in Kyiv, Lviv, Odesa and Kharkiv regions.</p></div></article>
        <article><span className="feature-icon"><Icon name="grid" /></span><div><h3>Animals</h3><p>See the number of animals listed for each farm.</p></div></article>
        <article><span className="feature-icon"><Icon name="sun" /></span><div><h3>Fan power</h3><p>Compare ventilation power in watts alongside the other farm details.</p></div></article>
      </div>
    </section>
  );
}
