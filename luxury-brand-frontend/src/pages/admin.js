import { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import axios from 'axios';

const AdminPage = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loginData, setLoginData] = useState({ username: '', password: '' });
  const [token, setToken] = useState('');
  const [activeTab, setActiveTab] = useState('products');
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    const savedToken = localStorage.getItem('adminToken');
    if (savedToken) {
      setToken(savedToken);
      setIsLoggedIn(true);
      fetchProducts();
      fetchOrders();
    }
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const response = await axios.post('http://localhost:4000/api/admin/login', loginData);
      setToken(response.data.token);
      localStorage.setItem('adminToken', response.data.token);
      setIsLoggedIn(true);
      setMessage('Login successful');
      fetchProducts();
      fetchOrders();
    } catch (error) {
      setMessage('Invalid credentials');
    }
    
    setLoading(false);
  };

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    setToken('');
    setIsLoggedIn(false);
    setLoginData({ username: '', password: '' });
  };

  const fetchProducts = async () => {
    try {
      const response = await axios.get('http://localhost:4000/api/products');
      setProducts(response.data);
    } catch (error) {
      console.error('Error fetching products:', error);
    }
  };

  const fetchOrders = async () => {
    try {
      const response = await axios.get('http://localhost:4000/api/orders', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setOrders(response.data);
    } catch (error) {
      console.error('Error fetching orders:', error);
    }
  };

  const updateOrderStatus = async (orderId, status) => {
    try {
      await axios.patch(`http://localhost:4000/api/orders/${orderId}/status`, 
        { status },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      fetchOrders();
      setMessage('Order status updated');
    } catch (error) {
      console.error('Error updating order:', error);
    }
  };

  const downloadCSV = async () => {
    try {
      const response = await axios.get('http://localhost:4000/api/orders/download/csv', {
        headers: { Authorization: `Bearer ${token}` },
        responseType: 'blob'
      });
      
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'orders.csv');
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (error) {
      console.error('Error downloading CSV:', error);
    }
  };

  if (!isLoggedIn) {
    return (
      <Layout title="Admin Login - Kora Noir">
        <section className="min-h-screen flex items-center justify-center px-4">
          <div className="max-w-md w-full bg-kora-gray p-8 rounded-lg">
            <h1 className="luxury-text text-3xl text-white mb-8 text-center">ADMIN LOGIN</h1>
            
            {message && (
              <div className="mb-4 p-3 bg-kora-gold text-black text-center elegant-text text-sm">
                {message}
              </div>
            )}
            
            <form onSubmit={handleLogin} className="space-y-6">
              <div>
                <input
                  type="text"
                  placeholder="Username"
                  value={loginData.username}
                  onChange={(e) => setLoginData(prev => ({ ...prev, username: e.target.value }))}
                  className="input-luxury w-full"
                  required
                />
              </div>
              
              <div>
                <input
                  type="password"
                  placeholder="Password"
                  value={loginData.password}
                  onChange={(e) => setLoginData(prev => ({ ...prev, password: e.target.value }))}
                  className="input-luxury w-full"
                  required
                />
              </div>
              
              <button
                type="submit"
                disabled={loading}
                className="btn-primary w-full disabled:opacity-50"
              >
                {loading ? 'LOGGING IN...' : 'LOGIN'}
              </button>
            </form>
            
            <div className="mt-8 text-center">
              <p className="text-gray-400 elegant-text text-xs">
                Default: admin / admin123
              </p>
            </div>
          </div>
        </section>
      </Layout>
    );
  }

  return (
    <Layout title="Admin Dashboard - Kora Noir">
      <section className="py-8 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <h1 className="luxury-text text-4xl text-white">ADMIN DASHBOARD</h1>
            <button onClick={handleLogout} className="btn-secondary">
              LOGOUT
            </button>
          </div>

          {message && (
            <div className="mb-6 p-4 bg-kora-gold text-black text-center elegant-text">
              {message}
            </div>
          )}

          <div className="flex space-x-1 mb-8 border-b border-gray-700">
            <button
              onClick={() => setActiveTab('products')}
              className={`px-6 py-3 elegant-text text-sm uppercase tracking-wider transition-colors ${
                activeTab === 'products' 
                  ? 'text-white border-b-2 border-white' 
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              PRODUCTS
            </button>
            <button
              onClick={() => setActiveTab('orders')}
              className={`px-6 py-3 elegant-text text-sm uppercase tracking-wider transition-colors ${
                activeTab === 'orders' 
                  ? 'text-white border-b-2 border-white' 
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              ORDERS
            </button>
          </div>

          {activeTab === 'products' && (
            <div className="bg-kora-gray rounded-lg p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="luxury-text text-2xl text-white">PRODUCTS</h2>
                <button className="btn-primary">
                  ADD PRODUCT
                </button>
              </div>
              
              <div className="overflow-x-auto">
                <table className="w-full text-white">
                  <thead className="border-b border-gray-700">
                    <tr>
                      <th className="text-left py-3 px-4 elegant-text text-sm uppercase">Name</th>
                      <th className="text-left py-3 px-4 elegant-text text-sm uppercase">Price</th>
                      <th className="text-left py-3 px-4 elegant-text text-sm uppercase">Status</th>
                      <th className="text-left py-3 px-4 elegant-text text-sm uppercase">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map((product) => (
                      <tr key={product._id} className="border-b border-gray-800">
                        <td className="py-3 px-4">{product.name}</td>
                        <td className="py-3 px-4">KES {product.price.toLocaleString()}</td>
                        <td className="py-3 px-4">
                          <span className={`px-2 py-1 text-xs elegant-text ${
                            product.isActive 
                              ? 'bg-green-600 text-white' 
                              : 'bg-red-600 text-white'
                          }`}>
                            {product.isActive ? 'Active' : 'Disabled'}
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex space-x-2">
                            <button className="btn-secondary text-xs py-2 px-4">
                              EDIT
                            </button>
                            <button className="btn-secondary text-xs py-2 px-4">
                              {product.isActive ? 'DISABLE' : 'ENABLE'}
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'orders' && (
            <div className="bg-kora-gray rounded-lg p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="luxury-text text-2xl text-white">ORDERS</h2>
                <button onClick={downloadCSV} className="btn-primary">
                  DOWNLOAD CSV
                </button>
              </div>
              
              <div className="overflow-x-auto">
                <table className="w-full text-white">
                  <thead className="border-b border-gray-700">
                    <tr>
                      <th className="text-left py-3 px-4 elegant-text text-sm uppercase">Customer</th>
                      <th className="text-left py-3 px-4 elegant-text text-sm uppercase">Phone</th>
                      <th className="text-left py-3 px-4 elegant-text text-sm uppercase">Product</th>
                      <th className="text-left py-3 px-4 elegant-text text-sm uppercase">Size</th>
                      <th className="text-left py-3 px-4 elegant-text text-sm uppercase">Amount</th>
                      <th className="text-left py-3 px-4 elegant-text text-sm uppercase">Status</th>
                      <th className="text-left py-3 px-4 elegant-text text-sm uppercase">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map((order) => (
                      <tr key={order._id} className="border-b border-gray-800">
                        <td className="py-3 px-4">{order.customerName}</td>
                        <td className="py-3 px-4">{order.customerPhone}</td>
                        <td className="py-3 px-4">{order.product.name}</td>
                        <td className="py-3 px-4">{order.size}</td>
                        <td className="py-3 px-4">KES {order.totalAmount.toLocaleString()}</td>
                        <td className="py-3 px-4">
                          <span className={`px-2 py-1 text-xs elegant-text ${
                            order.status === 'Delivered' 
                              ? 'bg-green-600 text-white'
                              : order.status === 'Confirmed'
                              ? 'bg-blue-600 text-white'
                              : 'bg-yellow-600 text-black'
                          }`}>
                            {order.status}
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <select
                            value={order.status}
                            onChange={(e) => updateOrderStatus(order._id, e.target.value)}
                            className="bg-kora-black text-white border border-gray-600 px-2 py-1 text-sm"
                          >
                            <option value="Pending">Pending</option>
                            <option value="Confirmed">Confirmed</option>
                            <option value="Delivered">Delivered</option>
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default AdminPage;
