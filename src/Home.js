import { getFarms, useFarmRequest } from './api/farms';
import RequestStatus from './components/RequestStatus';
import { useState } from 'react';
import Hero from './components/Hero';
import FeaturedFarms from './components/FeaturedFarms';

export default function Home() {
  const [expanded, setExpanded] = useState(false);
  const { data: farms, error } = useFarmRequest(getFarms);
  return <>
    <Hero expanded={expanded} onToggle={() => setExpanded(value => !value)} />
    {farms ? <FeaturedFarms farms={expanded ? farms : farms.slice(0, 3)} /> : <RequestStatus error={error} />}
  </>;
}
