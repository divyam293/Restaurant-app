import { useCart } from '../context/CartContext';

function Cart() {
  const { cart, dispatch } = useCart();

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div>
      <h2>Your Cart</h2>
      {cart.map(item => (
        <div key={item._id}>
          <h4>{item.name}</h4>
          <p>₹{item.price} x {item.quantity}</p>
          <button onClick={() => dispatch({ type: 'REMOVE_FROM_CART', payload: item._id })}>Remove</button>
        </div>
      ))}
      <h3>Total: ₹{total}</h3>
    </div>
  );
}

export default Cart;

{Cart.map(item => (
  <div key={item._id}>
    <h4>{item.name}</h4>
    <p>₹{item.price} x {item.quantity}</p>

    <button onClick={() => dispatch({ type: 'DECREMENT', payload: item._id })}>−</button>
    <span>{item.quantity}</span>
    <button onClick={() => dispatch({ type: 'INCREMENT', payload: item._id })}>+</button>

    <button onClick={() => dispatch({ type: 'REMOVE_FROM_CART', payload: item._id })}>Remove</button>
  </div>
))}
<button
  onClick={() => dispatch({ type: 'DECREMENT', payload: item._id })}
  disabled={item.quantity === 1}
>
  −
</button>