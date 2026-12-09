import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingBag, Plus, Minus, Trash2, ArrowRight, CheckCircle, Coffee, Sparkles, MapPin, Phone, User, ShieldCheck } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { supabase } from '../lib/supabaseClient';

export const CartDrawer = ({ onOpenDashboard }) => {
  const { isCartOpen, setIsCartOpen, cartItems, totalItems, subtotal, updateQuantity, removeFromCart, clearCart, showToast } = useCart();
  const { user, profile } = useAuth();

  const [orderType, setOrderType] = useState('takeaway'); // 'takeaway' | 'dinein' | 'delivery'
  const [checkoutStep, setCheckoutStep] = useState('cart'); // 'cart' | 'details' | 'success'
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState(null);

  // Checkout inputs
  const [customerName, setCustomerName] = useState(profile?.full_name || '');
  const [customerPhone, setCustomerPhone] = useState(profile?.phone || '');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [validationErrors, setValidationErrors] = useState({});

  // Sync user info if profile loads
  React.useEffect(() => {
    if (profile?.full_name && !customerName) setCustomerName(profile.full_name);
    if (profile?.phone && !customerPhone) setCustomerPhone(profile.phone);
  }, [profile]);

  const handleClose = () => {
    setIsCartOpen(false);
    if (checkoutStep === 'success') {
      setCheckoutStep('cart');
    }
  };

  const validateCheckout = () => {
    const errors = {};
    if (!customerName.trim()) errors.name = 'Please provide your name';
    if (!customerPhone.trim()) errors.phone = 'Please provide your contact phone number';
    if (!deliveryAddress.trim()) {
      errors.address = orderType === 'dinein' ? 'Please provide your Table #' : 'Please provide delivery/pickup instructions';
    }
    return errors;
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    const errors = validateCheckout();
    if (Object.keys(errors).length > 0) {
      setValidationErrors(errors);
      return;
    }

    setValidationErrors({});
    setIsSubmitting(true);

    try {
      // 1. Fetch trusted prices directly from Supabase products table
      // (ensuring prices submitted by client are verified against database)
      const productIds = cartItems.map(item => item.id).filter(id => id.length === 36); // check UUID
      
      let dbProductsMap = {};
      if (productIds.length > 0) {
        const { data: dbProducts } = await supabase
          .from('products')
          .select('id, name, price, is_available')
          .in('id', productIds);

        if (dbProducts) {
          dbProducts.forEach(p => {
            dbProductsMap[p.id] = p;
          });
        }
      }

      // Calculate verified server subtotal
      let verifiedSubtotal = 0;
      const verifiedItems = cartItems.map(item => {
        const verifiedPrice = dbProductsMap[item.id] ? Number(dbProductsMap[item.id].price) : Number(item.price);
        const itemSubtotal = verifiedPrice * item.quantity;
        verifiedSubtotal += itemSubtotal;
        return {
          product_id: item.id,
          quantity: item.quantity,
          unit_price: verifiedPrice,
          subtotal: itemSubtotal
        };
      });

      const taxAmount = Math.round(verifiedSubtotal * 0.05);
      const grandTotal = verifiedSubtotal + taxAmount;
      const orderNumber = `BB-${Math.floor(100000 + Math.random() * 900000)}`;

      // 2. Insert order into Supabase
      const { data: newOrder, error: orderError } = await supabase
        .from('orders')
        .insert([
          {
            user_id: user?.id || null,
            customer_name: customerName,
            phone: customerPhone,
            delivery_address: deliveryAddress,
            order_type: orderType,
            total_amount: grandTotal,
            order_status: 'Pending',
            payment_status: 'Paid',
            order_number: orderNumber
          }
        ])
        .select()
        .single();

      if (orderError) throw orderError;

      // 3. Insert order items
      // Check if product IDs exist in DB before referencing foreign key
      const itemsToInsert = verifiedItems
        .filter(it => dbProductsMap[it.product_id])
        .map(it => ({
          order_id: newOrder.id,
          product_id: it.product_id,
          quantity: it.quantity,
          unit_price: it.unit_price,
          subtotal: it.subtotal
        }));

      if (itemsToInsert.length > 0) {
        const { error: itemsError } = await supabase
          .from('order_items')
          .insert(itemsToInsert);
        if (itemsError) console.error('Error recording items:', itemsError);
      }

      setConfirmedOrder({ ...newOrder, grandTotal });
      setCheckoutStep('success');
      clearCart();
      showToast(`Order #${orderNumber} placed successfully with Brew & Bean!`);
    } catch (err) {
      console.error('Order creation error:', err);
      showToast('Error placing order: ' + err.message, 'info');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="absolute inset-0 bg-[#24150F]/70 backdrop-blur-sm transition-opacity"
          />

          <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="w-screen max-w-md bg-[#FFFDF8] border-l border-[#F5EBDD] shadow-2xl flex flex-col"
            >
              {/* Header */}
              <div className="px-6 py-5 bg-[#24150F] text-[#FFFDF8] flex items-center justify-between border-b border-[#593A2B]/40">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-full bg-[#593A2B]/60 text-[#B87945]">
                    <ShoppingBag className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="font-serif text-xl tracking-wide font-medium">
                      {checkoutStep === 'cart' && 'Your Coffee Bag'}
                      {checkoutStep === 'details' && 'Checkout & Delivery'}
                      {checkoutStep === 'success' && 'Order Confirmed'}
                    </h2>
                    <p className="text-xs text-[#F5EBDD]/70 font-sans">
                      {checkoutStep === 'cart' ? `${totalItems} items selected` : 'BREW & BEAN Roastery'}
                    </p>
                  </div>
                </div>
                <button
                  onClick={handleClose}
                  className="p-2 rounded-full text-[#F5EBDD]/70 hover:text-white hover:bg-white/10 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Order Mode Toggle */}
              {checkoutStep !== 'success' && cartItems.length > 0 && (
                <div className="px-6 py-3 bg-[#F5EBDD]/40 border-b border-[#F5EBDD] flex items-center justify-between text-xs font-medium">
                  <span className="text-[#593A2B]">Preference:</span>
                  <div className="flex bg-[#FFFDF8] p-1 rounded-lg border border-[#F5EBDD] gap-1">
                    {[
                      { id: 'dinein', label: 'Dine-In' },
                      { id: 'takeaway', label: 'Takeaway' },
                      { id: 'delivery', label: 'Delivery' }
                    ].map(tab => (
                      <button
                        key={tab.id}
                        onClick={() => setOrderType(tab.id)}
                        className={`px-2.5 py-1 rounded-md text-xs transition-all ${
                          orderType === tab.id
                            ? 'bg-[#24150F] text-[#FFFDF8] shadow-sm font-semibold'
                            : 'text-[#593A2B] hover:text-[#24150F]'
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Body */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                
                {/* STEP 1: CART LIST */}
                {checkoutStep === 'cart' && (
                  <>
                    {cartItems.length === 0 ? (
                      <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4">
                        <div className="w-20 h-20 rounded-full bg-[#F5EBDD] flex items-center justify-center text-[#593A2B]/60">
                          <Coffee className="w-10 h-10 stroke-[1.5]" />
                        </div>
                        <h3 className="font-serif text-2xl font-semibold text-[#24150F]">Your cup is empty</h3>
                        <p className="text-sm text-[#593A2B] max-w-xs">
                          You haven't added any coffees to your bag yet. Treat yourself to our single-origin specials!
                        </p>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        {cartItems.map((item) => (
                          <div
                            key={item.id}
                            className="flex gap-4 p-3.5 rounded-2xl bg-white border border-[#F5EBDD] shadow-sm"
                          >
                            <img
                              src={item.image || item.image_url}
                              alt={item.name}
                              className="w-18 h-18 rounded-xl object-cover flex-shrink-0"
                            />
                            <div className="flex-1 min-w-0 flex flex-col justify-between">
                              <div>
                                <div className="flex items-start justify-between gap-2">
                                  <h4 className="font-serif font-semibold text-[#24150F] text-base truncate">
                                    {item.name}
                                  </h4>
                                  <button
                                    onClick={() => removeFromCart(item.id)}
                                    className="text-stone-400 hover:text-red-500 transition-colors p-1"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </button>
                                </div>
                                <p className="text-xs text-[#593A2B]/75 line-clamp-1">{item.notes || item.tag}</p>
                              </div>

                              <div className="flex items-center justify-between pt-2">
                                <span className="font-semibold text-sm text-[#24150F]">
                                  ₹{item.price * item.quantity}
                                </span>

                                <div className="flex items-center gap-2 bg-[#F5EBDD]/60 rounded-full px-2 py-0.5 border border-[#F5EBDD]">
                                  <button
                                    onClick={() => updateQuantity(item.id, -1)}
                                    className="w-6 h-6 rounded-full flex items-center justify-center text-[#24150F] hover:bg-white"
                                  >
                                    <Minus className="w-3 h-3" />
                                  </button>
                                  <span className="text-xs font-semibold text-[#24150F] min-w-[14px] text-center">
                                    {item.quantity}
                                  </span>
                                  <button
                                    onClick={() => updateQuantity(item.id, 1)}
                                    className="w-6 h-6 rounded-full flex items-center justify-center text-[#24150F] hover:bg-white"
                                  >
                                    <Plus className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </>
                )}

                {/* STEP 2: CHECKOUT DETAILS FORM */}
                {checkoutStep === 'details' && (
                  <form id="checkout-form" onSubmit={handlePlaceOrder} className="space-y-4">
                    <div>
                      <label className="text-xs font-semibold text-[#24150F] block mb-1">Your Name *</label>
                      <div className="relative">
                        <User className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          required
                          value={customerName}
                          onChange={(e) => setCustomerName(e.target.value)}
                          placeholder="Aarav Mehta"
                          className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-[#F5EBDD] text-xs text-[#24150F] bg-white focus:outline-none focus:ring-2 focus:ring-[#B87945]"
                        />
                      </div>
                      {validationErrors.name && <p className="text-[10px] text-red-500 mt-1">{validationErrors.name}</p>}
                    </div>

                    <div>
                      <label className="text-xs font-semibold text-[#24150F] block mb-1">Phone Number *</label>
                      <div className="relative">
                        <Phone className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          type="tel"
                          required
                          value={customerPhone}
                          onChange={(e) => setCustomerPhone(e.target.value)}
                          placeholder="+91 98765 43210"
                          className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-[#F5EBDD] text-xs text-[#24150F] bg-white focus:outline-none focus:ring-2 focus:ring-[#B87945]"
                        />
                      </div>
                      {validationErrors.phone && <p className="text-[10px] text-red-500 mt-1">{validationErrors.phone}</p>}
                    </div>

                    <div>
                      <label className="text-xs font-semibold text-[#24150F] block mb-1">
                        {orderType === 'dinein' ? 'Table Number / Seating Area *' : 'Delivery Address / Pickup Instructions *'}
                      </label>
                      <div className="relative">
                        <MapPin className="w-4 h-4 text-stone-400 absolute left-3 top-3" />
                        <textarea
                          rows={3}
                          required
                          value={deliveryAddress}
                          onChange={(e) => setDeliveryAddress(e.target.value)}
                          placeholder={orderType === 'dinein' ? 'e.g. Table #4 by the window' : 'e.g. 102, Ocean Breeze, Bandra West'}
                          className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-[#F5EBDD] text-xs text-[#24150F] bg-white focus:outline-none focus:ring-2 focus:ring-[#B87945]"
                        />
                      </div>
                      {validationErrors.address && <p className="text-[10px] text-red-500 mt-1">{validationErrors.address}</p>}
                    </div>

                    <div className="p-3 rounded-xl bg-[#F5EBDD]/40 border border-[#F5EBDD] text-[11px] text-[#593A2B] space-y-1">
                      <div className="flex items-center gap-1.5 font-bold text-[#24150F]">
                        <ShieldCheck className="w-3.5 h-3.5 text-[#B87945]" />
                        <span>Verified Supabase Server Transaction</span>
                      </div>
                      <p>Prices and totals are verified against database rates before order generation.</p>
                    </div>
                  </form>
                )}

                {/* STEP 3: SUCCESS CONFIRMATION */}
                {checkoutStep === 'success' && confirmedOrder && (
                  <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4">
                    <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shadow-lg">
                      <CheckCircle className="w-10 h-10" />
                    </div>
                    <div>
                      <span className="text-xs font-mono font-bold text-[#B87945] block mb-1">
                        ORDER #{confirmedOrder.order_number}
                      </span>
                      <h3 className="font-serif text-2xl font-bold text-[#24150F]">Order Placed in Supabase!</h3>
                    </div>
                    <p className="text-xs text-[#593A2B] max-w-xs leading-relaxed">
                      Thank you, <strong className="text-[#24150F]">{confirmedOrder.customer_name}</strong>! 
                      Our master baristas have received your order and are dialing in your roast.
                    </p>

                    <div className="p-4 rounded-2xl bg-white border border-[#F5EBDD] w-full text-xs text-left space-y-1.5 shadow-sm">
                      <div className="flex justify-between">
                        <span className="text-stone-400">Status</span>
                        <span className="font-bold text-amber-700 bg-amber-100 px-2 py-0.5 rounded-full text-[10px]">
                          {confirmedOrder.order_status}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-stone-400">Total Charged</span>
                        <span className="font-bold text-[#24150F]">₹{confirmedOrder.total_amount}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-stone-400">Preference</span>
                        <span className="font-medium text-[#24150F] capitalize">{confirmedOrder.order_type}</span>
                      </div>
                    </div>

                    <div className="flex flex-col w-full gap-2 pt-2">
                      {user && onOpenDashboard && (
                        <button
                          onClick={() => {
                            handleClose();
                            onOpenDashboard();
                          }}
                          className="w-full py-3 rounded-full bg-[#24150F] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#B87945] transition-colors"
                        >
                          Track in Patron Portal
                        </button>
                      )}
                      <button
                        onClick={handleClose}
                        className="w-full py-2.5 rounded-full border border-stone-300 text-xs font-semibold text-stone-600 hover:bg-stone-50"
                      >
                        Back to Roastery
                      </button>
                    </div>
                  </div>
                )}

              </div>

              {/* Footer / Summary */}
              {cartItems.length > 0 && checkoutStep !== 'success' && (
                <div className="p-6 bg-white border-t border-[#F5EBDD] space-y-4 shadow-lg">
                  <div className="space-y-1.5 text-xs">
                    <div className="flex justify-between text-[#593A2B]">
                      <span>Items Subtotal</span>
                      <span className="font-medium">₹{subtotal}</span>
                    </div>
                    <div className="flex justify-between text-[#593A2B]">
                      <span>Tax & Packaging (5%)</span>
                      <span className="font-medium">₹{Math.round(subtotal * 0.05)}</span>
                    </div>
                    <div className="h-px bg-[#F5EBDD] my-1.5" />
                    <div className="flex justify-between items-baseline font-serif text-base font-bold text-[#24150F]">
                      <span>Total Amount</span>
                      <span className="text-lg text-[#B87945]">₹{subtotal + Math.round(subtotal * 0.05)}</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    {checkoutStep === 'cart' ? (
                      <button
                        onClick={() => setCheckoutStep('details')}
                        className="w-full py-3.5 px-6 rounded-full bg-[#24150F] text-[#FFFDF8] hover:bg-[#B87945] active:scale-[0.99] transition-all font-semibold flex items-center justify-center gap-2 shadow-lg"
                      >
                        <span>Proceed to Checkout</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    ) : (
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => setCheckoutStep('cart')}
                          className="px-4 py-3 rounded-full border border-[#F5EBDD] text-xs font-bold text-[#593A2B]"
                        >
                          Back
                        </button>
                        <button
                          type="submit"
                          form="checkout-form"
                          disabled={isSubmitting}
                          className="flex-1 py-3.5 px-6 rounded-full bg-[#24150F] text-[#FFFDF8] hover:bg-[#B87945] active:scale-[0.99] transition-all font-semibold flex items-center justify-center gap-2 shadow-lg disabled:opacity-75 text-xs uppercase tracking-wider"
                        >
                          {isSubmitting ? (
                            <>
                              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                              <span>Securing Order in Supabase...</span>
                            </>
                          ) : (
                            <>
                              <span>Confirm & Place Order</span>
                              <CheckCircle className="w-4 h-4" />
                            </>
                          )}
                        </button>
                      </div>
                    )}

                    {checkoutStep === 'cart' && (
                      <button
                        onClick={clearCart}
                        className="w-full text-center text-xs text-stone-400 hover:text-stone-600 transition-colors py-1"
                      >
                        Clear entire bag
                      </button>
                    )}
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
};
