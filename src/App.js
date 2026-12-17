import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/layout/Header';
import Navigation from './components/layout/Navigation';
import Footer from './components/layout/Footer';
import Home from './pages/Home';
import Catalog from './pages/Catalog';
import Item, { NotFound } from './pages/Item';
import './styles/App.css';
import './styles/catalog.css';

export function FarmApp() {
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <Header />
    <Navigation />
    <main id="main">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/catalog" element={<Catalog />} />
        <Route path="/catalog/:id" element={<Item />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </main>
    <Footer />
  </>;
}

export default function App() {
  return <BrowserRouter><FarmApp /></BrowserRouter>;
}
