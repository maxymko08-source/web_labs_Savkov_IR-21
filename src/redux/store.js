import { combineReducers, legacy_createStore as createStore } from 'redux';
import cartReducer from './reducers';

const rootReducer = combineReducers({ cart: cartReducer });

export function createAppStore() {
  return createStore(rootReducer);
}
