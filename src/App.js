import { useEffect } from 'react';
import Header from './components/Header';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import FeaturedFarms from './components/FeaturedFarms';
import Footer from './components/Footer';
import './App.css';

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
