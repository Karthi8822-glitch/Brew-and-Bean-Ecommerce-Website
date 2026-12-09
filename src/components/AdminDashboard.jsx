import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  LayoutDashboard,
  Coffee,
  Package,
  Users,
  MessageSquare,
  Plus,
  Trash2,
  Edit2,
  CheckCircle,
  AlertCircle,
  TrendingUp,
  IndianRupee,
  Upload,
  Search,
  Filter,
  Eye,
  LogOut
} from 'lucide-react';
import { supabase } from '../lib/supabaseClient';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

export const AdminDashboard = ({ isOpen, onClose }) => {
  const { profile, signOut } = useAuth();
  const { showToast } = useCart();

  const [activeTab, setActiveTab] = useState('overview'); // 'overview' | 'products' | 'orders' | 'customers' | 'reviews'
  const [loading, setLoading] = useState(true);

  // Stats
  const [stats, setStats] = useState({
    totalOrders: 0,
    totalRevenue: 0,
    totalProducts: 0,
    totalCustomers: 0,
  });

  // Data lists
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [reviews, setReviews] = useState([]);

  // Product modal (Create / Edit)
  const [productModalOpen, setProductModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [productForm, setProductForm] = useState({
    name: '',
    category: 'hot',
    price: '',
    description: '',
    notes: '',
    intensity: '3 / 5',
    image_url: '',
    is_available: true,
    is_featured: false
  });
  const [uploadingImage, setUploadingImage] = useState(false);

  // Order status filter
  const [orderFilter, setOrderFilter] = useState('all');

  useEffect(() => {
    if (!isOpen) return;
    fetchAllData();
  }, [isOpen]);

  const fetchAllData = async () => {
    setLoading(true);
    try {
      // 1. Fetch products
      const { data: prodData } = await supabase
        .from('products')
        .select('*')
        .order('created_at', { ascending: false });
      setProducts(prodData || []);

      // 2. Fetch orders
      const { data: ordData } = await supabase
        .from('orders')
        .select(`
          *,
          order_items (
            *,
            products (name)
          )
        `)
        .order('created_at', { ascending: false });
      setOrders(ordData || []);

      // 3. Fetch customers
      const { data: custData } = await supabase
        .from('profiles')
        .select('*')
        .order('created_at', { ascending: false });
      setCustomers(custData || []);

      // 4. Fetch reviews
      const { data: revData } = await supabase
        .from('reviews')
        .select('*')
        .order('created_at', { ascending: false });
      setReviews(revData || []);

      // Calculate stats
      const totalRev = (ordData || []).reduce((acc, curr) => acc + Number(curr.total_amount || 0), 0);
      setStats({
        totalOrders: (ordData || []).length,
        totalRevenue: Math.round(totalRev),
        totalProducts: (prodData || []).length,
        totalCustomers: (custData || []).length
      });
    } catch (err) {
      console.error('Error loading admin metrics:', err);
    } finally {
      setLoading(false);
    }
  };

  // Image Upload to Supabase Storage Bucket
  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setUploadingImage(true);
      const fileExt = file.name.split('.').pop();
      const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`;
      const filePath = `products/${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from('product-images')
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      const { data: { publicUrl } } = supabase.storage
        .from('product-images')
        .getPublicUrl(filePath);

      setProductForm(prev => ({ ...prev, image_url: publicUrl }));
      showToast('Image uploaded successfully to Supabase Storage!');
    } catch (err) {
      console.error('Image upload failed:', err);
      showToast('Failed to upload image. Please try again.', 'info');
    } finally {
      setUploadingImage(false);
    }
  };

  // Save product
  const handleSaveProduct = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        name: productForm.name,
        category: productForm.category,
        price: parseFloat(productForm.price),
        description: productForm.description,
        notes: productForm.notes,
        intensity: productForm.intensity,
        image_url: productForm.image_url || 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80',
        is_available: productForm.is_available,
        is_featured: productForm.is_featured
      };

      if (editingProduct) {
        const { error } = await supabase
          .from('products')
          .update(payload)
          .eq('id', editingProduct.id);
        if (error) throw error;
        showToast(`Updated ${productForm.name}`);
      } else {
        const { error } = await supabase
          .from('products')
          .insert([payload]);
        if (error) throw error;
        showToast(`Created new product ${productForm.name}`);
      }

      setProductModalOpen(false);
      setEditingProduct(null);
      fetchAllData();
    } catch (err) {
      console.error('Error saving product:', err);
      showToast('Failed to save product: ' + err.message, 'info');
    }
  };

  // Delete product
  const handleDeleteProduct = async (id, name) => {
    if (!window.confirm(`Are you sure you want to remove ${name}?`)) return;
    try {
      const { error } = await supabase.from('products').delete().eq('id', id);
      if (error) throw error;
      showToast(`Removed ${name}`, 'info');
      fetchAllData();
    } catch (err) {
      console.error('Error deleting product:', err);
      showToast('Cannot delete product: ' + err.message, 'info');
    }
  };

  // Update order status
  const handleUpdateOrderStatus = async (orderId, newStatus) => {
    try {
      const { error } = await supabase
        .from('orders')
        .update({ order_status: newStatus })
        .eq('id', orderId);

      if (error) throw error;
      showToast(`Order status updated to ${newStatus}`);
      setOrders(prev => prev.map(o => o.id === orderId ? { ...o, order_status: newStatus } : o));
    } catch (err) {
      console.error('Error updating order:', err);
      showToast('Failed to update order status', 'info');
    }
  };

  // Delete review
  const handleDeleteReview = async (reviewId) => {
    if (!window.confirm('Delete this customer review?')) return;
    try {
      const { error } = await supabase.from('reviews').delete().eq('id', reviewId);
      if (error) throw error;
      showToast('Review deleted', 'info');
      setReviews(prev => prev.filter(r => r.id !== reviewId));
    } catch (err) {
      console.error('Error deleting review:', err);
      showToast('Failed to delete review', 'info');
    }
  };

  if (!isOpen) return null;

  const filteredOrders = orderFilter === 'all'
    ? orders
    : orders.filter(o => o.order_status === orderFilter);

  const getStatusBadge = (status) => {
    const map = {
      Pending: 'bg-amber-100 text-amber-800',
      Confirmed: 'bg-blue-100 text-blue-800',
      Preparing: 'bg-orange-100 text-orange-800',
      Ready: 'bg-purple-100 text-purple-800',
      'Out for Delivery': 'bg-indigo-100 text-indigo-800',
      Delivered: 'bg-emerald-100 text-emerald-800',
      Cancelled: 'bg-rose-100 text-rose-800',
    };
    return map[status] || 'bg-stone-100 text-stone-800';
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-[#24150F]/80 backdrop-blur-md"
      />

      {/* Main Admin Console */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="relative z-10 w-full max-w-6xl bg-[#FFFDF8] rounded-3xl border border-[#F5EBDD] shadow-2xl overflow-hidden flex flex-col h-[90vh]"
      >
        {/* Top Header Bar */}
        <div className="px-6 py-4 bg-[#24150F] text-[#FFFDF8] flex items-center justify-between border-b border-[#593A2B]/40">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-[#B87945] flex items-center justify-center text-[#24150F]">
              <Coffee className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-serif text-lg font-bold">BREW & BEAN Command Console</h2>
                <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-bold">
                  Supabase Live
                </span>
              </div>
              <p className="text-[11px] text-[#F5EBDD]/60 font-sans">
                Administrator: {profile?.full_name || 'Head Barista'}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full text-stone-300 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Admin Navigation Tabs */}
        <div className="px-6 py-3 bg-[#F5EBDD]/40 border-b border-[#F5EBDD] flex flex-wrap items-center gap-2 text-xs font-semibold">
          {[
            { id: 'overview', label: 'Overview', icon: LayoutDashboard },
            { id: 'products', label: `Products (${products.length})`, icon: Coffee },
            { id: 'orders', label: `Orders (${orders.length})`, icon: Package },
            { id: 'customers', label: `Patrons (${customers.length})`, icon: Users },
            { id: 'reviews', label: `Reviews (${reviews.length})`, icon: MessageSquare },
          ].map(tab => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl transition-all ${
                  isActive
                    ? 'bg-[#24150F] text-white shadow-sm'
                    : 'text-[#593A2B] hover:bg-white hover:text-[#24150F]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab Content Container */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {loading ? (
            <div className="py-20 flex flex-col items-center justify-center gap-3 text-xs text-[#593A2B]">
              <div className="w-8 h-8 border-2 border-[#B87945] border-t-transparent rounded-full animate-spin" />
              <span>Fetching live database records from Supabase...</span>
            </div>
          ) : (
            <>
              {/* TAB 1: OVERVIEW */}
              {activeTab === 'overview' && (
                <div className="space-y-6">
                  {/* Metric Cards */}
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="p-5 rounded-2xl bg-white border border-[#F5EBDD] shadow-sm">
                      <span className="text-[11px] text-stone-400 font-bold uppercase block mb-1">
                        Total Orders
                      </span>
                      <p className="font-serif text-3xl font-bold text-[#24150F]">{stats.totalOrders}</p>
                    </div>
                    <div className="p-5 rounded-2xl bg-white border border-[#F5EBDD] shadow-sm">
                      <span className="text-[11px] text-stone-400 font-bold uppercase block mb-1">
                        Gross Revenue
                      </span>
                      <p className="font-serif text-3xl font-bold text-[#B87945]">₹{stats.totalRevenue}</p>
                    </div>
                    <div className="p-5 rounded-2xl bg-white border border-[#F5EBDD] shadow-sm">
                      <span className="text-[11px] text-stone-400 font-bold uppercase block mb-1">
                        Active Products
                      </span>
                      <p className="font-serif text-3xl font-bold text-[#24150F]">{stats.totalProducts}</p>
                    </div>
                    <div className="p-5 rounded-2xl bg-white border border-[#F5EBDD] shadow-sm">
                      <span className="text-[11px] text-stone-400 font-bold uppercase block mb-1">
                        Registered Patrons
                      </span>
                      <p className="font-serif text-3xl font-bold text-[#24150F]">{stats.totalCustomers}</p>
                    </div>
                  </div>

                  {/* Recent Orders in Overview */}
                  <div className="bg-white rounded-2xl p-5 border border-[#F5EBDD] shadow-sm">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-serif font-bold text-base text-[#24150F]">Recent Customer Orders</h3>
                      <button
                        onClick={() => setActiveTab('orders')}
                        className="text-xs text-[#B87945] font-semibold hover:underline"
                      >
                        View all orders →
                      </button>
                    </div>

                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs">
                        <thead>
                          <tr className="border-b border-[#F5EBDD] text-stone-400 uppercase text-[10px]">
                            <th className="pb-2">Order #</th>
                            <th className="pb-2">Customer</th>
                            <th className="pb-2">Type</th>
                            <th className="pb-2">Total</th>
                            <th className="pb-2">Status</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#F5EBDD]/60">
                          {orders.slice(0, 5).map((o) => (
                            <tr key={o.id} className="hover:bg-[#F5EBDD]/20">
                              <td className="py-2.5 font-mono font-bold text-[#24150F]">
                                #{o.order_number || o.id.slice(0, 8)}
                              </td>
                              <td className="py-2.5 font-medium">{o.customer_name}</td>
                              <td className="py-2.5 capitalize">{o.order_type}</td>
                              <td className="py-2.5 font-bold text-[#B87945]">₹{o.total_amount}</td>
                              <td className="py-2.5">
                                <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${getStatusBadge(o.order_status)}`}>
                                  {o.order_status}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 2: PRODUCTS */}
              {activeTab === 'products' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-serif font-bold text-lg text-[#24150F]">Menu Catalog</h3>
                      <p className="text-xs text-[#593A2B]">Managed dynamically in PostgreSQL via Supabase</p>
                    </div>

                    <button
                      onClick={() => {
                        setEditingProduct(null);
                        setProductForm({
                          name: '',
                          category: 'hot',
                          price: '',
                          description: '',
                          notes: '',
                          intensity: '3 / 5',
                          image_url: '',
                          is_available: true,
                          is_featured: false
                        });
                        setProductModalOpen(true);
                      }}
                      className="px-4 py-2 rounded-full bg-[#24150F] hover:bg-[#B87945] text-white text-xs font-bold flex items-center gap-1.5 shadow-sm transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Add New Coffee</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {products.map((p) => (
                      <div
                        key={p.id}
                        className="p-4 rounded-2xl bg-white border border-[#F5EBDD] shadow-sm flex gap-3 justify-between"
                      >
                        <img
                          src={p.image_url}
                          alt={p.name}
                          className="w-16 h-16 rounded-xl object-cover flex-shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-1">
                            <h4 className="font-serif font-bold text-sm text-[#24150F] truncate">{p.name}</h4>
                            <span className="font-bold text-xs text-[#B87945]">₹{p.price}</span>
                          </div>
                          <p className="text-[11px] text-stone-400 capitalize">{p.category} • {p.intensity || '3/5'}</p>
                          <div className="flex items-center gap-2 mt-2">
                            <button
                              onClick={() => {
                                setEditingProduct(p);
                                setProductForm({
                                  name: p.name,
                                  category: p.category,
                                  price: p.price,
                                  description: p.description || '',
                                  notes: p.notes || '',
                                  intensity: p.intensity || '3 / 5',
                                  image_url: p.image_url || '',
                                  is_available: p.is_available,
                                  is_featured: p.is_featured
                                });
                                setProductModalOpen(true);
                              }}
                              className="p-1 rounded text-stone-400 hover:text-[#24150F]"
                            >
                              <Edit2 className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => handleDeleteProduct(p.id, p.name)}
                              className="p-1 rounded text-stone-400 hover:text-red-500"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 3: ORDERS */}
              {activeTab === 'orders' && (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h3 className="font-serif font-bold text-lg text-[#24150F]">Order Management</h3>
                      <p className="text-xs text-[#593A2B]">Update live status to notify customer in real time</p>
                    </div>

                    {/* Filter Status */}
                    <div className="flex items-center gap-1 overflow-x-auto text-xs">
                      {['all', 'Pending', 'Confirmed', 'Preparing', 'Ready', 'Out for Delivery', 'Delivered', 'Cancelled'].map(st => (
                        <button
                          key={st}
                          onClick={() => setOrderFilter(st)}
                          className={`px-2.5 py-1 rounded-lg transition-colors ${
                            orderFilter === st
                              ? 'bg-[#24150F] text-white font-bold'
                              : 'bg-white border border-[#F5EBDD] text-[#593A2B]'
                          }`}
                        >
                          {st}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-3">
                    {filteredOrders.map((o) => (
                      <div
                        key={o.id}
                        className="p-5 rounded-2xl bg-white border border-[#F5EBDD] shadow-sm space-y-3"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <div>
                            <span className="font-mono font-bold text-sm text-[#24150F]">
                              #{o.order_number || o.id.slice(0, 8)}
                            </span>
                            <span className="text-xs text-stone-400 ml-2">
                              {new Date(o.created_at).toLocaleString()}
                            </span>
                          </div>

                          <div className="flex items-center gap-2">
                            <span className="text-xs font-bold text-[#B87945] mr-2">
                              ₹{o.total_amount}
                            </span>
                            {/* Status changer select */}
                            <select
                              value={o.order_status}
                              onChange={(e) => handleUpdateOrderStatus(o.id, e.target.value)}
                              className={`px-3 py-1 rounded-full text-xs font-bold cursor-pointer ${getStatusBadge(o.order_status)} border-0 outline-none`}
                            >
                              <option value="Pending">Pending</option>
                              <option value="Confirmed">Confirmed</option>
                              <option value="Preparing">Preparing</option>
                              <option value="Ready">Ready</option>
                              <option value="Out for Delivery">Out for Delivery</option>
                              <option value="Delivered">Delivered</option>
                              <option value="Cancelled">Cancelled</option>
                            </select>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-[#593A2B] bg-[#FFFDF8] p-3 rounded-xl border border-[#F5EBDD]">
                          <div>
                            <span className="text-[10px] text-stone-400 block uppercase">Customer</span>
                            <span className="font-semibold text-[#24150F]">{o.customer_name}</span>
                          </div>
                          <div>
                            <span className="text-[10px] text-stone-400 block uppercase">Phone</span>
                            <span>{o.phone}</span>
                          </div>
                          <div>
                            <span className="text-[10px] text-stone-400 block uppercase">Address / Note</span>
                            <span className="truncate block">{o.delivery_address}</span>
                          </div>
                        </div>

                        {/* Items */}
                        <div className="text-xs text-[#593A2B] pt-1">
                          <span className="text-[10px] text-stone-400 uppercase font-bold block mb-1">Items</span>
                          <div className="flex flex-wrap gap-2">
                            {o.order_items?.map((it) => (
                              <span key={it.id} className="px-2 py-1 rounded-lg bg-[#F5EBDD]/50 border border-[#F5EBDD]">
                                {it.products?.name} × {it.quantity} (₹{it.subtotal})
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 4: CUSTOMERS */}
              {activeTab === 'customers' && (
                <div className="bg-white rounded-2xl p-5 border border-[#F5EBDD] shadow-sm">
                  <h3 className="font-serif font-bold text-base text-[#24150F] mb-4">Registered Patrons & Roles</h3>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead>
                        <tr className="border-b border-[#F5EBDD] text-stone-400 uppercase text-[10px]">
                          <th className="pb-2">Name</th>
                          <th className="pb-2">Email</th>
                          <th className="pb-2">Phone</th>
                          <th className="pb-2">Role</th>
                          <th className="pb-2">Joined</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#F5EBDD]/60">
                        {customers.map((c) => (
                          <tr key={c.id}>
                            <td className="py-2.5 font-bold text-[#24150F]">{c.full_name || 'Anonymous Patron'}</td>
                            <td className="py-2.5 text-stone-500">{c.email}</td>
                            <td className="py-2.5">{c.phone || '—'}</td>
                            <td className="py-2.5">
                              <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                                c.role === 'admin' ? 'bg-purple-100 text-purple-800' : 'bg-stone-100 text-stone-700'
                              }`}>
                                {c.role}
                              </span>
                            </td>
                            <td className="py-2.5 text-stone-400">{new Date(c.created_at).toLocaleDateString()}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* TAB 5: REVIEWS */}
              {activeTab === 'reviews' && (
                <div className="space-y-4">
                  <h3 className="font-serif font-bold text-lg text-[#24150F]">Community Reviews</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {reviews.map((r) => (
                      <div key={r.id} className="p-4 rounded-2xl bg-white border border-[#F5EBDD] shadow-sm flex flex-col justify-between">
                        <div>
                          <div className="flex items-center justify-between mb-2">
                            <span className="font-serif font-bold text-sm text-[#24150F]">{r.customer_name}</span>
                            <span className="text-amber-500 text-xs">★ {r.rating} / 5</span>
                          </div>
                          {r.title && <h5 className="font-bold text-xs text-[#24150F] mb-1">"{r.title}"</h5>}
                          <p className="text-xs text-[#593A2B] italic font-serif">"{r.comment}"</p>
                        </div>
                        <div className="mt-3 pt-2 border-t border-[#F5EBDD] flex justify-between items-center text-[10px] text-stone-400">
                          <span>{new Date(r.created_at).toLocaleDateString()}</span>
                          <button
                            onClick={() => handleDeleteReview(r.id)}
                            className="text-red-500 hover:underline flex items-center gap-1"
                          >
                            <Trash2 className="w-3 h-3" />
                            <span>Remove</span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </motion.div>

      {/* Product Add / Edit Modal */}
      {productModalOpen && (
        <div className="fixed inset-0 z-60 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setProductModalOpen(false)} />
          <div className="relative z-10 w-full max-w-lg bg-[#FFFDF8] rounded-3xl p-6 border border-[#F5EBDD] shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-2 border-b border-[#F5EBDD]">
              <h3 className="font-serif font-bold text-lg text-[#24150F]">
                {editingProduct ? 'Edit Coffee Product' : 'Add New Artisan Roast'}
              </h3>
              <button onClick={() => setProductModalOpen(false)} className="text-stone-400 hover:text-black">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="space-y-3">
              <div>
                <label className="text-xs font-semibold text-[#24150F] block mb-1">Product Name *</label>
                <input
                  type="text"
                  required
                  value={productForm.name}
                  onChange={(e) => setProductForm({ ...productForm, name: e.target.value })}
                  placeholder="e.g. Ethiopian Yirgacheffe Pour Over"
                  className="w-full px-3 py-2 rounded-xl border border-[#F5EBDD] text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-[#24150F] block mb-1">Category *</label>
                  <select
                    value={productForm.category}
                    onChange={(e) => setProductForm({ ...productForm, category: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-[#F5EBDD] text-xs"
                  >
                    <option value="hot">Hot Coffee</option>
                    <option value="cold">Cold Coffee</option>
                    <option value="specialty">Specialty Brew</option>
                    <option value="bakery">Artisanal Bakery</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-[#24150F] block mb-1">Price in ₹ *</label>
                  <input
                    type="number"
                    step="1"
                    required
                    value={productForm.price}
                    onChange={(e) => setProductForm({ ...productForm, price: e.target.value })}
                    placeholder="190"
                    className="w-full px-3 py-2 rounded-xl border border-[#F5EBDD] text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-[#24150F] block mb-1">Short Description</label>
                <textarea
                  rows={2}
                  value={productForm.description}
                  onChange={(e) => setProductForm({ ...productForm, description: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-[#F5EBDD] text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-[#24150F] block mb-1">Flavor Notes</label>
                  <input
                    type="text"
                    value={productForm.notes}
                    onChange={(e) => setProductForm({ ...productForm, notes: e.target.value })}
                    placeholder="Bergamot, Honey, Peach"
                    className="w-full px-3 py-2 rounded-xl border border-[#F5EBDD] text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-[#24150F] block mb-1">Roast Intensity</label>
                  <input
                    type="text"
                    value={productForm.intensity}
                    onChange={(e) => setProductForm({ ...productForm, intensity: e.target.value })}
                    placeholder="4 / 5"
                    className="w-full px-3 py-2 rounded-xl border border-[#F5EBDD] text-xs"
                  />
                </div>
              </div>

              {/* Image Upload & Storage Integration */}
              <div>
                <label className="text-xs font-semibold text-[#24150F] block mb-1">Product Image</label>
                <div className="flex gap-2 items-center">
                  <input
                    type="text"
                    value={productForm.image_url}
                    onChange={(e) => setProductForm({ ...productForm, image_url: e.target.value })}
                    placeholder="https://..."
                    className="flex-1 px-3 py-2 rounded-xl border border-[#F5EBDD] text-xs"
                  />
                  <label className="px-3 py-2 rounded-xl bg-[#F5EBDD] hover:bg-[#B87945] hover:text-white text-xs font-semibold cursor-pointer transition-colors flex items-center gap-1">
                    <Upload className="w-3.5 h-3.5" />
                    <span>{uploadingImage ? 'Uploading...' : 'Upload'}</span>
                    <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                  </label>
                </div>
              </div>

              <div className="flex gap-4 pt-2">
                <label className="flex items-center gap-2 text-xs text-[#24150F] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={productForm.is_available}
                    onChange={(e) => setProductForm({ ...productForm, is_available: e.target.checked })}
                    className="accent-[#B87945]"
                  />
                  <span>In Stock</span>
                </label>
                <label className="flex items-center gap-2 text-xs text-[#24150F] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={productForm.is_featured}
                    onChange={(e) => setProductForm({ ...productForm, is_featured: e.target.checked })}
                    className="accent-[#B87945]"
                  />
                  <span>Feature in Best Sellers</span>
                </label>
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-[#F5EBDD]">
                <button
                  type="button"
                  onClick={() => setProductModalOpen(false)}
                  className="px-4 py-2 rounded-full border border-stone-300 text-xs font-bold text-stone-600"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-full bg-[#24150F] text-white text-xs font-bold hover:bg-[#B87945]"
                >
                  Save Product
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
