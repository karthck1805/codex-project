import { Navigate, Route, Routes } from 'react-router-dom';
import Layout from '../components/Layout';
import ProtectedRoute from '../components/ProtectedRoute';
import { About, BulkOrder, Cart, Checkout, Feedback, Gallery, Home, Login, Menu, OrdersHistory, Register, StoreLocation } from '../pages/PublicPages';
import { AdminLogin, Billing, CategoryManagement, Dashboard, FinanceReports, MenuManagement, NewsManagement, OrdersManagement, StockManagement, ThemeSettings, UserManagement } from '../pages/AdminPages';

export default function AppRouter() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/feedback" element={<Feedback />} />
        <Route path="/store-location" element={<StoreLocation />} />
        <Route path="/bulk-order" element={<BulkOrder />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<ProtectedRoute><Checkout /></ProtectedRoute>} />
        <Route path="/orders" element={<ProtectedRoute><OrdersHistory /></ProtectedRoute>} />

        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin/dashboard" element={<ProtectedRoute admin><Dashboard /></ProtectedRoute>} />
        <Route path="/admin/users" element={<ProtectedRoute admin><UserManagement /></ProtectedRoute>} />
        <Route path="/admin/menu" element={<ProtectedRoute admin><MenuManagement /></ProtectedRoute>} />
        <Route path="/admin/categories" element={<ProtectedRoute admin><CategoryManagement /></ProtectedRoute>} />
        <Route path="/admin/orders" element={<ProtectedRoute admin><OrdersManagement /></ProtectedRoute>} />
        <Route path="/admin/stock" element={<ProtectedRoute admin><StockManagement /></ProtectedRoute>} />
        <Route path="/admin/billing" element={<ProtectedRoute admin><Billing /></ProtectedRoute>} />
        <Route path="/admin/finance" element={<ProtectedRoute admin><FinanceReports /></ProtectedRoute>} />
        <Route path="/admin/news" element={<ProtectedRoute admin><NewsManagement /></ProtectedRoute>} />
        <Route path="/admin/theme" element={<ProtectedRoute admin><ThemeSettings /></ProtectedRoute>} />
      </Route>
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}
