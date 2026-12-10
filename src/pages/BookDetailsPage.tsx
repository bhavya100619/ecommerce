import React, { useState } from 'react';
import {
  Star,
  Heart,
  ShoppingCart,
  Truck,
  ShieldCheck,
  RotateCcw,
  BookOpen,
  User,
  MessageSquarePlus,
  CheckCircle2,
  ChevronRight,
  Share2,
} from 'lucide-react';
import { ActivePage, Book, BookFormat, BookReview } from '../types';
import { BOOKS_DATA } from '../data/books';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useToast } from '../context/ToastContext';
import { BookCard } from '../components/BookCard';

interface BookDetailsPageProps {
  book: Book;
  onSelectBook: (book: Book) => void;
  onQuickView: (book: Book) => void;
  setActivePage: (page: ActivePage) => void;
}

export const BookDetailsPage: React.FC<BookDetailsPageProps> = ({
  book,
  onSelectBook,
  onQuickView,
  setActivePage,
}) => {
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { showToast } = useToast();

  const [selectedFormat, setSelectedFormat] = useState<BookFormat>(
    book.formats[0]?.format || 'Paperback'
  );
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'synopsis' | 'specs' | 'author' | 'reviews'>('synopsis');

  // Review form state
  const [reviewsList, setReviewsList] = useState<BookReview[]>(book.reviews || []);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [newReviewAuthor, setNewReviewAuthor] = useState('');
  const [newReviewTitle, setNewReviewTitle] = useState('');
  const [newReviewRating, setNewReviewRating] = useState(5);
  const [newReviewComment, setNewReviewComment] = useState('');

  const isFavorite = isInWishlist(book.id);
  const matchedFormat = book.formats.find((f) => f.format === selectedFormat);
  const currentPrice = matchedFormat ? matchedFormat.price : book.price;

  const relatedBooks = BOOKS_DATA.filter(
    (b) => b.category === book.category && b.id !== book.id
  ).slice(0, 4);

  const handleAddToCart = () => {
    addToCart(book, selectedFormat, quantity);
    showToast(`Added ${quantity}x "${book.title}" (${selectedFormat}) to your cart!`, 'success');
  };

  const handleBuyNow = () => {
    addToCart(book, selectedFormat, quantity);
    setActivePage('checkout');
  };

  const handleToggleWishlist = () => {
    const added = toggleWishlist(book);
    if (added) {
      showToast(`Added "${book.title}" to wishlist!`, 'info');
    } else {
      showToast(`Removed from wishlist.`, 'info');
    }
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    showToast('Book link copied to clipboard!', 'info');
  };

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReviewAuthor.trim() || !newReviewComment.trim()) return;

    const newRev: BookReview = {
      id: `rev-${Date.now()}`,
      userName: newReviewAuthor.trim(),
      rating: newReviewRating,
      title: newReviewTitle.trim() || 'Reader Review',
      comment: newReviewComment.trim(),
      date: 'Just now',
      verifiedPurchase: true,
    };

    setReviewsList([newRev, ...reviewsList]);
    setShowReviewForm(false);
    setNewReviewAuthor('');
    setNewReviewTitle('');
    setNewReviewComment('');
    showToast('Thank you! Your review has been published.', 'success');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-xs text-slate-500">
        <button onClick={() => setActivePage('home')} className="hover:text-indigo-600 font-medium">
          Home
        </button>
        <ChevronRight className="w-3.5 h-3.5" />
        <button onClick={() => setActivePage('shop')} className="hover:text-indigo-600 font-medium">
          {book.category}
        </button>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-slate-800 font-semibold truncate max-w-xs">{book.title}</span>
      </nav>

      {/* Main Book Detail Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left: Book Cover Image & Gallery */}
        <div className="lg:col-span-5 flex flex-col items-center">
          <div className="relative group w-full max-w-sm rounded-3xl overflow-hidden shadow-2xl border border-slate-200/80 bg-slate-100 p-6 flex items-center justify-center">
            <img
              src={book.coverImage}
              alt={book.title}
              className="w-full h-auto object-cover rounded-xl shadow-lg group-hover:scale-105 transition-transform duration-300"
            />
            {book.discountPercentage && (
              <span className="absolute top-6 left-6 bg-rose-500 text-white font-black text-xs px-3 py-1 rounded-lg shadow-md">
                SAVE {book.discountPercentage}%
              </span>
            )}
            <button
              onClick={handleShare}
              className="absolute top-6 right-6 p-2.5 bg-white/90 hover:bg-white text-slate-700 rounded-full shadow-md transition-colors"
              title="Share Book"
            >
              <Share2 className="w-4 h-4" />
            </button>
          </div>

          {/* Quick Perks Badge list */}
          <div className="grid grid-cols-3 gap-3 w-full max-w-sm mt-6 text-center text-xs text-slate-600">
            <div className="p-3 bg-white border border-slate-200 rounded-xl shadow-sm">
              <Truck className="w-4 h-4 text-indigo-600 mx-auto mb-1" />
              <p className="font-bold text-slate-800">Fast Shipping</p>
              <p className="text-[10px] text-slate-400">1-3 Days Delivery</p>
            </div>
            <div className="p-3 bg-white border border-slate-200 rounded-xl shadow-sm">
              <ShieldCheck className="w-4 h-4 text-emerald-600 mx-auto mb-1" />
              <p className="font-bold text-slate-800">100% Genuine</p>
              <p className="text-[10px] text-slate-400">Direct Publisher</p>
            </div>
            <div className="p-3 bg-white border border-slate-200 rounded-xl shadow-sm">
              <RotateCcw className="w-4 h-4 text-amber-600 mx-auto mb-1" />
              <p className="font-bold text-slate-800">Easy Returns</p>
              <p className="text-[10px] text-slate-400">30-Day Policy</p>
            </div>
          </div>
        </div>

        {/* Right: Book Meta, Format Selector & Buy Actions */}
        <div className="lg:col-span-7 space-y-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full uppercase tracking-wider">
                {book.category}
              </span>
              {book.bestseller && (
                <span className="text-xs font-bold text-amber-800 bg-amber-100 px-2.5 py-1 rounded-full">
                  ★ Bestseller
                </span>
              )}
            </div>

            <h1 className="text-2xl sm:text-4xl font-black text-slate-900 leading-tight">
              {book.title}
            </h1>
            <p className="text-sm text-slate-600 mt-2">
              Author:{' '}
              <span className="text-slate-900 font-bold hover:text-indigo-600 cursor-pointer">
                {book.author}
              </span>
            </p>

            {/* Rating Stars */}
            <div className="flex items-center gap-3 mt-3">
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
              <span className="text-xs text-slate-500">
                ({book.reviewCount} verified reviews)
              </span>
            </div>
          </div>

          {/* Pricing Box */}
          <div className="p-5 bg-slate-50 border border-slate-200 rounded-2xl flex items-baseline gap-4">
            <span className="text-3xl sm:text-4xl font-black text-slate-900">
              ${currentPrice.toFixed(2)}
            </span>
            {book.originalPrice && (
              <span className="text-lg text-slate-400 line-through">
                ${book.originalPrice.toFixed(2)}
              </span>
            )}
            <span className="text-xs font-bold text-emerald-700 bg-emerald-100 px-2.5 py-1 rounded-md">
              Save {book.discountPercentage || 20}% Today
            </span>
          </div>

          {/* Format Selection Buttons */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2.5">
              Available Editions / Formats
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {book.formats.map((fmt) => {
                const isSelected = selectedFormat === fmt.format;
                return (
                  <button
                    key={fmt.format}
                    type="button"
                    onClick={() => setSelectedFormat(fmt.format)}
                    className={`p-3 rounded-2xl border text-left transition-all ${
                      isSelected
                        ? 'border-indigo-600 bg-indigo-50/60 ring-2 ring-indigo-600/20 shadow-sm'
                        : 'border-slate-200 hover:border-slate-300 bg-white'
                    }`}
                  >
                    <p className="font-bold text-xs text-slate-800">{fmt.format}</p>
                    <p className="text-xs font-black text-indigo-600 mt-0.5">
                      ${fmt.price.toFixed(2)}
                    </p>
                    <p className="text-[10px] text-emerald-600 font-semibold mt-1">In Stock</p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quantity & Cart Buttons */}
          <div className="space-y-3 pt-2">
            <div className="flex items-center gap-3">
              <div className="flex items-center border border-slate-200 rounded-xl bg-slate-50 p-1">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="w-10 h-10 flex items-center justify-center text-slate-600 hover:bg-white rounded-lg font-bold transition-colors"
                >
                  -
                </button>
                <span className="w-10 text-center font-bold text-slate-900">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(book.stockCount, q + 1))}
                  className="w-10 h-10 flex items-center justify-center text-slate-600 hover:bg-white rounded-lg font-bold transition-colors"
                >
                  +
                </button>
              </div>

              <button
                onClick={handleAddToCart}
                className="flex-1 py-3.5 px-6 bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm rounded-xl shadow-lg flex items-center justify-center gap-2 transition-all"
              >
                <ShoppingCart className="w-4 h-4" />
                Add to Cart • ${(currentPrice * quantity).toFixed(2)}
              </button>

              <button
                onClick={handleToggleWishlist}
                className={`p-3.5 rounded-xl border transition-colors shadow-sm ${
                  isFavorite
                    ? 'border-rose-300 bg-rose-50 text-rose-600'
                    : 'border-slate-200 text-slate-600 hover:text-rose-600 hover:bg-slate-50'
                }`}
                title="Save to Wishlist"
              >
                <Heart className={`w-5 h-5 ${isFavorite ? 'fill-current text-rose-600' : ''}`} />
              </button>
            </div>

            {/* Instant Buy Now Button */}
            <button
              onClick={handleBuyNow}
              className="w-full py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm rounded-xl shadow-lg shadow-indigo-600/25 transition-all"
            >
              Instant Buy Now (Fast Checkout)
            </button>
          </div>

          {/* Quick Specifications Table */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 bg-white border border-slate-200 rounded-2xl text-xs">
            <div>
              <p className="text-slate-400">Pages</p>
              <p className="font-bold text-slate-800">{book.pages} pages</p>
            </div>
            <div>
              <p className="text-slate-400">Publisher</p>
              <p className="font-bold text-slate-800">{book.publisher}</p>
            </div>
            <div>
              <p className="text-slate-400">Year</p>
              <p className="font-bold text-slate-800">{book.publishedYear}</p>
            </div>
            <div>
              <p className="text-slate-400">Language</p>
              <p className="font-bold text-slate-800">{book.language}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs Section: Synopsis, Specifications, Author, Reviews */}
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm overflow-hidden">
        {/* Tab Headers */}
        <div className="flex border-b border-slate-200 overflow-x-auto bg-slate-50/50">
          <button
            onClick={() => setActiveTab('synopsis')}
            className={`px-6 py-4 text-xs sm:text-sm font-bold border-b-2 transition-colors whitespace-nowrap ${
              activeTab === 'synopsis'
                ? 'border-indigo-600 text-indigo-600 bg-white'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            Full Book Synopsis
          </button>
          <button
            onClick={() => setActiveTab('specs')}
            className={`px-6 py-4 text-xs sm:text-sm font-bold border-b-2 transition-colors whitespace-nowrap ${
              activeTab === 'specs'
                ? 'border-indigo-600 text-indigo-600 bg-white'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            Product Specs & ISBN
          </button>
          <button
            onClick={() => setActiveTab('author')}
            className={`px-6 py-4 text-xs sm:text-sm font-bold border-b-2 transition-colors whitespace-nowrap ${
              activeTab === 'author'
                ? 'border-indigo-600 text-indigo-600 bg-white'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            About the Author
          </button>
          <button
            onClick={() => setActiveTab('reviews')}
            className={`px-6 py-4 text-xs sm:text-sm font-bold border-b-2 transition-colors whitespace-nowrap flex items-center gap-2 ${
              activeTab === 'reviews'
                ? 'border-indigo-600 text-indigo-600 bg-white'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            <span>Customer Reviews</span>
            <span className="bg-indigo-100 text-indigo-700 text-xs px-2 py-0.5 rounded-full font-bold">
              {reviewsList.length}
            </span>
          </button>
        </div>

        {/* Tab Contents */}
        <div className="p-6 sm:p-10">
          {activeTab === 'synopsis' && (
            <div className="prose max-w-none text-slate-700 text-sm leading-relaxed space-y-4">
              <p className="text-base font-semibold text-slate-900">
                {book.description}
              </p>
              <p>{book.fullSynopsis || book.description}</p>
              <div className="flex flex-wrap gap-2 pt-4">
                {book.tags.map((tag) => (
                  <span
                    key={tag}
                    className="bg-slate-100 text-slate-700 text-xs font-semibold px-3 py-1 rounded-full"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'specs' && (
            <div className="max-w-2xl space-y-3 text-xs sm:text-sm">
              <div className="grid grid-cols-2 py-2 border-b border-slate-100">
                <span className="text-slate-500 font-medium">ISBN-13</span>
                <span className="font-mono font-bold text-slate-900">{book.isbn}</span>
              </div>
              <div className="grid grid-cols-2 py-2 border-b border-slate-100">
                <span className="text-slate-500 font-medium">Publisher</span>
                <span className="font-bold text-slate-900">{book.publisher}</span>
              </div>
              <div className="grid grid-cols-2 py-2 border-b border-slate-100">
                <span className="text-slate-500 font-medium">Publication Year</span>
                <span className="font-bold text-slate-900">{book.publishedYear}</span>
              </div>
              <div className="grid grid-cols-2 py-2 border-b border-slate-100">
                <span className="text-slate-500 font-medium">Print Length</span>
                <span className="font-bold text-slate-900">{book.pages} pages</span>
              </div>
              <div className="grid grid-cols-2 py-2 border-b border-slate-100">
                <span className="text-slate-500 font-medium">Language</span>
                <span className="font-bold text-slate-900">{book.language}</span>
              </div>
              <div className="grid grid-cols-2 py-2">
                <span className="text-slate-500 font-medium">Dimensions</span>
                <span className="font-bold text-slate-900">6.2 x 1.4 x 9.3 inches</span>
              </div>
            </div>
          )}

          {activeTab === 'author' && (
            <div className="max-w-2xl space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-indigo-600 text-white font-black text-xl flex items-center justify-center shadow-md">
                  <User className="w-7 h-7" />
                </div>
                <div>
                  <h3 className="font-black text-lg text-slate-900">{book.author}</h3>
                  <p className="text-xs text-slate-500">Author & Thought Leader</p>
                </div>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                {book.authorBio ||
                  `${book.author} is an esteemed author renowned worldwide for deep insights, master craft in their field, and compelling storytelling.`}
              </p>
            </div>
          )}

          {activeTab === 'reviews' && (
            <div className="space-y-8">
              {/* Reviews Summary Header */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
                <div>
                  <div className="flex items-center gap-3">
                    <span className="text-3xl font-black text-slate-900">{book.rating}</span>
                    <div>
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
                      <p className="text-xs text-slate-500">Based on {reviewsList.length} verified ratings</p>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => setShowReviewForm(!showReviewForm)}
                  className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl shadow-sm flex items-center gap-2 transition-colors"
                >
                  <MessageSquarePlus className="w-4 h-4" />
                  {showReviewForm ? 'Cancel Review' : 'Write a Review'}
                </button>
              </div>

              {/* Write Review Form */}
              {showReviewForm && (
                <form
                  onSubmit={handleSubmitReview}
                  className="p-6 bg-slate-50 border border-slate-200 rounded-2xl space-y-4 animate-in fade-in duration-200"
                >
                  <h4 className="font-bold text-sm text-slate-900">Share Your Experience</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={newReviewAuthor}
                        onChange={(e) => setNewReviewAuthor(e.target.value)}
                        placeholder="e.g. Alex Morgan"
                        className="w-full text-xs p-2.5 bg-white border border-slate-300 rounded-xl outline-none focus:border-indigo-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Rating (Stars)
                      </label>
                      <select
                        value={newReviewRating}
                        onChange={(e) => setNewReviewRating(Number(e.target.value))}
                        className="w-full text-xs p-2.5 bg-white border border-slate-300 rounded-xl outline-none focus:border-indigo-500"
                      >
                        <option value={5}>5 Stars - Outstanding</option>
                        <option value={4}>4 Stars - Very Good</option>
                        <option value={3}>3 Stars - Average</option>
                        <option value={2}>2 Stars - Below Average</option>
                        <option value={1}>1 Star - Poor</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Review Title
                    </label>
                    <input
                      type="text"
                      value={newReviewTitle}
                      onChange={(e) => setNewReviewTitle(e.target.value)}
                      placeholder="e.g. Highly recommend this book!"
                      className="w-full text-xs p-2.5 bg-white border border-slate-300 rounded-xl outline-none focus:border-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Your Thoughts *
                    </label>
                    <textarea
                      required
                      rows={3}
                      value={newReviewComment}
                      onChange={(e) => setNewReviewComment(e.target.value)}
                      placeholder="What did you like or dislike about this book?"
                      className="w-full text-xs p-2.5 bg-white border border-slate-300 rounded-xl outline-none focus:border-indigo-500"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl shadow-md transition-colors"
                  >
                    Submit Review
                  </button>
                </form>
              )}

              {/* Reviews List */}
              <div className="space-y-4 divide-y divide-slate-100">
                {reviewsList.map((rev) => (
                  <div key={rev.id} className="pt-4 first:pt-0 space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-slate-200 text-slate-700 font-bold flex items-center justify-center text-xs">
                          {rev.userName.charAt(0)}
                        </div>
                        <div>
                          <p className="text-xs font-bold text-slate-900">{rev.userName}</p>
                          {rev.verifiedPurchase && (
                            <span className="flex items-center gap-1 text-[10px] text-emerald-600 font-medium">
                              <CheckCircle2 className="w-3 h-3" /> Verified Purchase
                            </span>
                          )}
                        </div>
                      </div>
                      <span className="text-xs text-slate-400">{rev.date}</span>
                    </div>

                    <div className="flex text-amber-400">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-3.5 h-3.5 ${
                            i < rev.rating ? 'fill-current' : 'text-slate-200'
                          }`}
                        />
                      ))}
                    </div>

                    <h5 className="font-bold text-xs text-slate-800">{rev.title}</h5>
                    <p className="text-xs text-slate-600 leading-relaxed">{rev.comment}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Related Books Section */}
      {relatedBooks.length > 0 && (
        <section className="space-y-6 pt-6">
          <div className="flex items-center gap-2.5">
            <BookOpen className="w-5 h-5 text-indigo-600" />
            <h3 className="text-xl sm:text-2xl font-black text-slate-900">
              Readers Also Explored in {book.category}
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedBooks.map((relBook) => (
              <BookCard
                key={relBook.id}
                book={relBook}
                onSelect={onSelectBook}
                onQuickView={onQuickView}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
