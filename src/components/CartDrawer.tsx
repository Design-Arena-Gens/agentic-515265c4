"use client";

import Image from 'next/image';
import { Product, formatInr } from '@/data/products';
import { useMemo } from 'react';

export type CartItem = { product: Product; quantity: number };

export type CartDrawerProps = {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onIncrease: (id: string) => void;
  onDecrease: (id: string) => void;
  onRemove: (id: string) => void;
};

export function CartDrawer({ open, items, onClose, onIncrease, onDecrease, onRemove }: CartDrawerProps) {
  const totals = useMemo(() => {
    const subtotal = items.reduce((sum, i) => sum + i.product.priceInInr * i.quantity, 0);
    const shipping = subtotal > 1999 ? 0 : 99;
    const total = subtotal + shipping;
    return { subtotal, shipping, total };
  }, [items]);

  return (
    <aside className={`drawer ${open ? 'open' : ''}`} aria-hidden={!open}>
      <div className="drawerHeader row">
        <div style={{ fontWeight: 700 }}>Your Cart</div>
        <div className="linkLike" onClick={onClose}>Close</div>
      </div>
      <div className="drawerList">
        {items.length === 0 ? (
          <div className="muted">Cart is empty. Add a match-day fit!</div>
        ) : (
          items.map(({ product, quantity }) => (
            <div className="itemRow" key={product.id}>
              <Image src={product.imageUrl} alt={product.name} width={64} height={64} style={{ borderRadius: 8, objectFit: 'cover' }} />
              <div>
                <div style={{ fontWeight: 600 }}>{product.name}</div>
                <div className="muted">{formatInr(product.priceInInr)}</div>
                <div className="qty">
                  <span className="linkLike" onClick={() => onDecrease(product.id)}>-</span>
                  <span>{quantity}</span>
                  <span className="linkLike" onClick={() => onIncrease(product.id)}>+</span>
                </div>
              </div>
              <div>
                <div style={{ textAlign: 'right', fontWeight: 700 }}>{formatInr(product.priceInInr * quantity)}</div>
                <div className="linkLike" onClick={() => onRemove(product.id)}>Remove</div>
              </div>
            </div>
          ))
        )}
      </div>
      <div className="drawerFooter" style={{ display: 'grid', gap: 8 }}>
        <div className="row"><span className="muted">Subtotal</span><span>{formatInr(totals.subtotal)}</span></div>
        <div className="row"><span className="muted">Shipping</span><span>{totals.shipping === 0 ? 'Free' : formatInr(totals.shipping)}</span></div>
        <div className="row" style={{ fontWeight: 800 }}><span>Total</span><span>{formatInr(totals.total)}</span></div>
        <button className="button">Checkout</button>
      </div>
    </aside>
  );
}
