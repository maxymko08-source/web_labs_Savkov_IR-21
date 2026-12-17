import { useSearchParams } from 'react-router-dom';
import FarmCard from '../components/farms/FarmCard';
import Select from '../components/ui/Select';
import SearchBox from '../components/ui/SearchBox';
import Button from '../components/ui/Button';

export default function Catalog({ farms }) {
  const [params, setParams] = useSearchParams();
  const query = params.get('q') || '';
  const herd = params.get('herd') || '';
  const power = params.get('power') || '';
  function changeFilter(key, value) {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  }
  const visible = farms.filter(farm => {
    const matchesText = [farm.location, farm.type, farm.description]
      .some(text => text.toLowerCase().includes(query.trim().toLowerCase()));
    const matchesHerd = !herd || (herd === 'small' ? farm.animals < 200 : farm.animals >= 200);
    const matchesPower = !power || (power === 'low' ? farm.fanPower < 3000 : farm.fanPower >= 3000);
    return matchesText && matchesHerd && matchesPower;
  });
  return <section className="container catalog-page">
    <h1>Farm catalog</h1>
    <div className="filters">
      <SearchBox value={query} onChange={value => changeFilter('q', value)} />
      <Select label="Number of animals" value={herd} onChange={value => changeFilter('herd', value)}
        options={ [['', 'Any herd size'], ['small', 'Under 200'], ['large', '200 or more']] } />
      <Select label="Fan power" value={power} onChange={value => changeFilter('power', value)}
        options={ [['', 'Any power'], ['low', 'Under 3,000 W'], ['high', '3,000 W or more']] } />
      <Button className="action" onClick={() => setParams({}, { replace: true })}>Clear filters</Button>
    </div>
    <p aria-live="polite">{visible.length ? `Farms found: ${visible.length}` : 'No matching farms. Try changing your search or filters.'}</p>
    <div className="farm-grid">{visible.map(farm => <FarmCard key={farm.id} farm={farm} />)}</div>
  </section>;
}
