import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import Home from './Home';
import Catalog from './Catalog';
import Item, { NotFound } from './Item';
import initialFarms from './data/farms';
import './App.css';
import './catalog.css';

export function FarmApp() {
  const [farms] = useState(initialFarms);
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <Header />
    <Navigation />
    <main id="main">
      <Routes>
        <Route path="/" element={<Home farms={farms} />} />
        <Route path="/catalog" element={<Catalog farms={farms} />} />
        <Route path="/catalog/:id" element={<Item farms={farms} />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </main>
    <Footer />
  </>;
}

export default function App() {
  return <BrowserRouter><FarmApp /></BrowserRouter>;
}
