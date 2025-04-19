import { createStore, combineReducers } from 'redux';
import { cartReducer, productReducer } from './reducers';

// Combine reducers
const rootReducer = combineReducers({
    cart: cartReducer,
    products: productReducer,
});

// Create the Redux store
const store = createStore(rootReducer);

export default store;
