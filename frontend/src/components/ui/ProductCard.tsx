'use client';

import React from 'react';
import Image from 'next/image';
import { Product } from '@/lib/api';
import { formatPrice } from '@/lib/helpers';
import Button from './Button';

interface ProductCardProps {
  product: Product;
  onAddToCart: (productId: number) => Promise<void>;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  const [adding, setAdding] = React.useState(false);

  const handleAddToCart = async () => {
    setAdding(true);
    try {
      await onAddToCart(product.id);
    } finally {
      setAdding(false);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      <div className="relative h-64 bg-gray-200">
        <Image
          src={product.image_url}
          alt={product.name}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">{product.name}</h3>
        <p className="text-sm text-gray-600 mb-3 line-clamp-2">{product.description}</p>
        <div className="flex items-center justify-between mb-3">
          <span className="text-xl font-bold text-blue-600">
            {formatPrice(product.price)}
          </span>
          <span className={`text-sm ${product.stock > 0 ? 'text-green-600' : 'text-red-600'}`}>
            {product.stock > 0 ? `재고 ${product.stock}개` : '품절'}
          </span>
        </div>
        <Button
          fullWidth
          onClick={handleAddToCart}
          disabled={product.stock === 0}
          loading={adding}
        >
          {product.stock > 0 ? '장바구니 담기' : '품절'}
        </Button>
      </div>
    </div>
  );
};

export default ProductCard;
