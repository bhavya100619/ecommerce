import React, { useState } from 'react';
import { X, Star, Heart, ShoppingCart, ShieldCheck, BookOpen } from 'lucide-react';
import { Book, BookFormat } from '../types';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useToast } from '../context/ToastContext';

interface QuickViewModalProps {
  book: Book | null;
  onClose: () => void;
  onViewFullDetails: (book: Book) => void;
}

export const QuickViewModal: React.FC<QuickViewModalProps> = ({
  book,
  onClose,
  onViewFullDetails,
}) => {
  if (!book) return null;

  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { showToast } = useToast();

  const [selectedFormat, setSelectedFormat] = useState<BookFormat>(
    book.formats[0]?.format || 'Paperback'
  );
  const [quantity, setQuantity] = useState(1);

  const matchedFormat = book.formats.find((f) => f.format === selectedFormat);
  const currentPrice = matchedFormat ? matchedFormat.price : book.price;
  const isFavorite = isInWishlist(book.id);

  const handleAddToCart = () => {
    addToCart(book, selectedFormat, quantity);
    showToast(`Added ${quantity}x "${book.title}" (${selectedFormat}) to cart!`, 'success');
    onClose();
  };

  const handleToggleWishlist = () => {
    const added = toggleWishlist(book);
    if (added) {
      showToast(`Added "${book.title}" to wishlist!`, 'info');
    } else {
      showToast(`Removed from wishlist.`, 'info');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div
        className="relative w-full max-w-3xl bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden flex flex-col md:flex-row max-h-[90vh] animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 text-slate-400 hover:text-slate-700 bg-white/80 hover:bg-white rounded-full shadow-sm transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left Side: Book Cover Art */}
        <div className="md:w-5/12 bg-slate-100 p-8 flex items-center justify-center relative overflow-hidden">
          <div className="relative group perspective-1000 max-w-[220px]">
            <img
              src={book.coverImage}
              alt={book.title}
              className="w-full h-auto object-cover rounded-xl shadow-2xl transition-transform duration-300"
            />
          </div>
          {book.discountPercentage && (
            <span className="absolute top-4 left-4 bg-rose-500 text-white font-black text-xs px-2.5 py-1 rounded-md shadow-md">
              SAVE {book.discountPercentage}%
            </span>
          )}
        </div>

        {/* Right Side: Details & Actions */}
        <div className="md:w-7/12 p-6 sm:p-8 overflow-y-auto space-y-5">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                {book.category}
              </span>
              {book.bestseller && (
                <span className="text-xs font-bold text-amber-800 bg-amber-100 px-2 py-0.5 rounded-full">
                  ★ Bestseller
                </span>
              )}
            </div>

            <h2 className="text-xl sm:text-2xl font-black text-slate-900 leading-snug">
              {book.title}
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              By <span className="text-slate-800 font-semibold">{book.author}</span>
            </p>

            {/* Ratings */}
            <div className="flex items-center gap-2 mt-2">
              <div className="flex text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < Math.floor(book.rating) ? 'fill-current' : 'text-slate-200'
                    }`}
                  />
                ))}
              </div>
              <span className="font-bold text-sm text-slate-800">{book.rating}</span>
              <span className="text-xs text-slate-400">({book.reviewCount} customer reviews)</span>
            </div>
          </div>

          {/* Price */}
          <div className="flex items-baseline gap-3 pb-3 border-b border-slate-100">
            <span className="text-3xl font-black text-slate-900">
              ${currentPrice.toFixed(2)}
            </span>
            {book.originalPrice && (
              <span className="text-base text-slate-400 line-through">
                ${book.originalPrice.toFixed(2)}
              </span>
            )}
            <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">
              In Stock ({book.stockCount} copies left)
            </span>
          </div>

          {/* Description Excerpt */}
          <p className="text-sm text-slate-600 leading-relaxed line-clamp-3">
            {book.description}
          </p>

          {/* Format Selector */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
              Select Edition / Format
            </label>
            <div className="grid grid-cols-3 gap-2">
              {book.formats.map((fmt) => (
                <button
                  key={fmt.format}
                  type="button"
                  onClick={() => setSelectedFormat(fmt.format)}
                  className={`p-2.5 rounded-xl border text-left transition-all ${
                    selectedFormat === fmt.format
                      ? 'border-indigo-600 bg-indigo-50/50 ring-2 ring-indigo-600/20'
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <p className="font-bold text-xs text-slate-800">{fmt.format}</p>
                  <p className="text-xs font-semibold text-indigo-600">${fmt.price.toFixed(2)}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Quantity & CTA */}
          <div className="flex items-center gap-3 pt-2">
            <div className="flex items-center border border-slate-200 rounded-xl bg-slate-50 p-1">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="w-8 h-8 flex items-center justify-center text-slate-600 hover:bg-white rounded-lg font-bold text-sm transition-colors"
              >
                -
              </button>
              <span className="w-10 text-center font-bold text-sm text-slate-900">{quantity}</span>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(book.stockCount, q + 1))}
                className="w-8 h-8 flex items-center justify-center text-slate-600 hover:bg-white rounded-lg font-bold text-sm transition-colors"
              >
                +
              </button>
            </div>

            <button
              onClick={handleAddToCart}
              className="flex-1 py-3 px-5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm rounded-xl shadow-lg shadow-indigo-600/20 flex items-center justify-center gap-2 transition-all"
            >
              <ShoppingCart className="w-4 h-4" />
              Add to Cart • ${(currentPrice * quantity).toFixed(2)}
            </button>

            <button
              onClick={handleToggleWishlist}
              className={`p-3 rounded-xl border transition-colors ${
                isFavorite
                  ? 'border-rose-300 bg-rose-50 text-rose-600'
                  : 'border-slate-200 text-slate-500 hover:text-rose-500 hover:bg-slate-50'
              }`}
              title="Add to wishlist"
            >
              <Heart className={`w-5 h-5 ${isFavorite ? 'fill-current' : ''}`} />
            </button>
          </div>

          {/* Additional details link */}
          <div className="pt-2 flex items-center justify-between text-xs text-slate-500">
            <button
              onClick={() => {
                onClose();
                onViewFullDetails(book);
              }}
              className="font-bold text-indigo-600 hover:text-indigo-700 flex items-center gap-1"
            >
              <BookOpen className="w-3.5 h-3.5" />
              Read Full Synopsis & Reviews →
            </button>
            <span className="flex items-center gap-1 text-emerald-600">
              <ShieldCheck className="w-3.5 h-3.5" /> 100% Guaranteed
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
