import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setProducts } from '../redux/actions';
import axiosInstance from '../services/axiosInstance';

const ProductList = () => {
    const dispatch = useDispatch();
    const products = useSelector((state) => state.products.products);

    // Fetch product data from Fake Store API
    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const response = await axiosInstance.get('/products');
                dispatch(setProducts(response.data));
            } catch (error) {
                console.error('Error fetching products:', error);
            }
        };

        fetchProducts();
    }, [dispatch]);

    return (
        <div>
            {products.length === 0 ? (
                <p>Loading products...</p>
            ) : (
                products.map((product) => (
                    <div key={product.id}>
                        {/* <img src={product.image} alt={product.title} /> */}
                        <h3>{product.title}</h3>
                        <p>${product.price}</p>
                        <button onClick={() => dispatch({ type: 'ADD_TO_CART', payload: product })}>
                            Add to Cart
                        </button>
                    </div>
                ))
            )}
        </div>
    );
};

export default ProductList;
