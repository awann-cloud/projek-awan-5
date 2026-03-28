import ProductCard from './ProductCard';

function WishlistPage({
  products,
  likes,
  cartQuantities,
  onToggleLike,
  onAddToCart,
  onGoToCatalog,
}) {
  return (
    <section style={{ display: 'grid', gap: 12 }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 10,
        }}
      >
        <h2 style={{ margin: 0 }}>Wishlist</h2>
        <button
          type="button"
          onClick={onGoToCatalog}
          style={{
            border: '1px solid #d1d5db',
            borderRadius: 8,
            background: '#ffffff',
            padding: '8px 12px',
            fontWeight: 600,
            cursor: 'pointer',
          }}
        >
          Browse More Product
        </button>
      </div>

      {products.length === 0 ? (
        <article
          style={{
            background: '#ffffff',
            border: '1px dashed #d1d5db',
            borderRadius: 12,
            padding: 20,
            color: '#6b7280',
          }}
        >
          Belum ada produk di wishlist. Klik Save to Wishlist di halaman catalog.
        </article>
      ) : (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
            gap: 16,
          }}
        >
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              isLiked={Boolean(likes[product.id])}
              cartQuantity={cartQuantities[product.id] ?? 0}
              onToggleLike={onToggleLike}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default WishlistPage;