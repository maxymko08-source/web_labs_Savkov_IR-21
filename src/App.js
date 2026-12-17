import { useEffect } from 'react';
import Header from './components/layout/Header';
import Navigation from './components/layout/Navigation';
import Hero from './components/home/Hero';
import FeaturedFarms from './components/farms/FeaturedFarms';
import Footer from './components/layout/Footer';
import './styles/App.css';

export default function App() {
  useEffect(() => { document.title = 'Farm Manager | Home'; }, []);

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <Navigation />
      <main id="main">
        <Hero />
        <FeaturedFarms />
      </main>
      <Footer />
    </>
  );
}
