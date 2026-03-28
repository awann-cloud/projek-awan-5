function CartSummary({ totalItems, totalAmount }) {
  if (totalItems <= 0) {
    return null;
  }

  const currency = new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(totalAmount);

  return (
    <aside
      style={{
        marginBottom: 14,
        padding: 14,
        borderRadius: 10,
        background: '#ecfeff',
        border: '1px solid #67e8f9',
      }}
    >
      <strong>Cart Summary:</strong> {totalItems} item(s) in cart - {currency}
    </aside>
  );
}

export default CartSummary;
