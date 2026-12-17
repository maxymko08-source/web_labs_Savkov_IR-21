import { Link } from 'react-router-dom';
import FarmIllustration from './FarmIllustration';

export default function FarmCard({ farm }) {
  return (
    <article className="farm-card">
      <FarmIllustration variant={farm.id - 1} label={`Farm illustration for ${farm.location}`} />
      <div className="farm-card-body">
        <h3>{farm.location}</h3>
        <p>{farm.description}</p>
        <dl className="farm-facts">
          <div><dt>Animals</dt><dd>{farm.animals}</dd></div>
          <div><dt>Fan power</dt><dd>{farm.fanPower.toLocaleString('en-US')} W</dd></div>
        </dl>
        <Link className="details-button" to={`/catalog/${farm.id}`}>View more</Link>
      </div>
    </article>
  );
}
