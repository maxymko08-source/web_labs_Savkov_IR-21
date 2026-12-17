import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/layout/Header';
import Navigation from './components/layout/Navigation';
import Footer from './components/layout/Footer';
import Home from './pages/Home';
import Catalog from './pages/Catalog';
import Item, { NotFound } from './pages/Item';
import initialFarms from './data/farms';
import './styles/App.css';
import './styles/catalog.css';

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
