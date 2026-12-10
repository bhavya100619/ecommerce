import React from 'react';
import { Heart, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { ActivePage, Book } from '../types';

interface WishlistPageProps {
  setActivePage: (page: ActivePage) => void;
  onSelectBook: (book: Book) => void;
}

export const WishlistPage: React.FC<WishlistPageProps> = ({
  setActivePage,
  onSelectBook,
}) => {
  const { wishlist, toggleWishlist, clearWishlist } = useWishlist();
  const { addToCart } = useCart();
  const { showToast } = useToast();

  const handleAddToCart = (book: Book) => {
    addToCart(book);
    showToast(`Added "${book.title}" to cart!`, 'success');
  };

  const handleAddAllToCart = () => {
    wishlist.forEach((item) => addToCart(item.book));
    showToast(`Added ${wishlist.length} saved books to your cart!`, 'success');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Page Title & Actions */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2">
            <Heart className="w-6 h-6 text-rose-500 fill-rose-500" />
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900">
              My Saved Reading List
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            {wishlist.length} {wishlist.length === 1 ? 'book' : 'books'} saved for later
          </p>
        </div>

        {wishlist.length > 0 && (
          <div className="flex items-center gap-3">
            <button
              onClick={handleAddAllToCart}
              className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl shadow-md flex items-center gap-2 transition-colors"
            >
              <ShoppingBag className="w-4 h-4" />
              Add All to Cart
            </button>
            <button
              onClick={clearWishlist}
              className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs rounded-xl transition-colors"
            >
              Clear List
            </button>
          </div>
        )}
      </div>

      {/* Wishlist Grid */}
      {wishlist.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 sm:p-16 text-center border border-slate-200/80 shadow-sm space-y-4 max-w-lg mx-auto my-12">
          <div className="w-20 h-20 rounded-full bg-rose-50 text-rose-400 mx-auto flex items-center justify-center">
            <Heart className="w-10 h-10" />
          </div>
          <h3 className="text-xl font-black text-slate-900">Your wishlist is empty</h3>
          <p className="text-xs sm:text-sm text-slate-500">
            Explore our collection and click the heart icon on any book you want to save for future reading!
          </p>
          <button
            onClick={() => setActivePage('shop')}
            className="inline-flex items-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl shadow-md transition-colors"
          >
            <span>Explore Bookstore</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {wishlist.map(({ book }) => (
            <div
              key={book.id}
              className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
            >
              <div>
                <div
                  onClick={() => {
                    onSelectBook(book);
                    setActivePage('book-details');
                  }}
                  className="relative aspect-[3/4] rounded-xl overflow-hidden bg-slate-100 mb-4 cursor-pointer"
                >
                  <img
                    src={book.coverImage}
                    alt={book.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleWishlist(book);
                      showToast(`Removed "${book.title}" from wishlist.`, 'info');
                    }}
                    className="absolute top-2.5 right-2.5 p-2 bg-rose-500 text-white rounded-full shadow-md hover:bg-rose-600 transition-colors"
                    title="Remove"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-wider">
                  {book.category}
                </span>
                <h3
                  onClick={() => {
                    onSelectBook(book);
                    setActivePage('book-details');
                  }}
                  className="font-bold text-sm text-slate-900 line-clamp-2 hover:text-indigo-600 cursor-pointer mt-1"
                >
                  {book.title}
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">by {book.author}</p>
              </div>

              <div className="pt-4 mt-3 border-t border-slate-100 flex items-center justify-between">
                <span className="text-base font-black text-slate-900">
                  ${book.price.toFixed(2)}
                </span>
                <button
                  onClick={() => handleAddToCart(book)}
                  className="px-3.5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl shadow-sm flex items-center gap-1.5 transition-colors"
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
