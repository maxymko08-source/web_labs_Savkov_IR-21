import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import Icon from '../ui/Icon';
import SocialIcons from '../ui/SocialIcons';

export default function Header() {
  const count = useSelector(state =>
    state.cart.reduce((sum, item) => sum + item.quantity, 0)
  );
  return (
    <header id="home" className="site-header">
      <div className="container header-inner">
        <Link className="brand" to="/" aria-label="Farm Manager home">
          <Icon name="leaf" size={30} />
          <span>Farm<span className="brand-light">Manager</span></span>
        </Link>
        <SocialIcons />
        <div className="header-tools">
          <Link to="/catalog" aria-label="Search farms">
            <svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><circle cx="10" cy="10" r="7" /><path d="m15 15 6 6" /></svg>
          </Link>
          <Link className="cart-link" to="/cart" aria-label={`Cart, ${count} items`}>
            <Icon name="cart" size={24} /><span className="cart-count">{count}</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
