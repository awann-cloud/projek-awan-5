import ReceiptView from './ReceiptView';

function PaymentPage({
  cartLineItems,
  totalCartItems,
  totalCartAmount,
  selectedPaymentMethod,
  onChangePaymentMethod,
  onPayNow,
  onIncreaseQuantity,
  onDecreaseQuantity,
  onRemoveItem,
  isProcessingPayment,
  receipt,
  onCloseReceipt,
  onBackToCatalog,
}) {
  const currency = new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  });

  const paymentMethods = ['QRIS', 'Virtual Account', 'E-Wallet', 'Credit Card'];

  return (
    <section style={{ display: 'grid', gap: 14 }}>
      <article
        style={{
          background: '#ffffff',
          border: '1px solid #e5e7eb',
          borderRadius: 14,
          padding: 18,
          display: 'grid',
          gap: 12,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 12,
            flexWrap: 'wrap',
          }}
        >
          <h2 style={{ margin: 0 }}>Payment Page</h2>
          <button
            type="button"
            onClick={onBackToCatalog}
            style={{
              border: '1px solid #d1d5db',
              borderRadius: 8,
              background: '#f9fafb',
              padding: '8px 12px',
              cursor: 'pointer',
              fontWeight: 600,
            }}
          >
            Back to Catalog
          </button>
        </div>

        {cartLineItems.length === 0 ? (
          <p style={{ margin: 0, color: '#6b7280' }}>
            Cart masih kosong. Pilih produk dulu dari halaman catalog.
          </p>
        ) : (
          <>
            <div
              style={{
                border: '1px solid #e5e7eb',
                borderRadius: 10,
                overflow: 'hidden',
              }}
            >
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead style={{ background: '#f9fafb' }}>
                  <tr>
                    <th style={{ textAlign: 'left', padding: 10 }}>Product</th>
                    <th style={{ textAlign: 'center', padding: 10 }}>Qty</th>
                    <th style={{ textAlign: 'right', padding: 10 }}>Subtotal</th>
                    <th style={{ textAlign: 'center', padding: 10 }}>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {cartLineItems.map((item) => (
                    <tr key={item.id}>
                      <td style={{ padding: 10, borderTop: '1px solid #f3f4f6' }}>{item.name}</td>
                      <td
                        style={{
                          padding: 10,
                          borderTop: '1px solid #f3f4f6',
                          textAlign: 'center',
                        }}
                      >
                        <div
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            border: '1px solid #d1d5db',
                            borderRadius: 8,
                            overflow: 'hidden',
                          }}
                        >
                          <button
                            type="button"
                            onClick={() => onDecreaseQuantity(item.id)}
                            style={{
                              border: 'none',
                              padding: '4px 10px',
                              background: '#f9fafb',
                              cursor: 'pointer',
                            }}
                          >
                            -
                          </button>
                          <span style={{ padding: '0 10px', fontWeight: 600 }}>{item.quantity}</span>
                          <button
                            type="button"
                            onClick={() => onIncreaseQuantity(item.id)}
                            style={{
                              border: 'none',
                              padding: '4px 10px',
                              background: '#f9fafb',
                              cursor: 'pointer',
                            }}
                          >
                            +
                          </button>
                        </div>
                      </td>
                      <td
                        style={{
                          padding: 10,
                          borderTop: '1px solid #f3f4f6',
                          textAlign: 'right',
                        }}
                      >
                        {currency.format(item.subtotal)}
                      </td>
                      <td
                        style={{
                          padding: 10,
                          borderTop: '1px solid #f3f4f6',
                          textAlign: 'center',
                        }}
                      >
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.id)}
                          style={{
                            border: '1px solid #fecaca',
                            borderRadius: 8,
                            background: '#fff1f2',
                            color: '#9f1239',
                            padding: '6px 10px',
                            cursor: 'pointer',
                            fontWeight: 600,
                          }}
                        >
                          Remove
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <label style={{ display: 'grid', gap: 6 }}>
              <span style={{ fontWeight: 600 }}>Payment Method</span>
              <select
                value={selectedPaymentMethod}
                onChange={(event) => onChangePaymentMethod(event.target.value)}
                style={{
                  border: '1px solid #d1d5db',
                  borderRadius: 8,
                  padding: '10px 12px',
                }}
              >
                {paymentMethods.map((method) => (
                  <option key={method} value={method}>
                    {method}
                  </option>
                ))}
              </select>
            </label>

            <p style={{ margin: 0 }}>
              <strong>Total Bayar:</strong> {totalCartItems} item(s) -{' '}
              {currency.format(totalCartAmount)}
            </p>

            <button
              type="button"
              onClick={onPayNow}
              disabled={isProcessingPayment}
              style={{
                border: 'none',
                borderRadius: 10,
                padding: '12px 14px',
                background: isProcessingPayment ? '#6b7280' : '#ea580c',
                color: '#ffffff',
                cursor: isProcessingPayment ? 'not-allowed' : 'pointer',
                fontWeight: 700,
              }}
            >
              {isProcessingPayment ? 'Memproses Pembayaran...' : 'Bayar dan Cetak Struk'}
            </button>
          </>
        )}
      </article>

      {receipt && <ReceiptView receipt={receipt} onClose={onCloseReceipt} />}
    </section>
  );
}

export default PaymentPage;