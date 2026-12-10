import React from 'react';
import { Star, Heart, ShoppingBag, Eye, Check } from 'lucide-react';
import { Book } from '../types';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useToast } from '../context/ToastContext';

interface BookCardProps {
  book: Book;
  onSelect: (book: Book) => void;
  onQuickView: (book: Book) => void;
}

export const BookCard: React.FC<BookCardProps> = ({ book, onSelect, onQuickView }) => {
  const { addToCart, items } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { showToast } = useToast();

  const isFavorite = isInWishlist(book.id);
  const isInCart = items.some((item) => item.book.id === book.id);

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    const added = toggleWishlist(book);
    if (added) {
      showToast(`Added "${book.title}" to wishlist!`, 'info');
    } else {
      showToast(`Removed "${book.title}" from wishlist.`, 'info');
    }
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(book);
    showToast(`Added "${book.title}" to your cart!`, 'success');
  };

  const handleQuickViewClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onQuickView(book);
  };

  return (
    <div
      onClick={() => onSelect(book)}
      className="group relative bg-white rounded-2xl p-4 border border-slate-200/90 shadow-sm hover:shadow-xl hover:border-indigo-300 transition-all duration-300 flex flex-col justify-between cursor-pointer"
    >
      <div>
        {/* Cover & Overlay Badges */}
        <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-slate-100 mb-4">
          <img
            src={book.coverImage}
            alt={book.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
            loading="lazy"
          />

          {/* Top badges */}
          <div className="absolute top-2.5 left-2.5 flex flex-col gap-1 z-10">
            {book.bestseller && (
              <span className="bg-amber-500 text-slate-950 font-black text-[10px] px-2 py-0.5 rounded shadow-sm uppercase tracking-wider">
                Bestseller
              </span>
            )}
            {book.discountPercentage && (
              <span className="bg-rose-500 text-white font-black text-[10px] px-2 py-0.5 rounded shadow-sm">
                -{book.discountPercentage}%
              </span>
            )}
            {book.newRelease && (
              <span className="bg-emerald-600 text-white font-black text-[10px] px-2 py-0.5 rounded shadow-sm uppercase tracking-wider">
                New
              </span>
            )}
          </div>

          {/* Top Right Action: Wishlist */}
          <button
            onClick={handleWishlistToggle}
            className={`absolute top-2.5 right-2.5 p-2 rounded-full backdrop-blur-md transition-all z-10 shadow-sm ${
              isFavorite
                ? 'bg-rose-500 text-white hover:bg-rose-600'
                : 'bg-white/90 text-slate-600 hover:text-rose-500 hover:bg-white'
            }`}
            title={isFavorite ? 'Remove from wishlist' : 'Save to wishlist'}
          >
            <Heart className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} />
          </button>

          {/* Quick View Button on Hover */}
          <div className="absolute inset-0 bg-slate-900/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-4">
            <button
              onClick={handleQuickViewClick}
              className="px-4 py-2 bg-white/95 hover:bg-white text-slate-900 font-bold text-xs rounded-full shadow-lg flex items-center gap-1.5 transform translate-y-2 group-hover:translate-y-0 transition-all duration-200"
            >
              <Eye className="w-3.5 h-3.5 text-indigo-600" />
              Quick View
            </button>
          </div>
        </div>

        {/* Category & Rating */}
        <div className="flex items-center justify-between text-xs mb-1.5">
          <span className="text-[11px] font-semibold text-indigo-600 uppercase tracking-wider truncate max-w-[130px]">
            {book.category}
          </span>
          <div className="flex items-center gap-1 text-amber-500 font-bold shrink-0">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            <span>{book.rating}</span>
            <span className="text-slate-400 text-[11px] font-normal">({book.reviewCount})</span>
          </div>
        </div>

        {/* Title & Author */}
        <h3 className="font-bold text-slate-900 text-base leading-snug line-clamp-2 group-hover:text-indigo-600 transition-colors mb-1">
          {book.title}
        </h3>
        <p className="text-xs text-slate-500 mb-3 truncate">
          by <span className="text-slate-700 font-medium">{book.author}</span>
        </p>
      </div>

      {/* Pricing & Add to Cart */}
      <div className="pt-3 border-t border-slate-100 mt-2">
        <div className="flex items-center justify-between mb-3">
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-lg font-black text-slate-900">
                ${book.price.toFixed(2)}
              </span>
              {book.originalPrice && (
                <span className="text-xs text-slate-400 line-through">
                  ${book.originalPrice.toFixed(2)}
                </span>
              )}
            </div>
            <p className="text-[10px] text-slate-400">
              Format: {book.formats[0]?.format || 'Paperback'}
            </p>
          </div>

          <span
            className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
              book.inStock
                ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                : 'bg-rose-50 text-rose-700 border border-rose-200'
            }`}
          >
            {book.inStock ? `${book.stockCount} in stock` : 'Out of Stock'}
          </span>
        </div>

        <button
          onClick={handleAddToCart}
          disabled={!book.inStock}
          className={`w-full py-2.5 px-4 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all duration-200 shadow-sm ${
            !book.inStock
              ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
              : isInCart
              ? 'bg-slate-900 hover:bg-slate-800 text-white'
              : 'bg-indigo-600 hover:bg-indigo-700 text-white hover:shadow-indigo-500/25'
          }`}
        >
          {isInCart ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-400" />
              <span>In Cart (Add More)</span>
            </>
          ) : (
            <>
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>Add to Cart</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};
