import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeFromCart } from "../store/cartSlice";

const Cart = () => {
  const cartItems = useSelector(state => state.cart.items);
  const dispatch = useDispatch();

  return (
    <div className="p-4 max-w-md mx-auto">
      <h2 className="text-2xl font-bold mb-4">Cart</h2>
      {cartItems.length === 0 && <p>Cart is empty</p>}
      {cartItems.map(item => (
        <div key={item.id} className="flex justify-between items-center mb-2 bg-white p-2 rounded shadow">
          <span>{item.name} x {item.quantity}</span>
          <span>${item.price * item.quantity}</span>
          <button onClick={() => dispatch(removeFromCart(item.id))} className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600">Remove</button>
        </div>
      ))}
    </div>
  );
};

export default Cart;
