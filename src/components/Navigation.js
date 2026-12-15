import { NavLink } from 'react-router-dom';

export default function Navigation() {
  const activeClass = ({ isActive }) => isActive ? 'nav-active' : undefined;
  return <nav className="navigation" aria-label="Main navigation">
    <NavLink to="/" end className={activeClass}>Home</NavLink>
    <NavLink to="/catalog" className={activeClass}>Catalog</NavLink>
    <a href="#about">About us</a>
    <a href="#contact">Contact</a>
  </nav>;
}
