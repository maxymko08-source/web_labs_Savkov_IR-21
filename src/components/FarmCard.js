import FarmIllustration from './FarmIllustration';

export default function FarmCard({ farm, index }) {
  return (
    <article className="farm-card">
      <FarmIllustration variant={index} label={`Farm illustration for ${farm.location}`} />
      <div className="farm-card-body">
        <h3>{farm.location}</h3>
        <p>{farm.description}</p>
        <dl className="farm-facts">
          <div><dt>Animals</dt><dd>{farm.animals}</dd></div>
          <div><dt>Fan power</dt><dd>{farm.fanPower.toLocaleString('en-US')} W</dd></div>
        </dl>
        <button className="details-button" type="button" disabled title="Farm details will be added in a future lab">Show more</button>
      </div>
    </article>
  );
}
