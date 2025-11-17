"use client";

import { useMemo, useState } from 'react';
import { products as allProducts, Product, formatInr } from '@/data/products';
import { ProductCard } from '@/components/ProductCard';
import { CartDrawer, CartItem } from '@/components/CartDrawer';

export default function Page() {
  const [query, setQuery] = useState('virat kohli baby boy dress');
  const [sort, setSort] = useState<'pop'|'price-asc'|'price-desc'|'rating'>('pop');
  const [tag, setTag] = useState<string>('all');
  const [maxPrice, setMaxPrice] = useState<number>(2000);
  const [cartOpen, setCartOpen] = useState(false);
  const [cart, setCart] = useState<CartItem[]>([]);

  const tags = useMemo(() => {
    const t = new Set<string>(['all']);
    allProducts.forEach(p => p.tags.forEach(x => t.add(x)));
    return Array.from(t);
  }, []);

  const products = useMemo(() => {
    let list = allProducts.filter(p =>
      p.name.toLowerCase().includes(query.toLowerCase()) ||
      p.description.toLowerCase().includes(query.toLowerCase()) ||
      p.tags.some(t => query.toLowerCase().includes(t))
    );
    if (tag !== 'all') list = list.filter(p => p.tags.includes(tag));
    list = list.filter(p => p.priceInInr <= maxPrice);
    switch (sort) {
      case 'price-asc': list = [...list].sort((a,b) => a.priceInInr - b.priceInInr); break;
      case 'price-desc': list = [...list].sort((a,b) => b.priceInInr - a.priceInInr); break;
      case 'rating': list = [...list].sort((a,b) => b.rating - a.rating); break;
      default: list = [...list].sort((a,b) => b.reviews - a.reviews);
    }
    return list;
  }, [query, sort, tag, maxPrice]);

  const totalItems = cart.reduce((sum, i) => sum + i.quantity, 0);

  function addToCart(product: Product) {
    setCart(prev => {
      const found = prev.find(i => i.product.id === product.id);
      if (found) return prev.map(i => i.product.id === product.id ? { ...i, quantity: i.quantity + 1 } : i);
      return [...prev, { product, quantity: 1 }];
    });
    setCartOpen(true);
  }

  function increase(id: string) {
    setCart(prev => prev.map(i => i.product.id === id ? { ...i, quantity: i.quantity + 1 } : i));
  }

  function decrease(id: string) {
    setCart(prev => prev.flatMap(i => i.product.id === id ? (i.quantity > 1 ? [{ ...i, quantity: i.quantity - 1 }] : []) : [i]));
  }

  function removeItem(id: string) {
    setCart(prev => prev.filter(i => i.product.id !== id));
  }

  return (
    <main>
      <header className="header">
        <div className="brand">
          <div style={{ width: 10, height: 10, borderRadius: 999, background: 'linear-gradient(90deg, var(--accent), var(--accent-2))' }} />
          <div>Cricket Babywear</div>
          <span className="badge">VK inspired</span>
        </div>
        <div className="searchBar">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M21 21L16.65 16.65M18 10.5C18 14.6421 14.6421 18 10.5 18C6.35786 18 3 14.6421 3 10.5C3 6.35786 6.35786 3 10.5 3C14.6421 3 18 6.35786 18 10.5Z" stroke="#aeb4bf" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
          <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search: virat kohli baby boy dress" aria-label="Search products" />
        </div>
        <button className="cartToggle" onClick={() => setCartOpen(true)}>
          <span>Cart</span>
          <span className="badge" aria-live="polite">{totalItems}</span>
        </button>
      </header>

      <div className="container">
        <div className="filters">
          <select className="select" value={sort} onChange={e => setSort(e.target.value as any)} aria-label="Sort products">
            <option value="pop">Sort: Popular</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>
          <select className="select" value={tag} onChange={e => setTag(e.target.value)} aria-label="Filter tag">
            {tags.map(t => <option key={t} value={t}>{t[0].toUpperCase()+t.slice(1)}</option>)}
          </select>
          <div>
            <div className="muted">Max Price: {formatInr(maxPrice)}</div>
            <input className="input" type="range" min={499} max={2000} step={50} value={maxPrice} onChange={e => setMaxPrice(parseInt(e.target.value))} />
          </div>
          <div />
        </div>

        <div className="grid">
          {products.map(p => (
            <ProductCard key={p.id} product={p} onAdd={addToCart} />
          ))}
        </div>
      </div>

      <CartDrawer
        open={cartOpen}
        items={cart}
        onClose={() => setCartOpen(false)}
        onIncrease={increase}
        onDecrease={decrease}
        onRemove={removeItem}
      />
    </main>
  );
}
