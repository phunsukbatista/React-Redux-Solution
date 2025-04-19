import { ADD_TO_CART, REMOVE_FROM_CART, UPDATE_CART_ITEM, SET_PRODUCTS } from './actions';

// Initial state for cart
const initialCartState = {
    items: [],
};

// Reducer to manage cart state
const cartReducer = (state = initialCartState, action) => {
    switch (action.type) {
        case ADD_TO_CART:
            const existingProduct = state.items.find((item) => item.id === action.payload.id);
            if (existingProduct) {
                return {
                    ...state,
                    items: state.items.map((item) =>
                        item.id === action.payload.id
                            ? { ...item, quantity: item.quantity + 1 }
                            : item
                    ),
                };
            }
            return {
                ...state,
                items: [...state.items, { ...action.payload, quantity: 1 }],
            };

        case REMOVE_FROM_CART:
            return {
                ...state,
                items: state.items.filter((item) => item.id !== action.payload),
            };

        case UPDATE_CART_ITEM:
            return {
                ...state,
                items: state.items.map((item) =>
                    item.id === action.payload.productId
                        ? { ...item, quantity: action.payload.quantity }
                        : item
                ),
            };

        default:
            return state;
    }
};

// Initial state for products
const initialProductsState = {
    products: [],
};

// Reducer to manage products state
const productReducer = (state = initialProductsState, action) => {
    switch (action.type) {
        case SET_PRODUCTS:
            return {
                ...state,
                products: action.payload,
            };

        default:
            return state;
    }
};

export { cartReducer, productReducer };
