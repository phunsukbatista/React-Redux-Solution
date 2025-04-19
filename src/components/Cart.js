import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { removeFromCart, updateCartItem } from '../redux/actions';

const Cart = () => {
    const dispatch = useDispatch();
    const cartItems = useSelector((state) => state.cart.items);

    const handleRemove = (productId) => {
        dispatch(removeFromCart(productId));
    };

    const handleUpdateQuantity = (productId, quantity) => {
        if (quantity > 0) {
            dispatch(updateCartItem(productId, quantity));
        }
    };

    return (
        <div>
            <h2>Your Cart</h2>
            {cartItems.length === 0 ? (
                <p>Your cart is empty.</p>
            ) : (
                cartItems.map((item) => (
                    <div key={item.id}>
                        {/* <img src={item.image} alt={item.title} /> */}
                        <h3>{item.title}</h3>
                        <p>${item.price}</p>
                        <p>Quantity: {item.quantity}</p>
                        <button onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}>
                            Increase Quantity
                        </button>
                        <button
                            onClick={() =>
                                handleUpdateQuantity(item.id, item.quantity > 1 ? item.quantity - 1 : 1)
                            }
                        >
                            Decrease Quantity
                        </button>
                        <button onClick={() => handleRemove(item.id)}>Remove from Cart</button>
                    </div>
                ))
            )}
        </div>
    );
};

export default Cart;
