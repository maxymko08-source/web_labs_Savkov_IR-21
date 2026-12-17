import { getFarms, useFarmRequest } from '../api/farms';
import RequestStatus from '../components/ui/RequestStatus';
import { useState } from 'react';
import Hero from '../components/home/Hero';
import FeaturedFarms from '../components/farms/FeaturedFarms';

export default function Home() {
  const [expanded, setExpanded] = useState(false);
  const { data: farms, error } = useFarmRequest(getFarms);
  return <>
    <Hero expanded={expanded} onToggle={() => setExpanded(value => !value)} />
    {farms ? <FeaturedFarms farms={expanded ? farms : farms.slice(0, 3)} /> : <RequestStatus error={error} />}
  </>;
}
