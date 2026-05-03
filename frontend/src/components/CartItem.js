import React from 'react';

const CartItem = React.memo(({ item, onRemove, onUpdate }) => {
  return (
    <div style={styles.item}>
      <div style={styles.itemInfo}>
        <h3 style={styles.itemName}>
          {item.product ? item.product.name : 'Product'}
        </h3>
        <p style={styles.itemPrice}>${item.price} each</p>
      </div>

      <div style={styles.itemActions}>
        <button
          onClick={() => onUpdate(item.id, item.quantity - 1)}
          style={styles.qtyBtn}
        >
          -
        </button>

        <span style={styles.qty}>{item.quantity}</span>

        <button
          onClick={() => onUpdate(item.id, item.quantity + 1)}
          style={styles.qtyBtn}
        >
          +
        </button>

        <span style={styles.subtotal}>
          ${(item.price * item.quantity).toFixed(2)}
        </span>

        <button
          onClick={() => onRemove(item.id)}
          style={styles.removeBtn}
        >
          Remove
        </button>
      </div>
    </div>
  );
});

const styles = {
  item: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '16px',
    background: '#fff',
    borderRadius: '8px',
    boxShadow: '0 1px 4px rgba(0,0,0,0.1)',
    marginBottom: '12px',
  },
  itemInfo: {},
  itemName: { margin: 0, color: '#2c3e50', fontSize: '16px' },
  itemPrice: { color: '#666', fontSize: '14px', margin: '4px 0 0' },
  itemActions: { display: 'flex', alignItems: 'center', gap: '12px' },
  qtyBtn: {
    width: '32px',
    height: '32px',
    border: '1px solid #ddd',
    borderRadius: '4px',
    background: '#f8f9fa',
    cursor: 'pointer',
    fontSize: '16px',
  },
  qty: {
    fontSize: '16px',
    fontWeight: 'bold',
    minWidth: '20px',
    textAlign: 'center'
  },
  subtotal: {
    fontSize: '16px',
    fontWeight: 'bold',
    color: '#27ae60',
    minWidth: '80px'
  },
  removeBtn: {
    background: '#e74c3c',
    color: '#fff',
    border: 'none',
    padding: '6px 12px',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '13px',
  },
};

export default CartItem;