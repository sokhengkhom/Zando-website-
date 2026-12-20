import React, { useState, useEffect } from 'react';
import { X, Trash2, Heart, ChevronDown, CheckCircle2, ShoppingBag, Sun } from 'lucide-react';
import { readCart, writeCart } from '../utils/cart';

// product code is the folder number inside the image URL
const getCode = (img = '') => (img.match(/\/(\d{8,})\//) || [])[1] || '';

const toNumber = (p) => parseFloat(String(p).replace(/[^0-9.]/g, '')) || 0;
const money = (n) => `$${n.toFixed(2)}`;

const CartDrawer = ({
  open,
  onClose,
  justAdded = false,
  onJustAddedReset,
  onCheckout,
  onViewBag,
}) => {
  const [items, setItems] = useState([]);
  const [showAddedBanner, setShowAddedBanner] = useState(false);

  // keep in sync with localStorage
  useEffect(() => {
    const sync = () => setItems(readCart());
    sync();
    window.addEventListener('cart-updated', sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener('cart-updated', sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  // show green banner when justAdded is true, auto-hide after 3s
  useEffect(() => {
    if (!justAdded) return;
    setShowAddedBanner(true);
    const t = setTimeout(() => {
      setShowAddedBanner(false);
      if (typeof onJustAddedReset === 'function') {
        onJustAddedReset();
      }
    }, 3000);
    return () => clearTimeout(t);
  }, [justAdded, onJustAddedReset]);

  // lock page scroll while open
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  const setQty = (key, qty) =>
    writeCart(readCart().map((i) => (i.key === key ? { ...i, qty } : i)));

  const removeItem = (key) => writeCart(readCart().filter((i) => i.key !== key));

  const subtotal = items.reduce((sum, i) => sum + toNumber(i.price) * i.qty, 0);

  return (
    <div
      aria-hidden={!open}
      className={`fixed inset-0 z-[110] ${open ? '' : 'pointer-events-none'}`}
    >
      {/* dark overlay */}
      <div
        onClick={onClose}
        className={`absolute inset-0 bg-black/40 transition-opacity duration-500 ${
          open ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* panel: slides right -> left */}
      <aside
        className={`absolute top-0 right-0 h-full w-full max-w-xl bg-white shadow-2xl flex flex-col font-khmer
          transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            open ? 'translate-x-0' : 'translate-x-full'
          }`}
      >
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {/* close button */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close cart"
            className="w-8 h-8 flex items-center justify-center border border-gray-500 rounded-sm hover:bg-gray-100"
          >
            <X className="w-5 h-5 text-gray-700" strokeWidth={1.5} />
          </button>

          {/* green banner (only right after "Add to bag") */}
          {showAddedBanner && items.length > 0 && (
            <div className="mt-6 flex items-center gap-3 bg-[#e6f5ec] text-[#0a7d3c] rounded-md px-4 py-3">
              <CheckCircle2 className="w-6 h-6 fill-[#1a9e55] text-white" />
              <span className="text-[15px]">The item has been added</span>
            </div>
          )}

          {/* empty */}
          {items.length === 0 && (
            <div className="mt-24 flex flex-col items-center text-gray-500 gap-3">
              <ShoppingBag className="w-12 h-12 stroke-[1]" />
              <p>កាតរបស់អ្នកទទេ</p>
            </div>
          )}

          {/* items */}
          <ul className="mt-6">
            {items.map((item) => (
              <li key={item.key} className="flex gap-4 pb-5 mb-5 border-b border-gray-200">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-[150px] h-[200px] object-cover object-top bg-gray-100 shrink-0"
                />

                <div className="flex-1 min-w-0 flex flex-col">
                  {/* top row: badge + remove / wishlist */}
                  <div className="flex items-start justify-between gap-2">
                    {item.isNew ? (
                      <span className="inline-flex items-center gap-1 bg-[#333] text-white text-xs font-bold px-3 py-1.5 rounded-full">
                        <Sun className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
                        New In
                      </span>
                    ) : (
                      <span />
                    )}
                    <div className="flex items-center gap-4 text-sm text-gray-800">
                      <button
                        type="button"
                        onClick={() => removeItem(item.key)}
                        className="flex items-center gap-1 underline hover:text-red-600"
                      >
                        <Trash2 className="w-4 h-4" />
                        Remove
                      </button>
                      <button
                        type="button"
                        className="hidden sm:flex items-center gap-1 underline hover:text-black"
                      >
                        <Heart className="w-4 h-4" />
                        Add to wishlist
                      </button>
                    </div>
                  </div>

                  <p className="mt-2 text-[15px] text-black">{item.brand}</p>
                  <h3 className="text-lg text-black leading-snug">{item.name}</h3>

                  <p className="mt-3 text-sm text-gray-600">
                    {[item.color, item.size].filter(Boolean).join(' / ')}
                  </p>
                  {getCode(item.image) && (
                    <p className="text-sm text-gray-600">
                      លេខកូដ: {getCode(item.image)}
                    </p>
                  )}

                  {/* bottom row: quantity + price */}
                  <div className="mt-auto flex items-center justify-between">
                    <label className="flex items-center gap-2 text-sm text-gray-600">
                      Quantity:
                      <span className="relative">
                        <select
                          value={item.qty}
                          onChange={(e) => setQty(item.key, Number(e.target.value))}
                          className="appearance-none border border-gray-300 rounded-md pl-3 pr-9 py-2 text-black bg-white cursor-pointer focus:outline-none focus:border-black"
                        >
                          {Array.from({ length: Math.max(10, item.qty) }, (_, n) => n + 1).map((n) => (
                            <option key={n} value={n}>
                              {n}
                            </option>
                          ))}
                        </select>
                        <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                      </span>
                    </label>

                    <div className="text-right">
                      <span className="text-xl text-black">
                        {money(toNumber(item.price) * item.qty)}
                      </span>
                      {item.qty > 1 && (
                        <p className="text-xs text-gray-500">
                          {money(toNumber(item.price))} each
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          {/* subtotal + buttons */}
          {items.length > 0 && (
            <div className="space-y-3">
              <div className="flex items-center justify-between pb-2">
                <span className="font-bold text-black">Subtotal</span>
                <span className="text-xl font-bold text-black">{money(subtotal)}</span>
              </div>
              <button
                type="button"
                onClick={onCheckout}
                className="w-full bg-black text-white font-bold py-4 hover:bg-gray-900 transition-colors"
              >
                Checkout
              </button>
              <button
                type="button"
                onClick={onViewBag || onClose}
                className="w-full bg-[#f3f4f6] text-black font-bold py-4 hover:bg-gray-200 transition-colors"
              >
                View Bag
              </button>
            </div>
          )}
        </div>
      </aside>
    </div>
  );
};

export default CartDrawer;