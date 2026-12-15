import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Provider } from 'react-redux';
import { createAppStore } from './redux/store';
import Cart from './Cart';
import Header from './components/Header';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import Home from './Home';
import Catalog from './Catalog';
import Item, { NotFound } from './Item';
import './App.css';
import './catalog.css';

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
