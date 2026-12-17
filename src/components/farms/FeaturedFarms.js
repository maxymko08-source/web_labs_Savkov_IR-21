import farms from '../../data/farms';
import FarmCard from './FarmCard';

export default function FeaturedFarms() {
  const featuredFarms = farms.slice(0, 3);

  return (
    <section id="featured" className="featured-section container" aria-labelledby="featured-title">
      <h2 id="featured-title">Featured farms</h2>
      <div className="farm-grid">
        {featuredFarms.map((farm, index) => (
          <FarmCard key={farm.id} farm={farm} index={index} />
        ))}
      </div>
    </section>
  );
}
