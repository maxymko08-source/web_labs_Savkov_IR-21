import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { addToCart, decreaseQuantity, removeFromCart } from '../redux/actions';
import Button from '../components/ui/Button';
import FarmIllustration from '../components/farms/FarmIllustration';
import { formatPrice } from '../utils/price';
import '../styles/cart.css';

export default function Cart() {
  const items = useSelector(state => state.cart);
  const dispatch = useDispatch();
  const total = items.reduce((sum, { farm, quantity }) => sum + farm.price * quantity, 0);

  return (
    <section className="container catalog-page cart-page">
      <h1>Shopping cart</h1>
      {items.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          <ul className="cart-list">
            {items.map(({ farm, quantity }) => (
              <li className="cart-row" key={farm.id}>
                <Link className="cart-farm" to={`/catalog/${farm.id}`}>
                  <FarmIllustration variant={farm.id - 1} label={farm.type} />
                  <div>
                    <h2>{farm.location}</h2>
                    <span>{formatPrice(farm.price)} each</span>
                  </div>
                </Link>
                <div className="quantity">
                  <Button aria-label={`Decrease ${farm.location} quantity`}
                    onClick={() => dispatch(decreaseQuantity(farm.id))}>&minus;</Button>
                  <span>{quantity}</span>
                  <Button aria-label={`Increase ${farm.location} quantity`}
                    onClick={() => dispatch(addToCart(farm))}>+</Button>
                </div>
                <strong>{formatPrice(farm.price * quantity)}</strong>
                <Button className="remove" aria-label={`Remove ${farm.location}`}
                  onClick={() => dispatch(removeFromCart(farm.id))}>Remove</Button>
              </li>
            ))}
          </ul>
          <p className="cart-total" aria-live="polite">
            Total amount <strong>{formatPrice(total)}</strong>
          </p>
        </>
      )}
      <Link className="action" to="/catalog">Continue shopping</Link>
    </section>
  );
}
