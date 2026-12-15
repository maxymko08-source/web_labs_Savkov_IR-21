import { useState } from 'react';
import Hero from './components/Hero';
import FeaturedFarms from './components/FeaturedFarms';

export default function Home({ farms }) {
  const [expanded, setExpanded] = useState(false);
  return <>
    <Hero expanded={expanded} onToggle={() => setExpanded(value => !value)} />
    <FeaturedFarms farms={expanded ? farms : farms.slice(0, 3)} />
  </>;
}
