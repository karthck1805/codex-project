import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import api from '../services/api';
import MenuCard from '../components/MenuCard';
import { clearCart, decreaseQuantity, increaseQuantity, removeFromCart } from '../redux/cartSlice';

export const Home = () => <div><h2 className="text-2xl font-bold">Welcome to Hotel Thalapathy Biriyani</h2><p>Authentic taste delivered fast.</p></div>;
export const About = () => <div><h2 className="text-xl font-bold">About</h2><p>We serve traditional biriyani with premium ingredients.</p></div>;
export const Gallery = () => <div><h2 className="text-xl font-bold">Gallery</h2><p>Explore our dishes and ambiance.</p></div>;
export const Feedback = () => <div><h2 className="text-xl font-bold">Feedback</h2><textarea className="border w-full p-2" placeholder="Write your feedback" /></div>;
export const StoreLocation = () => <div><h2 className="text-xl font-bold">Store Location</h2><p>Chennai, Tamil Nadu.</p></div>;
export const BulkOrder = () => <div><h2 className="text-xl font-bold">Bulk Order</h2><p>Call +91-9876543210 for catering and events.</p></div>;

export function Menu() {
  const [menu, setMenu] = useState([]);
  useEffect(() => { api.get('/menu').then((r) => setMenu(r.data)).catch(() => toast.error('Failed to load menu')); }, []);
  return <div><h2 className="text-xl font-bold mb-3">Menu</h2><div className="grid md:grid-cols-3 gap-3">{menu.map((i) => <MenuCard key={i.id} item={i} />)}</div></div>;
}

export function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const nav = useNavigate();
  const login = async () => {
    const { data } = await api.post('/auth/login', form);
    localStorage.setItem('token', data.token);
    localStorage.setItem('user', JSON.stringify(data.user));
    toast.success('Login successful');
    nav(data.user.role.includes('ADMIN') ? '/admin/dashboard' : '/');
  };
  return <div className="space-y-2 max-w-md"><h2 className="text-xl font-bold">Login</h2><input className="border p-2 w-full" placeholder="Email" onChange={(e) => setForm({ ...form, email: e.target.value })} /><input type="password" className="border p-2 w-full" placeholder="Password" onChange={(e) => setForm({ ...form, password: e.target.value })} /><button onClick={login} className="px-3 py-1 bg-black text-white">Login</button><Link to="/register" className="underline block">Create account</Link></div>;
}

export function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const nav = useNavigate();
  const register = async () => { await api.post('/auth/register', form); toast.success('Registered, please login'); nav('/login'); };
  return <div className="space-y-2 max-w-md"><h2 className="text-xl font-bold">Register</h2><input className="border p-2 w-full" placeholder="Name" onChange={(e) => setForm({ ...form, name: e.target.value })} /><input className="border p-2 w-full" placeholder="Email" onChange={(e) => setForm({ ...form, email: e.target.value })} /><input type="password" className="border p-2 w-full" placeholder="Password" onChange={(e) => setForm({ ...form, password: e.target.value })} /><button onClick={register} className="px-3 py-1 bg-black text-white">Register</button></div>;
}

export function Cart() {
  const dispatch = useDispatch();
  const { items, totalAmount } = useSelector((s) => s.cart);
  return <div><h2 className="text-xl font-bold">Cart</h2>{items.map((i) => <div key={i.id} className="border p-2 my-2 flex items-center gap-2"><span className="w-40">{i.name}</span><button onClick={() => dispatch(decreaseQuantity(i.id))}>-</button><span>{i.quantity}</span><button onClick={() => dispatch(increaseQuantity(i.id))}>+</button><button onClick={() => dispatch(removeFromCart(i.id))}>Remove</button></div>)}<p>Total: ₹{totalAmount.toFixed(2)}</p><Link to="/checkout" className="px-3 py-1 bg-green-700 text-white rounded">Checkout</Link></div>;
}

export function Checkout() {
  const { items, totalAmount } = useSelector((s) => s.cart);
  const dispatch = useDispatch();
  const nav = useNavigate();
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('COD');
  const [upi, setUpi] = useState('');
  const [bank, setBank] = useState('SBI');
  const [qr, setQr] = useState(null);

  const placeOrder = async () => {
    if (!address) return toast.error('Address required');
    if (paymentMethod === 'UPI' && !/^[\w.-]+@[\w.-]+$/.test(upi)) return toast.error('Invalid UPI');
    const paymentReference = paymentMethod === 'UPI' ? upi : paymentMethod === 'NET_BANKING' ? `BANK-${bank}` : paymentMethod === 'QR' ? 'QR-CONFIRMED' : 'COD';
    const payload = { address, paymentMethod, paymentReference, items: items.map((i) => ({ menu_item_id: i.id, quantity: i.quantity })) };
    const { data } = await api.post('/orders', payload);
    toast.success(`Order placed: ${data.receiptNumber}`);
    dispatch(clearCart());
    nav('/orders');
  };

  const genQR = async () => {
    const { data } = await api.post('/orders/qr', { amount: totalAmount.toFixed(2) });
    setQr(data.qrCode);
  };

  return <div className="space-y-3"><h2 className="text-xl font-bold">Checkout</h2><textarea className="border w-full p-2" placeholder="Delivery Address" onChange={(e) => setAddress(e.target.value)} /><div><p>Order Summary</p>{items.map((i) => <p key={i.id}>{i.name} x {i.quantity}</p>)}<p>Total ₹{totalAmount.toFixed(2)}</p></div><div><select className="border p-2" value={paymentMethod} onChange={(e) => setPaymentMethod(e.target.value)}><option value="COD">Cash on Delivery</option><option value="NET_BANKING">Net Banking</option><option value="UPI">UPI</option><option value="QR">QR Code</option></select>{paymentMethod === 'NET_BANKING' && <select className="border p-2 ml-2" onChange={(e) => setBank(e.target.value)}><option>SBI</option><option>HDFC</option><option>ICICI</option></select>}{paymentMethod === 'UPI' && <input className="border p-2 ml-2" placeholder="example@upi" onChange={(e) => setUpi(e.target.value)} />}{paymentMethod === 'QR' && <div><button className="px-2 py-1 bg-gray-700 text-white" onClick={genQR}>Generate QR</button>{qr && <img src={qr} alt="qr" className="h-40 mt-2" />}</div>}</div><button onClick={placeOrder} className="px-3 py-1 bg-green-700 text-white">Confirm Payment & Place Order</button></div>;
}

export function OrdersHistory() {
  const [orders, setOrders] = useState([]);
  useEffect(() => { api.get('/orders/my').then((r) => setOrders(r.data)); }, []);
  return <div><h2 className="text-xl font-bold">Orders</h2>{orders.map((o) => <div key={o.id} className="border p-3 my-2"><p>Receipt: {o.receiptNumber}</p><p>Status: {o.orderStatus}</p><p>Payment: {o.paymentStatus}</p><ul>{o.OrderItems?.map((it) => <li key={it.id}>{it.MenuItem?.name} x {it.quantity}</li>)}</ul></div>)}</div>;
}
