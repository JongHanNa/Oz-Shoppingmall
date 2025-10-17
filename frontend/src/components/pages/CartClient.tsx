'use client';

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { useCartStore } from '@/store/cartStore';
import { useAuthStore } from '@/store/authStore';
import { formatPrice } from '@/lib/helpers';
import Button from '@/components/ui/Button';

const CartClient: React.FC = () => {
  const router = useRouter();
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const { items, total, loading, fetchCart, updateQuantity, removeItem } = useCartStore();

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login');
      return;
    }
    fetchCart();
  }, [isAuthenticated, fetchCart, router]);

  const handleQuantityChange = async (productId: number, newQuantity: number) => {
    if (newQuantity < 1) return;

    try {
      await updateQuantity(productId, newQuantity);
    } catch (err) {
      alert('수량 변경에 실패했습니다.');
    }
  };

  const handleRemove = async (productId: number) => {
    if (!confirm('이 상품을 장바구니에서 삭제하시겠습니까?')) return;

    try {
      await removeItem(productId);
    } catch (err) {
      alert('상품 삭제에 실패했습니다.');
    }
  };

  if (!isAuthenticated) {
    return null;
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          <p className="mt-4 text-gray-600">장바구니를 불러오는 중...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">장바구니</h1>

      {items.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-lg shadow-md">
          <p className="text-gray-600 text-lg mb-4">장바구니가 비어있습니다.</p>
          <Button onClick={() => router.push('/products')}>
            쇼핑 계속하기
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <div key={item.cart_id} className="bg-white rounded-lg shadow-md p-4 flex gap-4">
                <div className="relative w-24 h-24 flex-shrink-0">
                  <Image
                    src={item.image_url}
                    alt={item.name}
                    fill
                    className="object-cover rounded"
                    sizes="96px"
                  />
                </div>

                <div className="flex-1">
                  <h3 className="font-semibold text-lg">{item.name}</h3>
                  <p className="text-gray-600 text-sm mb-2">{item.description}</p>
                  <p className="text-blue-600 font-bold">{formatPrice(item.price)}</p>
                </div>

                <div className="flex flex-col items-end justify-between">
                  <button
                    onClick={() => handleRemove(item.product_id)}
                    className="text-red-600 hover:text-red-800"
                  >
                    ✕
                  </button>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleQuantityChange(item.product_id, item.quantity - 1)}
                      className="w-8 h-8 border rounded hover:bg-gray-100"
                      disabled={item.quantity <= 1}
                    >
                      -
                    </button>
                    <span className="w-12 text-center">{item.quantity}</span>
                    <button
                      onClick={() => handleQuantityChange(item.product_id, item.quantity + 1)}
                      className="w-8 h-8 border rounded hover:bg-gray-100"
                      disabled={item.quantity >= item.stock}
                    >
                      +
                    </button>
                  </div>

                  <p className="font-bold">{formatPrice(item.subtotal)}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-6 sticky top-4">
              <h2 className="text-xl font-bold mb-4">주문 요약</h2>

              <div className="space-y-2 mb-4">
                <div className="flex justify-between">
                  <span className="text-gray-600">상품 수량</span>
                  <span>{items.reduce((sum, item) => sum + item.quantity, 0)}개</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">상품 금액</span>
                  <span>{formatPrice(total)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">배송비</span>
                  <span className="text-green-600">무료</span>
                </div>
              </div>

              <div className="border-t pt-4 mb-6">
                <div className="flex justify-between text-lg font-bold">
                  <span>총 결제 금액</span>
                  <span className="text-blue-600">{formatPrice(total)}</span>
                </div>
              </div>

              <Button fullWidth size="lg">
                주문하기
              </Button>

              <Button
                fullWidth
                variant="outline"
                className="mt-2"
                onClick={() => router.push('/products')}
              >
                쇼핑 계속하기
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartClient;
