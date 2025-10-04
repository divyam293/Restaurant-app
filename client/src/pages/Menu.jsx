import { useEffect, useState } from 'react';
import axios from 'axios';
import { useCart } from '../context/CartContext';

function Menu() {
  const [dishes, setDishes] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5000/api/dishes')
      .then(res => setDishes(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div>
      <h2>Menu</h2>
      <div className="grid">
        {dishes.map(dish => (
          <div key={dish._id}>
            <img src={dish.image} alt={dish.name} />
            <h3>{dish.name}</h3>
            <p>{dish.description}</p>
            <p>₹{dish.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Menu;


function DishCard({ dish }) {
  const { dispatch } = useCart();

  const handleAdd = () => {
    dispatch({ type: 'ADD_TO_CART', payload: dish });
  };

  return (
    <div>
      <h3>{dish.name}</h3>
      <p>₹{dish.price}</p>
      <button onClick={handleAdd}>Add to Cart</button>
    </div>
  );
}