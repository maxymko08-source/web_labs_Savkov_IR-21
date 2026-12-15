import FarmCard from './FarmCard';

export default function FeaturedFarms({ farms }) {

  return (
    <section id="featured" className="featured-section container" aria-labelledby="featured-title">
      <h2 id="featured-title">Featured farms</h2>
      <div className="farm-grid">
        {farms.map(farm => (
          <FarmCard key={farm.id} farm={farm} />
        ))}
      </div>
    </section>
  );
}
