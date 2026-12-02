"use client";

import { useDispatch, useSelector } from "react-redux";

import {
    addToCart,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
    clearCart
} from "./cartSlice";

const products = [
    { id: 1, name: "Keyboard", price: 1200 },
    { id: 2, name: "Mouse", price: 600 },
    { id: 3, name: "Monitor", price: 15000 }
];

export default function Cart() {
    const dispatch = useDispatch();

    const items = useSelector(
        (state) => state.cart.items
    );

    const totalPrice = items.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );

    return (
        <div>
            <h2>Products</h2>

            {products.map((product) => (
                <div key={product.id}>
                    <span>
                        {product.name} - ৳{product.price}
                    </span>

                    <button
                        onClick={() => dispatch(addToCart(product))}
                    >
                        Add to Cart
                    </button>
                </div>
            ))}

            <hr />

            <h2>Shopping Cart</h2>

            {items.map((item) => (
                <div key={item.id}>
                    <h3>{item.name}</h3>

                    <p>Price: ৳{item.price}</p>

                    <button
                        onClick={() =>
                            dispatch(decreaseQuantity(item.id))
                        }
                    >
                        -
                    </button>

                    <span> {item.quantity} </span>

                    <button
                        onClick={() =>
                            dispatch(increaseQuantity(item.id))
                        }
                    >
                        +
                    </button>

                    <button
                        onClick={() =>
                            dispatch(removeFromCart(item.id))
                        }
                    >
                        Remove
                    </button>
                </div>
            ))}

            <h3>Total: ৳{totalPrice}</h3>

            <button onClick={() => dispatch(clearCart())}>
                Clear Cart
            </button>
        </div>
    );
}