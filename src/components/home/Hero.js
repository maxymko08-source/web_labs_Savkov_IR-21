import Button from '../ui/Button';
import FarmIllustration from '../farms/FarmIllustration';

export default function Hero({ expanded, onToggle }) {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container hero-inner">
        <div className="hero-copy">
          <p className="eyebrow">FARM MANAGER</p>
          <h1 id="hero-title">Discover farms.<br />Find your next beginning.</h1>
          <p className="hero-description">
            Explore farms across Ukraine, from Kyiv to Lviv and Odesa.
            Get to know each location, compare the number of animals and
            ventilation power, and discover a farm for your next project.
          </p>
          <Button className="button hero-button" aria-controls="featured" aria-expanded={expanded} onClick={onToggle}>{expanded ? "View less" : "View more"}</Button>
        </div>
        <div className="hero-art">
          <FarmIllustration label="A farm with a barn, fields and livestock" />
        </div>
      </div>
    </section>
  );
}
