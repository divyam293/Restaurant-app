import { useCart } from '../context/CartContext';
import axios from 'axios';
import { useState } from 'react';

function Checkout() {
  const { cart, dispatch } = useCart();
  const [form, setForm] = useState({ userName: '', userPhone: '', address: '' });

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const orderData = {
      ...form,
      items: cart,
      totalAmount: total
    };
    try {
      const res = await axios.post('http://localhost:5000/api/orders', orderData);
      alert('Order placed! ID: ' + res.data.orderId);
      dispatch({ type: 'CLEAR_CART' });
    } catch (err) {
      alert('Order failed');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input placeholder="Name" onChange={e => setForm({ ...form, userName: e.target.value })} required />
      <input placeholder="Phone" onChange={e => setForm({ ...form, userPhone: e.target.value })} required />
      <textarea placeholder="Address" onChange={e => setForm({ ...form, address: e.target.value })} required />
      <h3>Total: ₹{total}</h3>
      <button type="submit">Place Order</button>
    </form>
  );
}

export default Checkout;