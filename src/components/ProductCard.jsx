import { useState } from 'react';

function ProductCard({
  product,
  isLiked,
  cartQuantity,
  onToggleLike,
  onAddToCart,
}) {
  const [showDetail, setShowDetail] = useState(false);

  const formattedPrice = new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(product.price);

  return (
    <article
      style={{
        border: '1px solid #fde68a',
        borderRadius: 12,
        padding: 16,
        display: 'grid',
        gap: 12,
        background: 'linear-gradient(180deg, #ffffff 0%, #fff7ed 100%)',
      }}
    >
      <img
        src={product.image}
        alt={product.name}
        style={{
          width: '100%',
          aspectRatio: '4 / 3',
          objectFit: 'cover',
          borderRadius: 8,
        }}
      />

      <div>
        <h3 style={{ margin: '0 0 6px', fontSize: 18 }}>{product.name}</h3>
        {showDetail && (
          <p style={{ margin: '0 0 8px', color: '#4b5563' }}>{product.description}</p>
        )}
        <strong style={{ color: '#b45309' }}>{formattedPrice}</strong>
      </div>

      <button
        type="button"
        onClick={() => setShowDetail((prev) => !prev)}
        style={{
          border: '1px solid #d1d5db',
          borderRadius: 8,
          padding: '10px 12px',
          background: '#ffffff',
          cursor: 'pointer',
          fontWeight: 600,
        }}
      >
        {showDetail ? 'Hide Detail' : 'View Detail'}
      </button>

      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        <button
          type="button"
          onClick={() => onToggleLike(product.id)}
          style={{
            flex: '1 1 140px',
            border: '1px solid #fca5a5',
            borderRadius: 8,
            padding: '10px 12px',
            background: isLiked ? '#ef4444' : '#fff1f2',
            color: isLiked ? '#ffffff' : '#9f1239',
            cursor: 'pointer',
            fontWeight: 700,
            letterSpacing: '0.2px',
          }}
        >
          {isLiked ? 'Saved in Wishlist' : 'Save to Wishlist'}
        </button>

        <button
          type="button"
          onClick={() => onAddToCart(product.id)}
          style={{
            flex: '1 1 140px',
            border: '1px solid #9a3412',
            borderRadius: 8,
            padding: '10px 12px',
            background: '#c2410c',
            color: '#ffffff',
            cursor: 'pointer',
            fontWeight: 700,
            letterSpacing: '0.2px',
          }}
        >
          Add to Cart • {cartQuantity}
        </button>
      </div>
    </article>
  );
}

export default ProductCard;
