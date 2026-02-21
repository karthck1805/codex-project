import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import api from '../services/api';
import { setTheme } from '../redux/themeSlice';

export const AdminLogin = () => <div><h2 className="text-xl font-bold">Admin Login</h2><p>Use common login page with admin credentials.</p></div>;
export const Dashboard = () => <div><h2 className="text-xl font-bold">Admin Dashboard</h2><p>Manage users, menu, stock, billing, finance, and settings.</p></div>;

export function UserManagement() {
  const [users, setUsers] = useState([]);
  const load = () => api.get('/admin/users').then((r) => setUsers(r.data));
  useEffect(load, []);
  const toggle = async (id) => { await api.patch(`/admin/users/${id}/toggle-block`); load(); };
  return <section><h2>User Management</h2>{users.map((u) => <div key={u.id}>{u.email} <button onClick={() => toggle(u.id)}>{u.isBlocked ? 'Unblock' : 'Block'}</button></div>)}</section>;
}

export function MenuManagement() {
  const [items, setItems] = useState([]); const [form, setForm] = useState({ name: '', description: '', price: 0, image_url: '', category_id: 1 });
  const load = () => api.get('/menu').then((r) => setItems(r.data));
  useEffect(load, []);
  return <section><h2>Menu Management</h2><div className="space-x-1"><input className="border" placeholder="name" onChange={(e) => setForm({ ...form, name: e.target.value })} /><input className="border" placeholder="desc" onChange={(e) => setForm({ ...form, description: e.target.value })} /><input className="border" type="number" placeholder="price" onChange={(e) => setForm({ ...form, price: Number(e.target.value) })} /><input className="border" placeholder="image" onChange={(e) => setForm({ ...form, image_url: e.target.value })} /><input className="border" type="number" placeholder="category id" onChange={(e) => setForm({ ...form, category_id: Number(e.target.value) })} /><button onClick={async () => { await api.post('/menu', form); load(); }}>Add</button></div>{items.map((i) => <div key={i.id}>{i.name} ₹{i.price} <button onClick={async () => { await api.put(`/menu/${i.id}`, { is_available: !i.is_available }); load(); }}>Toggle</button> <button onClick={async () => { await api.delete(`/menu/${i.id}`); load(); }}>Delete</button></div>)}</section>;
}

export function CategoryManagement() {
  const [cats, setCats] = useState([]); const [name, setName] = useState('');
  const load = () => api.get('/categories').then((r) => setCats(r.data));
  useEffect(load, []);
  return <section><h2>Category Management</h2><input className="border" onChange={(e) => setName(e.target.value)} /><button onClick={async () => { await api.post('/categories', { name }); load(); }}>Add</button>{cats.map((c) => <div key={c.id}>{c.name} <button onClick={async () => { await api.delete(`/categories/${c.id}`); load(); }}>Delete</button></div>)}</section>;
}

export function OrdersManagement() {
  const [orders, setOrders] = useState([]); const load = () => api.get('/orders').then((r) => setOrders(r.data));
  useEffect(load, []);
  return <section><h2>Orders Management</h2>{orders.map((o) => <div key={o.id}>{o.receiptNumber} {o.orderStatus}<select onChange={async (e) => { await api.patch(`/orders/${o.id}/status`, { orderStatus: e.target.value }); load(); }} defaultValue={o.orderStatus}><option>PLACED</option><option>PREPARING</option><option>OUT_FOR_DELIVERY</option><option>DELIVERED</option><option>CANCELLED</option></select></div>)}</section>;
}

export function StockManagement() {
  const [items, setItems] = useState([]); const load = () => api.get('/menu').then((r) => setItems(r.data));
  useEffect(load, []);
  return <section><h2>Stock Management</h2>{items.map((i) => <div key={i.id}>{i.name} ({i.stock_quantity}) {i.stock_quantity < 10 && <span className="text-red-600">Low stock</span>} <button onClick={async () => { await api.patch(`/admin/stock/${i.id}`, { stock_quantity: i.stock_quantity + 10 }); load(); }}>+10</button></div>)}</section>;
}

export function Billing() {
  const [bill, setBill] = useState(null);
  useEffect(() => { api.get('/admin/billing/daily').then((r) => setBill(r.data)); }, []);
  const exportCsv = () => {
    const csv = `date,totalSales,gst\n${bill.date},${bill.totalSales},${bill.gst}`;
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([csv])); a.download = 'billing.csv'; a.click();
  };
  return <section><h2>Billing</h2>{bill && <><p>Sales: ₹{bill.totalSales}</p><p>GST: ₹{bill.gst}</p><button onClick={exportCsv}>Export CSV</button></>}</section>;
}

export function FinanceReports() {
  const [r, setR] = useState(null); const [title, setTitle] = useState(''); const [amount, setAmount] = useState(0);
  const load = () => api.get('/admin/finance/report').then((res) => setR(res.data));
  useEffect(load, []);
  const add = async () => { await api.post('/admin/finance/expense', { title, amount, expenseDate: new Date().toISOString().slice(0, 10) }); toast.success('Expense added'); load(); };
  return <section><h2>Finance Reports</h2><p>Monthly Sales: ₹{r?.monthlySales || 0}</p><input className="border" placeholder="title" onChange={(e) => setTitle(e.target.value)} /><input className="border" type="number" onChange={(e) => setAmount(Number(e.target.value))} /><button onClick={add}>Add Expense</button></section>;
}

export function NewsManagement() {
  const [news, setNews] = useState([]); const [title, setTitle] = useState(''); const [content, setContent] = useState('');
  const load = () => api.get('/admin/news').then((r) => setNews(r.data));
  useEffect(load, []);
  return <section><h2>News Management</h2><input className="border" placeholder="title" onChange={(e) => setTitle(e.target.value)} /><input className="border" placeholder="content" onChange={(e) => setContent(e.target.value)} /><button onClick={async () => { await api.post('/admin/news', { title, content }); load(); }}>Add</button>{news.map((n) => <div key={n.id}>{n.title} <button onClick={async () => { await api.delete(`/admin/news/${n.id}`); load(); }}>Delete</button></div>)}</section>;
}

export function ThemeSettings() {
  const dispatch = useDispatch();
  const theme = useSelector((s) => s.theme);
  const save = async (next) => {
    dispatch(setTheme(next));
    await api.put('/admin/theme', next);
    toast.success('Theme updated');
  };
  return <section><h2>Theme Settings</h2><select value={theme.season} onChange={(e) => save({ ...theme, season: e.target.value })}><option value="summer">Summer</option><option value="winter">Winter</option><option value="monsoon">Monsoon</option></select><select value={theme.festival || ''} onChange={(e) => save({ ...theme, festival: e.target.value || null })}><option value="">None</option><option value="deepavali">Deepavali</option><option value="pongal">Pongal</option><option value="ramzan">Ramzan</option><option value="christmas">Christmas</option></select></section>;
}
