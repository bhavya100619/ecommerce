import { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { QuickViewModal } from './components/QuickViewModal';
import { CartDrawer } from './components/CartDrawer';
import { HomePage } from './pages/HomePage';
import { ShopPage } from './pages/ShopPage';
import { BookDetailsPage } from './pages/BookDetailsPage';
import { WishlistPage } from './pages/WishlistPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { OrderConfirmationPage } from './pages/OrderConfirmationPage';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';
import { ToastProvider } from './context/ToastContext';
import { ActivePage, Book, BookCategory, FilterOptions, Order } from './types';
import { BOOKS_DATA } from './data/books';

const initialFilters: FilterOptions = {
  category: 'All',
  format: 'All',
  priceRange: [0, 60],
  minRating: 0,
  sortBy: 'featured',
  inStockOnly: false,
  searchQuery: '',
};

function MainApp() {
  const [activePage, setActivePage] = useState<ActivePage>('home');
  const [selectedBook, setSelectedBook] = useState<Book>(BOOKS_DATA[0]);
  const [quickViewBook, setQuickViewBook] = useState<Book | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [filters, setFilters] = useState<FilterOptions>(initialFilters);
  const [lastOrder, setLastOrder] = useState<Order | null>(null);

  // Scroll to top whenever the page changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activePage, selectedBook]);

  const handleSelectBook = (book: Book) => {
    setSelectedBook(book);
    setActivePage('book-details');
  };

  const handleQuickView = (book: Book) => {
    setQuickViewBook(book);
  };

  const handleNavigateToShop = (category: BookCategory = 'All') => {
    setFilters((prev) => ({
      ...prev,
      category,
      searchQuery: '',
    }));
    setActivePage('shop');
  };

  const handleSearchSubmit = (query: string) => {
    setFilters((prev) => ({
      ...prev,
      searchQuery: query,
    }));
    setActivePage('shop');
  };

  const handleResetFilters = () => {
    setFilters(initialFilters);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-sans selection:bg-indigo-600 selection:text-white">
      {/* Main Navbar */}
      <Navbar
        activePage={activePage}
        setActivePage={setActivePage}
        onSelectBook={handleSelectBook}
        onSearchSubmit={handleSearchSubmit}
        searchQuery={filters.searchQuery}
        setSearchQuery={(q) => setFilters((prev) => ({ ...prev, searchQuery: q }))}
        onOpenCart={() => setIsCartOpen(true)}
      />

      {/* Main View Router */}
      <main className="flex-1">
        {activePage === 'home' && (
          <HomePage
            onSelectBook={handleSelectBook}
            onQuickView={handleQuickView}
            onNavigateToShop={handleNavigateToShop}
          />
        )}

        {activePage === 'shop' && (
          <ShopPage
            onSelectBook={handleSelectBook}
            onQuickView={handleQuickView}
            filters={filters}
            setFilters={setFilters}
            onResetFilters={handleResetFilters}
          />
        )}

        {activePage === 'book-details' && selectedBook && (
          <BookDetailsPage
            book={selectedBook}
            onSelectBook={handleSelectBook}
            onQuickView={handleQuickView}
            setActivePage={setActivePage}
          />
        )}

        {activePage === 'wishlist' && (
          <WishlistPage
            setActivePage={setActivePage}
            onSelectBook={handleSelectBook}
          />
        )}

        {activePage === 'checkout' && (
          <CheckoutPage
            setActivePage={setActivePage}
            onOrderComplete={(order) => setLastOrder(order)}
          />
        )}

        {activePage === 'order-confirmation' && (
          <OrderConfirmationPage
            order={lastOrder}
            setActivePage={setActivePage}
          />
        )}
      </main>

      {/* Global Quick View Modal */}
      <QuickViewModal
        book={quickViewBook}
        onClose={() => setQuickViewBook(null)}
        onViewFullDetails={handleSelectBook}
      />

      {/* Global Shopping Cart Slide-over Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        setActivePage={setActivePage}
        onSelectBook={handleSelectBook}
      />

      {/* Footer */}
      <Footer
        setActivePage={setActivePage}
        onSelectCategory={handleNavigateToShop}
      />
    </div>
  );
}

export default function App() {
  return (
    <ToastProvider>
      <CartProvider>
        <WishlistProvider>
          <MainApp />
        </WishlistProvider>
      </CartProvider>
    </ToastProvider>
  );
}
