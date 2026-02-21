import { useDispatch } from 'react-redux';
import { addToCart } from '../redux/cartSlice';

export default function MenuCard({ item }) {
  const dispatch = useDispatch();
  return (
    <div className="border p-3 rounded">
      <img src={item.image_url} alt={item.name} className="h-36 w-full object-cover rounded" />
      <h3 className="font-semibold mt-2">{item.name}</h3>
      <p>{item.description}</p>
      <p>₹{item.price}</p>
      <button
        disabled={!item.is_available || item.stock_quantity < 1}
        onClick={() => dispatch(addToCart(item))}
        className="px-3 py-1 bg-green-700 text-white rounded disabled:bg-gray-400"
      >
        {item.stock_quantity < 1 ? 'Out of stock' : 'Add to Cart'}
      </button>
    </div>
  );
}
