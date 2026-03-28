function DashboardStats({
  totalProducts,
  totalLikedItems,
  totalCartItems,
  totalCartAmount,
}) {
  const currency = new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(totalCartAmount);

  const stats = [
    { title: 'Total Product', value: totalProducts },
    { title: 'Wishlist', value: totalLikedItems },
    { title: 'Cart Items', value: totalCartItems },
    { title: 'Cart Value', value: currency },
  ];

  return (
    <section
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))',
        gap: 12,
        marginBottom: 16,
      }}
    >
      {stats.map((stat) => (
        <article
          key={stat.title}
          style={{
            background: '#111827',
            borderRadius: 12,
            border: '1px solid #1f2937',
            color: '#f9fafb',
            padding: '14px 16px',
          }}
        >
          <p
            style={{
              margin: 0,
              color: '#9ca3af',
              fontSize: 13,
            }}
          >
            {stat.title}
          </p>
          <h2
            style={{
              marginTop: 8,
              marginBottom: 0,
              fontSize: 22,
            }}
          >
            {stat.value}
          </h2>
        </article>
      ))}
    </section>
  );
}

export default DashboardStats;