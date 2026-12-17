export default function Navigation() {
  return (
    <nav className="navigation" aria-label="Main navigation">
      <a className="nav-active" href="#home" aria-current="page">Home</a>
      <button type="button" disabled title="Catalog will be added in a future lab">Catalog</button>
      <a href="#about">About us</a>
      <a href="#contact">Contact</a>
    </nav>
  );
}
