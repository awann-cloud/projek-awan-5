function ReceiptView({ receipt, onClose }) {
  const currency = new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  });

  return (
    <section
      style={{
        marginBottom: 20,
        borderRadius: 12,
        padding: 16,
        border: '1px solid #bbf7d0',
        background: '#f0fdf4',
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 12,
          marginBottom: 8,
        }}
      >
        <h2 style={{ margin: 0, fontSize: 20 }}>Struk Pembayaran</h2>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button
            type="button"
            onClick={() => window.print()}
            style={{
              border: '1px solid #86efac',
              borderRadius: 8,
              background: '#ffffff',
              padding: '8px 12px',
              cursor: 'pointer',
              fontWeight: 600,
            }}
          >
            Print
          </button>
          <button
            type="button"
            onClick={onClose}
            style={{
              border: '1px solid #86efac',
              borderRadius: 8,
              background: '#dcfce7',
              padding: '8px 12px',
              cursor: 'pointer',
            }}
          >
            Tutup
          </button>
        </div>
      </div>

      <p style={{ margin: '0 0 4px' }}>
        <strong>No. Invoice:</strong> {receipt.invoiceNumber}
      </p>
      <p style={{ margin: '0 0 4px' }}>
        <strong>Waktu Bayar:</strong> {receipt.paidAt}
      </p>
      <p style={{ margin: '0 0 12px' }}>
        <strong>Metode:</strong> {receipt.paymentMethod}
      </p>

      <div
        style={{
          border: '1px solid #86efac',
          borderRadius: 10,
          overflow: 'hidden',
          background: '#ffffff',
        }}
      >
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead style={{ background: '#f0fdf4' }}>
            <tr>
              <th style={{ textAlign: 'left', padding: 10 }}>Produk</th>
              <th style={{ textAlign: 'right', padding: 10 }}>Qty</th>
              <th style={{ textAlign: 'right', padding: 10 }}>Subtotal</th>
            </tr>
          </thead>
          <tbody>
            {receipt.items.map((item) => (
              <tr key={item.id}>
                <td style={{ padding: 10, borderTop: '1px solid #ecfeff' }}>{item.name}</td>
                <td
                  style={{
                    padding: 10,
                    borderTop: '1px solid #ecfeff',
                    textAlign: 'right',
                  }}
                >
                  {item.quantity}
                </td>
                <td
                  style={{
                    padding: 10,
                    borderTop: '1px solid #ecfeff',
                    textAlign: 'right',
                  }}
                >
                  {currency.format(item.subtotal)}
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <td style={{ padding: 10, borderTop: '1px solid #86efac' }}>
                <strong>Total</strong>
              </td>
              <td style={{ padding: 10, borderTop: '1px solid #86efac', textAlign: 'right' }}>
                <strong>{receipt.totalItems}</strong>
              </td>
              <td style={{ padding: 10, borderTop: '1px solid #86efac', textAlign: 'right' }}>
                <strong>{currency.format(receipt.totalAmount)}</strong>
              </td>
            </tr>
          </tfoot>
        </table>
      </div>
    </section>
  );
}

export default ReceiptView;