import { ADD, DECREASE, REMOVE } from './actions';

export default function cartReducer(items = [], action) {
  switch (action.type) {
    case ADD: {
      const farm = action.payload;
      if (!items.some(item => item.farm.id === farm.id)) {
        return [...items, { farm, quantity: 1 }];
      }
      return items.map(item => item.farm.id === farm.id
        ? { farm, quantity: item.quantity + 1 }
        : item);
    }
    case DECREASE:
      return items.map(item => item.farm.id === action.payload
        ? { ...item, quantity: item.quantity - 1 }
        : item
      ).filter(item => item.quantity > 0);
    case REMOVE:
      return items.filter(item => item.farm.id !== action.payload);
    default:
      return items;
  }
}
