import Icon from '../ui/Icon';
import SocialIcons from '../ui/SocialIcons';

export default function Header() {
  return (
    <header id="home" className="site-header">
      <div className="container header-inner">
        <a className="brand" href="#home" aria-label="Farm Manager home">
          <Icon name="leaf" size={30} />
          <span>Farm<span className="brand-light">Manager</span></span>
        </a>
        <SocialIcons />
        <div className="header-tools">
          <button type="button" disabled aria-label="Search (available in a future lab)" title="Search">
            <svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><circle cx="10" cy="10" r="7" /><path d="m15 15 6 6" /></svg>
          </button>
          <button type="button" disabled aria-label="Cart, 0 items" title="Cart">
            <Icon name="cart" size={24} /><span className="cart-count">0</span>
          </button>
        </div>
      </div>
    </header>
  );
}
