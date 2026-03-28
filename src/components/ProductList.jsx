import ProductCard from './ProductCard';

function ProductList({
  products,
  likes,
  cartQuantities,
  onToggleLike,
  onAddToCart,
  searchTerm,
  onSearchTermChange,
  sortBy,
  onSortByChange,
}) {
  return (
    <section style={{ display: 'grid', gap: 12 }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 10,
          flexWrap: 'wrap',
        }}
      >
        <h2 style={{ marginTop: 0, marginBottom: 0 }}>Product Catalog</h2>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <input
            type="text"
            value={searchTerm}
            onChange={(event) => onSearchTermChange(event.target.value)}
            placeholder="Search product..."
            style={{
              border: '1px solid #d1d5db',
              borderRadius: 8,
              padding: '9px 12px',
              minWidth: 190,
            }}
          />
          <select
            value={sortBy}
            onChange={(event) => onSortByChange(event.target.value)}
            style={{
              border: '1px solid #d1d5db',
              borderRadius: 8,
              padding: '9px 12px',
            }}
          >
            <option value="default">Sort: Default</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="name-asc">Name: A-Z</option>
          </select>
        </div>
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
          Produk tidak ditemukan, coba kata kunci lain.
        </article>
      ) : null}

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
    </section>
  );
}

export default ProductList;
