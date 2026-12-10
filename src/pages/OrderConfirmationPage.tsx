import React from 'react';
import {
  CheckCircle2,
  Package,
  Truck,
  MapPin,
  Calendar,
  CreditCard,
  Printer,
  ArrowRight,
  BookOpen,
} from 'lucide-react';
import { ActivePage, Order } from '../types';

interface OrderConfirmationPageProps {
  order: Order | null;
  setActivePage: (page: ActivePage) => void;
}

export const OrderConfirmationPage: React.FC<OrderConfirmationPageProps> = ({
  order,
  setActivePage,
}) => {
  if (!order) {
    return (
      <div className="max-w-md mx-auto py-20 px-4 text-center space-y-4">
        <h2 className="text-2xl font-bold text-slate-800">No active order found</h2>
        <p className="text-slate-500 text-sm">Please browse our bookstore catalog.</p>
        <button
          onClick={() => setActivePage('shop')}
          className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm rounded-xl"
        >
          Explore Catalog
        </button>
      </div>
    );
  }

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Celebration Header */}
      <div className="bg-gradient-to-r from-emerald-600 to-teal-700 text-white rounded-3xl p-8 sm:p-12 text-center shadow-xl space-y-4 relative overflow-hidden">
        <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center mx-auto text-white shadow-inner">
          <CheckCircle2 className="w-10 h-10" />
        </div>

        <h1 className="text-3xl sm:text-4xl font-black tracking-tight">
          Thank you for your order!
        </h1>
        <p className="text-emerald-100 text-sm max-w-md mx-auto">
          We’ve received your order and our bookstore team is carefully packing your titles.
        </p>

        <div className="pt-2 flex flex-wrap items-center justify-center gap-3 text-xs font-semibold">
          <span className="bg-white/20 px-3.5 py-1.5 rounded-full">
            Order Reference: <strong className="text-amber-200">{order.orderNumber}</strong>
          </span>
          <span className="bg-white/20 px-3.5 py-1.5 rounded-full flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5" /> Est. Delivery: <strong>{order.estimatedDelivery}</strong>
          </span>
        </div>
      </div>

      {/* Order Info Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Shipping address */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm space-y-2">
          <div className="flex items-center gap-2 text-indigo-600 font-bold text-xs uppercase tracking-wider">
            <MapPin className="w-4 h-4" /> Shipping Address
          </div>
          <p className="font-bold text-sm text-slate-900">{order.shippingAddress.fullName}</p>
          <p className="text-xs text-slate-600 leading-relaxed">
            {order.shippingAddress.addressLine1}
            {order.shippingAddress.addressLine2 && `, ${order.shippingAddress.addressLine2}`}
            <br />
            {order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.postalCode}
            <br />
            {order.shippingAddress.country}
          </p>
        </div>

        {/* Delivery Details */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm space-y-2">
          <div className="flex items-center gap-2 text-indigo-600 font-bold text-xs uppercase tracking-wider">
            <Truck className="w-4 h-4" /> Shipping Method
          </div>
          <p className="font-bold text-sm text-slate-900 capitalize">
            {order.shippingMethod} Shipping
          </p>
          <p className="text-xs text-slate-600">
            Estimated Arrival: <br />
            <strong className="text-slate-800">{order.estimatedDelivery}</strong>
          </p>
        </div>

        {/* Payment Details */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm space-y-2">
          <div className="flex items-center gap-2 text-indigo-600 font-bold text-xs uppercase tracking-wider">
            <CreditCard className="w-4 h-4" /> Payment Status
          </div>
          <p className="font-bold text-sm text-emerald-600 flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4" /> Paid Successfully
          </p>
          <p className="text-xs text-slate-600 capitalize">
            Method: {order.paymentMethod === 'card' ? 'Credit Card' : order.paymentMethod.toUpperCase()}
            <br />
            Total Paid: <strong className="text-slate-900">${order.total.toFixed(2)}</strong>
          </p>
        </div>
      </div>

      {/* Ordered Items Summary */}
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm p-6 sm:p-8 space-y-6">
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <Package className="w-5 h-5 text-indigo-600" />
            <h3 className="text-base font-black text-slate-900">
              Purchased Books ({order.items.length})
            </h3>
          </div>
          <button
            onClick={handlePrint}
            className="flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-indigo-600 p-2 rounded-lg hover:bg-slate-50 transition-colors"
          >
            <Printer className="w-4 h-4" />
            Print Receipt
          </button>
        </div>

        <div className="divide-y divide-slate-100">
          {order.items.map((item) => (
            <div key={`${item.book.id}-${item.format}`} className="py-4 first:pt-0 flex items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <img
                  src={item.book.coverImage}
                  alt={item.book.title}
                  className="w-12 h-16 object-cover rounded-lg shadow-sm shrink-0"
                />
                <div>
                  <h4 className="text-sm font-bold text-slate-900">{item.book.title}</h4>
                  <p className="text-xs text-slate-500">by {item.book.author}</p>
                  <span className="inline-block mt-1 text-[11px] font-semibold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded">
                    {item.format} • Qty: {item.quantity}
                  </span>
                </div>
              </div>
              <span className="text-sm font-black text-slate-900">
                ${(item.price * item.quantity).toFixed(2)}
              </span>
            </div>
          ))}
        </div>

        {/* Pricing Recap */}
        <div className="pt-4 border-t border-slate-100 space-y-2 text-xs text-slate-600 max-w-xs ml-auto">
          <div className="flex justify-between">
            <span>Subtotal</span>
            <span className="font-bold text-slate-900">${order.subtotal.toFixed(2)}</span>
          </div>
          {order.discountAmount > 0 && (
            <div className="flex justify-between text-emerald-600 font-bold">
              <span>Promo Savings ({order.promoCodeApplied})</span>
              <span>-${order.discountAmount.toFixed(2)}</span>
            </div>
          )}
          <div className="flex justify-between">
            <span>Shipping</span>
            <span className="font-bold text-slate-900">
              {order.shippingCost === 0 ? 'FREE' : `$${order.shippingCost.toFixed(2)}`}
            </span>
          </div>
          <div className="flex justify-between">
            <span>Taxes</span>
            <span className="font-bold text-slate-900">${order.tax.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-base font-black text-slate-900 pt-2 border-t border-slate-200">
            <span>Grand Total</span>
            <span className="text-indigo-600">${order.total.toFixed(2)}</span>
          </div>
        </div>
      </div>

      {/* Next Actions */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
        <button
          onClick={() => setActivePage('shop')}
          className="w-full sm:w-auto px-8 py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm rounded-xl shadow-lg shadow-indigo-600/20 flex items-center justify-center gap-2 transition-all"
        >
          <BookOpen className="w-4 h-4" />
          <span>Continue Browsing Books</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
