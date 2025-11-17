"use client";

import Image from 'next/image';
import { Product, formatInr } from '@/data/products';

export type ProductCardProps = {
  product: Product;
  onAdd: (product: Product) => void;
};

export function ProductCard({ product, onAdd }: ProductCardProps) {
  return (
    <div className="card">
      <div className="cardHeader">
        <Image
          className="cardImg"
          src={product.imageUrl}
          alt={product.name}
          width={800}
          height={600}
          priority
        />
        {product.badge ? <span className="tag">{product.badge}</span> : null}
      </div>
      <div className="cardBody">
        <div className="row">
          <div style={{ fontWeight: 700 }}>{product.name}</div>
          <div className="price">{formatInr(product.priceInInr)}</div>
        </div>
        <div className="row">
          <span className="muted">? {product.rating.toFixed(1)} ({product.reviews})</span>
          <span className="muted">{product.sizes.join(' ? ')}</span>
        </div>
        <div className="muted">{product.description}</div>
        <button className="button" onClick={() => onAdd(product)}>Add to cart</button>
      </div>
    </div>
  );
}
