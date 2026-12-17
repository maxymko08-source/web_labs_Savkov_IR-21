import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '../redux/actions';
import { formatPrice } from '../utils/price';
import Button from '../components/ui/Button';
import { useCallback } from 'react';
import { getFarm, useFarmRequest } from '../api/farms';
import RequestStatus from '../components/ui/RequestStatus';
import { Link, useParams } from 'react-router-dom';
import FarmIllustration from '../components/farms/FarmIllustration';

export function NotFound() {
  return <section className="container catalog-page">
    <h1>Page not found</h1><Link className="action" to="/catalog">Browse all farms</Link>
  </section>;
}

export default function Item() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const quantity = useSelector(state =>
    state.cart.find(item => String(item.farm.id) === id)?.quantity || 0
  );
  const request = useCallback(signal => getFarm(id, signal), [id]);
  const { data: farm, error } = useFarmRequest(request);
  if (error?.response?.status === 404) return <NotFound />;
  if (!farm) return <RequestStatus error={error} />;
  return <section className="container catalog-page">
    <Link className="back-link" to="/catalog">Farm catalog</Link>
    <div className="item-layout">
      <FarmIllustration variant={farm.id - 1} label={farm.location} />
      <div><p>{farm.type}</p><h1>{farm.location}</h1><p>{farm.description}</p>
        <dl className="farm-facts">
          <div><dt>Animals</dt><dd>{farm.animals}</dd></div>
          <div><dt>Fan power</dt><dd>{farm.fanPower.toLocaleString('en-US')} W</dd></div>
        </dl>
        <div className="purchase">
          <strong>{formatPrice(farm.price)}</strong>
          <Button className="action" onClick={() => dispatch(addToCart(farm))}>
            Add to cart
          </Button>
          <span aria-live="polite">
            {quantity > 0 && <Link className="back-link" to="/cart">View cart ({quantity})</Link>}
          </span>
        </div>
      </div>
    </div>
  </section>;
}
