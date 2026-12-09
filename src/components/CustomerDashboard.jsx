import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Package, Clock, MapPin, Phone, User, CheckCircle2, ChevronDown, ChevronUp, RefreshCw, LogOut, Coffee } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { supabase } from '../lib/supabaseClient';

export const CustomerDashboard = ({ isOpen, onClose }) => {
  const { user, profile, signOut, updateProfile } = useAuth();
  const { showToast } = useCart();

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expandedOrder, setExpandedOrder] = useState(null);
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');

  useEffect(() => {
    if (profile) {
      setFullName(profile.full_name || '');
      setPhone(profile.phone || '');
    }
  }, [profile]);

  useEffect(() => {
    if (!isOpen || !user) return;

    fetchOrders();

    // Setup Realtime listener for order status changes
    const channel = supabase
      .channel(`customer-orders-${user.id}`)
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'orders',
          filter: `user_id=eq.${user.id}`
        },
        () => {
          fetchOrders();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [isOpen, user]);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('orders')
        .select(`
          *,
          order_items (
            *,
            products (name, image_url)
          )
        `)
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setOrders(data || []);
    } catch (err) {
      console.error('Error fetching customer orders:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    try {
      await updateProfile({ full_name: fullName, phone });
      showToast('Profile updated successfully!');
      setIsEditingProfile(false);
    } catch (err) {
      console.error('Failed to update profile:', err);
      showToast('Failed to update profile', 'info');
    }
  };

  if (!isOpen) return null;

  const getStatusBadge = (status) => {
    const map = {
      Pending: 'bg-amber-100 text-amber-800 border-amber-300',
      Confirmed: 'bg-blue-100 text-blue-800 border-blue-300',
      Preparing: 'bg-orange-100 text-orange-800 border-orange-300',
      Ready: 'bg-purple-100 text-purple-800 border-purple-300',
      'Out for Delivery': 'bg-indigo-100 text-indigo-800 border-indigo-300',
      Delivered: 'bg-emerald-100 text-emerald-800 border-emerald-300',
      Cancelled: 'bg-rose-100 text-rose-800 border-rose-300',
    };
    return map[status] || 'bg-stone-100 text-stone-800 border-stone-300';
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-[#24150F]/75 backdrop-blur-sm"
      />

      {/* Modal Dialog */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="relative z-10 w-full max-w-3xl bg-[#FFFDF8] rounded-3xl border border-[#F5EBDD] shadow-2xl overflow-hidden flex flex-col max-h-[88vh]"
      >
        {/* Header */}
        <div className="px-6 py-5 bg-[#24150F] text-[#FFFDF8] flex items-center justify-between border-b border-[#593A2B]/40">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#B87945] flex items-center justify-center text-[#24150F]">
              <User className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-serif text-xl font-bold">Patron Portal</h2>
              <p className="text-xs text-[#F5EBDD]/70 font-sans">
                {profile?.full_name || user?.email} • {profile?.role === 'admin' ? 'Barista Admin' : 'Valued Patron'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                signOut();
                onClose();
              }}
              className="p-2 rounded-full text-stone-300 hover:text-white hover:bg-white/10 transition-colors"
              title="Sign Out"
            >
              <LogOut className="w-4 h-4" />
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-full text-stone-300 hover:text-white hover:bg-white/10 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          
          {/* Profile Card */}
          <div className="p-5 rounded-2xl bg-white border border-[#F5EBDD] shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-serif font-bold text-base text-[#24150F]">Your Account Details</h3>
              <button
                onClick={() => setIsEditingProfile(!isEditingProfile)}
                className="text-xs font-semibold text-[#B87945] hover:underline"
              >
                {isEditingProfile ? 'Cancel' : 'Edit Profile'}
              </button>
            </div>

            {isEditingProfile ? (
              <form onSubmit={handleUpdateProfile} className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div>
                  <label className="text-[11px] font-semibold text-[#593A2B] block mb-1">Full Name</label>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-[#F5EBDD] text-xs"
                    required
                  />
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-[#593A2B] block mb-1">Phone</label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-[#F5EBDD] text-xs"
                  />
                </div>
                <div className="sm:col-span-2 flex justify-end gap-2 pt-2">
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-full bg-[#24150F] text-white text-xs font-bold"
                  >
                    Save Changes
                  </button>
                </div>
              </form>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-[#593A2B]">
                <div>
                  <span className="text-[10px] text-stone-400 block uppercase">Email</span>
                  <span className="font-medium text-[#24150F]">{user?.email}</span>
                </div>
                <div>
                  <span className="text-[10px] text-stone-400 block uppercase">Phone</span>
                  <span className="font-medium text-[#24150F]">{profile?.phone || 'Not provided'}</span>
                </div>
                <div>
                  <span className="text-[10px] text-stone-400 block uppercase">Member Since</span>
                  <span className="font-medium text-[#24150F]">
                    {new Date(profile?.created_at || Date.now()).toLocaleDateString()}
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Orders Section */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Package className="w-5 h-5 text-[#B87945]" />
                <h3 className="font-serif font-bold text-lg text-[#24150F]">Your Orders & Live Status</h3>
              </div>
              <button
                onClick={fetchOrders}
                className="p-1.5 rounded-lg text-stone-400 hover:text-[#24150F] transition-colors"
                title="Refresh orders"
              >
                <RefreshCw className="w-4 h-4" />
              </button>
            </div>

            {loading ? (
              <div className="py-12 text-center text-xs text-[#593A2B] flex flex-col items-center gap-2">
                <div className="w-6 h-6 border-2 border-[#B87945] border-t-transparent rounded-full animate-spin" />
                <span>Loading your orders...</span>
              </div>
            ) : orders.length === 0 ? (
              <div className="p-8 rounded-2xl bg-white border border-[#F5EBDD] text-center space-y-3">
                <Coffee className="w-10 h-10 text-stone-300 mx-auto" />
                <h4 className="font-serif font-bold text-base text-[#24150F]">No orders yet</h4>
                <p className="text-xs text-[#593A2B]">
                  Treat yourself to our single-origin roasts! Your fresh orders will appear here in real time.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {orders.map((order) => {
                  const isExpanded = expandedOrder === order.id;
                  return (
                    <div
                      key={order.id}
                      className="bg-white rounded-2xl border border-[#F5EBDD] shadow-sm overflow-hidden"
                    >
                      {/* Order Summary Bar */}
                      <div
                        onClick={() => setExpandedOrder(isExpanded ? null : order.id)}
                        className="p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4 cursor-pointer hover:bg-[#F5EBDD]/20 transition-colors"
                      >
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="font-mono font-bold text-xs text-[#24150F]">
                              #{order.order_number || order.id.slice(0, 8)}
                            </span>
                            <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${getStatusBadge(order.order_status)}`}>
                              {order.order_status}
                            </span>
                            <span className="text-[11px] text-stone-400 capitalize">
                              • {order.order_type}
                            </span>
                          </div>
                          <p className="text-[11px] text-stone-400">
                            {new Date(order.created_at).toLocaleString('en-IN', {
                              dateStyle: 'medium',
                              timeStyle: 'short'
                            })}
                          </p>
                        </div>

                        <div className="flex items-center gap-4">
                          <span className="font-serif font-bold text-base text-[#B87945]">
                            ₹{order.total_amount}
                          </span>
                          {isExpanded ? (
                            <ChevronUp className="w-4 h-4 text-stone-400" />
                          ) : (
                            <ChevronDown className="w-4 h-4 text-stone-400" />
                          )}
                        </div>
                      </div>

                      {/* Expandable Order Details */}
                      {isExpanded && (
                        <div className="px-5 pb-5 pt-2 border-t border-[#F5EBDD] space-y-4 bg-[#FFFDF8]">
                          {/* Items List */}
                          <div className="space-y-2">
                            <span className="text-[11px] uppercase tracking-wider text-stone-400 font-bold block">
                              Order Items
                            </span>
                            {order.order_items?.map((item) => (
                              <div
                                key={item.id}
                                className="flex items-center justify-between text-xs py-1.5 border-b border-[#F5EBDD]/60 last:border-0"
                              >
                                <div className="flex items-center gap-3">
                                  {item.products?.image_url && (
                                    <img
                                      src={item.products.image_url}
                                      alt={item.products?.name}
                                      className="w-8 h-8 rounded-lg object-cover"
                                    />
                                  )}
                                  <div>
                                    <span className="font-semibold text-[#24150F]">
                                      {item.products?.name || 'Artisan Coffee'}
                                    </span>
                                    <span className="text-stone-400 ml-2">× {item.quantity}</span>
                                  </div>
                                </div>
                                <span className="font-medium text-[#24150F]">₹{item.subtotal}</span>
                              </div>
                            ))}
                          </div>

                          {/* Address & Delivery */}
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs text-[#593A2B]">
                            <div className="flex items-start gap-2">
                              <MapPin className="w-3.5 h-3.5 text-[#B87945] flex-shrink-0 mt-0.5" />
                              <div>
                                <span className="text-[10px] text-stone-400 block uppercase">Delivery / Table</span>
                                <span>{order.delivery_address}</span>
                              </div>
                            </div>
                            <div className="flex items-start gap-2">
                              <Phone className="w-3.5 h-3.5 text-[#B87945] flex-shrink-0 mt-0.5" />
                              <div>
                                <span className="text-[10px] text-stone-400 block uppercase">Contact Phone</span>
                                <span>{order.phone}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>

        </div>
      </motion.div>
    </div>
  );
};
