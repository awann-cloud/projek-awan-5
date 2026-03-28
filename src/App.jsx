import { useEffect, useMemo, useState } from 'react';
import ProductList from './components/ProductList';
import CartSummary from './components/CartSummary';
import DashboardStats from './components/DashboardStats';
import PaymentPage from './components/PaymentPage';
import WishlistPage from './components/WishlistPage';
import { products } from './data/products';

function App() {
  const [activePage, setActivePage] = useState('catalog');
  const [likes, setLikes] = useState(() => {
    try {
      const savedLikes = localStorage.getItem('rps_likes');
      return savedLikes ? JSON.parse(savedLikes) : {};
    } catch {
      return {};
    }
  });
  const [cartQuantities, setCartQuantities] = useState({});
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState('QRIS');
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);
  const [receipt, setReceipt] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('default');

  useEffect(() => {
    localStorage.setItem('rps_likes', JSON.stringify(likes));
  }, [likes]);

  const handleToggleLike = (productId) => {
    setLikes((prevLikes) => ({
      ...prevLikes,
      [productId]: !prevLikes[productId],
    }));
  };

  const handleAddToCart = (productId) => {
    setCartQuantities((prevQuantities) => ({
      ...prevQuantities,
      [productId]: (prevQuantities[productId] ?? 0) + 1,
    }));
  };

  const handleDecreaseCart = (productId) => {
    setCartQuantities((prevQuantities) => {
      const currentQty = prevQuantities[productId] ?? 0;
      if (currentQty <= 1) {
        const { [productId]: removedQty, ...rest } = prevQuantities;
        return rest;
      }

      return {
        ...prevQuantities,
        [productId]: currentQty - 1,
      };
    });
  };

  const handleRemoveCartItem = (productId) => {
    setCartQuantities((prevQuantities) => {
      const { [productId]: removedQty, ...rest } = prevQuantities;
      return rest;
    });
  };

  const totalCartItems = useMemo(
    () =>
      Object.values(cartQuantities).reduce(
        (total, quantity) => total + quantity,
        0,
      ),
    [cartQuantities],
  );

  const totalLikedItems = useMemo(
    () => Object.values(likes).filter(Boolean).length,
    [likes],
  );

  const wishlistProducts = useMemo(
    () => products.filter((product) => Boolean(likes[product.id])),
    [likes],
  );

  const visibleProducts = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase();
    const filtered = products.filter((product) =>
      product.name.toLowerCase().includes(normalizedSearch),
    );

    const sorted = [...filtered];
    if (sortBy === 'price-asc') {
      sorted.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      sorted.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'name-asc') {
      sorted.sort((a, b) => a.name.localeCompare(b.name));
    }

    return sorted;
  }, [searchTerm, sortBy]);

  const cartLineItems = useMemo(
    () =>
      products
        .filter((product) => (cartQuantities[product.id] ?? 0) > 0)
        .map((product) => {
          const quantity = cartQuantities[product.id] ?? 0;
          return {
            id: product.id,
            name: product.name,
            price: product.price,
            quantity,
            subtotal: quantity * product.price,
          };
        }),
    [cartQuantities],
  );

  const totalCartAmount = useMemo(
    () => cartLineItems.reduce((total, item) => total + item.subtotal, 0),
    [cartLineItems],
  );

  const handlePayment = () => {
    if (totalCartItems <= 0 || isProcessingPayment) {
      return;
    }

    setIsProcessingPayment(true);

    setTimeout(() => {
      const invoiceNumber = `INV-${Date.now().toString().slice(-8)}`;
      const paidAt = new Date().toLocaleString('id-ID');

      setReceipt({
        invoiceNumber,
        paidAt,
        paymentMethod: selectedPaymentMethod,
        items: cartLineItems,
        totalItems: totalCartItems,
        totalAmount: totalCartAmount,
      });

      setCartQuantities({});
      setIsProcessingPayment(false);
      setActivePage('payment');
    }, 1200);
  };

  const cartIcon = (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M3 3h2l1.2 6.2a2 2 0 0 0 2 1.6h8.8a2 2 0 0 0 2-1.6L20 6H7"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="10" cy="19" r="1.5" fill="currentColor" />
      <circle cx="17" cy="19" r="1.5" fill="currentColor" />
    </svg>
  );

  return (
    <main
      style={{
        minHeight: '100vh',
        background:
          'radial-gradient(circle at 10% 0%, #ffedd5 0%, #fff7ed 35%, #f9fafb 100%)',
        padding: '28px 16px 40px',
        fontFamily: "'Trebuchet MS', 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      }}
    >
      <div style={{ maxWidth: 1024, margin: '0 auto' }}>
        <header
          style={{
            background: '#ffffff',
            border: '1px solid #e5e7eb',
            borderRadius: 14,
            padding: 18,
            marginBottom: 16,
            display: 'grid',
            gap: 14,
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: 12,
              flexWrap: 'wrap',
            }}
          >
            <div>
              <h1 style={{ marginTop: 0, marginBottom: 8 }}>Product Store</h1>
              <p style={{ color: '#4b5563', marginTop: 0, marginBottom: 0 }}>
                Mini e-commerce with dedicated payment page and receipt simulation.
              </p>
            </div>

            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <button
                type="button"
                onClick={() => setActivePage('catalog')}
                style={{
                  border: '1px solid #d1d5db',
                  borderRadius: 10,
                  background: activePage === 'catalog' ? '#111827' : '#ffffff',
                  color: activePage === 'catalog' ? '#ffffff' : '#111827',
                  padding: '10px 12px',
                  cursor: 'pointer',
                  fontWeight: 600,
                }}
              >
                Catalog
              </button>
              <button
                type="button"
                onClick={() => setActivePage('wishlist')}
                style={{
                  border: '1px solid #fca5a5',
                  borderRadius: 10,
                  background: activePage === 'wishlist' ? '#ef4444' : '#fff1f2',
                  color: activePage === 'wishlist' ? '#ffffff' : '#9f1239',
                  padding: '10px 12px',
                  cursor: 'pointer',
                  fontWeight: 700,
                }}
              >
                Wishlist ({totalLikedItems})
              </button>
              <button
                type="button"
                onClick={() => setActivePage('payment')}
                style={{
                  border: '1px solid #fb923c',
                  borderRadius: 10,
                  background: activePage === 'payment' ? '#ea580c' : '#fff7ed',
                  color: activePage === 'payment' ? '#ffffff' : '#9a3412',
                  padding: '10px 12px',
                  cursor: 'pointer',
                  fontWeight: 700,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                }}
              >
                {cartIcon}
                Payment ({totalCartItems})
              </button>
            </div>
          </div>
        </header>

        {activePage === 'catalog' ? (
          <>
            <DashboardStats
              totalProducts={products.length}
              totalLikedItems={totalLikedItems}
              totalCartItems={totalCartItems}
              totalCartAmount={totalCartAmount}
            />

            <CartSummary totalItems={totalCartItems} totalAmount={totalCartAmount} />

            <ProductList
              products={visibleProducts}
              likes={likes}
              cartQuantities={cartQuantities}
              onToggleLike={handleToggleLike}
              onAddToCart={handleAddToCart}
              searchTerm={searchTerm}
              onSearchTermChange={setSearchTerm}
              sortBy={sortBy}
              onSortByChange={setSortBy}
            />
          </>
        ) : activePage === 'wishlist' ? (
          <WishlistPage
            products={wishlistProducts}
            likes={likes}
            cartQuantities={cartQuantities}
            onToggleLike={handleToggleLike}
            onAddToCart={handleAddToCart}
            onGoToCatalog={() => setActivePage('catalog')}
          />
        ) : (
          <PaymentPage
            cartLineItems={cartLineItems}
            totalCartItems={totalCartItems}
            totalCartAmount={totalCartAmount}
            selectedPaymentMethod={selectedPaymentMethod}
            onChangePaymentMethod={setSelectedPaymentMethod}
            onPayNow={handlePayment}
            onIncreaseQuantity={handleAddToCart}
            onDecreaseQuantity={handleDecreaseCart}
            onRemoveItem={handleRemoveCartItem}
            isProcessingPayment={isProcessingPayment}
            receipt={receipt}
            onCloseReceipt={() => setReceipt(null)}
            onBackToCatalog={() => setActivePage('catalog')}
          />
        )}
      </div>
    </main>
  );
}

export default App;
