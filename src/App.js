import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Provider } from 'react-redux';
import { createAppStore } from './redux/store';
import Cart from './pages/Cart';
import Header from './components/layout/Header';
import Navigation from './components/layout/Navigation';
import Footer from './components/layout/Footer';
import Home from './pages/Home';
import Catalog from './pages/Catalog';
import Item, { NotFound } from './pages/Item';
import './styles/App.css';
import './styles/catalog.css';

const store = createAppStore();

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
        <Route path="/cart" element={<Cart />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </main>
    <Footer />
  </>;
}

export default function App() {
  return (
    <Provider store={store}>
      <BrowserRouter><FarmApp /></BrowserRouter>
    </Provider>
  );
}
