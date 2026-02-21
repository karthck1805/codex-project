import { Link, Outlet, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { useEffect } from 'react';
import api from '../services/api';
import { setTheme } from '../redux/themeSlice';

const links = ['/', '/about', '/menu', '/gallery', '/feedback', '/store-location', '/bulk-order', '/orders'];

export default function Layout() {
  const { totalQuantity } = useSelector((s) => s.cart);
  const nav = useNavigate();
  const dispatch = useDispatch();
  useEffect(() => { api.get('/theme').then((r) => dispatch(setTheme(r.data))).catch(() => {}); }, [dispatch]);
  const role = JSON.parse(localStorage.getItem('user') || 'null')?.role;
  return (
    <div className="min-h-screen">
      <header className="p-4 bg-black text-white flex flex-wrap gap-3 items-center">
        <h1 className="font-bold">Hotel Thalapathy Biriyani</h1>
        {links.map((l) => <Link key={l} to={l} className="text-sm underline">{l === '/' ? 'home' : l.slice(1)}</Link>)}
        <Link to="/cart" className="ml-auto">Cart ({totalQuantity})</Link>
        <button onClick={() => nav('/login')} className="px-2 py-1 bg-orange-600 rounded">Login</button>
        {role && <Link to="/admin/dashboard">Admin</Link>}
      </header>
      <main className="p-4"><Outlet /></main>
    </div>
  );
}
