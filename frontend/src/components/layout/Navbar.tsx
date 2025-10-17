'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/authStore';
import { useCartStore } from '@/store/cartStore';
import Button from '@/components/ui/Button';

const Navbar: React.FC = () => {
  const router = useRouter();
  const { isAuthenticated, logout, checkAuth } = useAuthStore();
  const { items, fetchCart } = useCartStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    checkAuth();
    if (isAuthenticated) {
      fetchCart();
    }
  }, [isAuthenticated, checkAuth, fetchCart]);

  const handleLogout = () => {
    logout();
    router.push('/');
  };

  const cartItemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <span className="text-2xl font-bold text-blue-600">🛒 모두의 쇼핑몰</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-4">
            <Link href="/products" className="text-gray-700 hover:text-blue-600 px-3 py-2">
              상품 목록
            </Link>

            {isAuthenticated ? (
              <>
                <Link href="/cart" className="relative text-gray-700 hover:text-blue-600 px-3 py-2">
                  장바구니
                  {cartItemCount > 0 && (
                    <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                      {cartItemCount}
                    </span>
                  )}
                </Link>
                <Link href="/my-page" className="text-gray-700 hover:text-blue-600 px-3 py-2">
                  마이페이지
                </Link>
                <Button variant="secondary" size="sm" onClick={handleLogout}>
                  로그아웃
                </Button>
              </>
            ) : (
              <>
                <Link href="/login">
                  <Button variant="outline" size="sm">
                    로그인
                  </Button>
                </Link>
                <Link href="/signup">
                  <Button size="sm">
                    회원가입
                  </Button>
                </Link>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 space-y-2">
            <Link
              href="/products"
              className="block text-gray-700 hover:text-blue-600 px-3 py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              상품 목록
            </Link>

            {isAuthenticated ? (
              <>
                <Link
                  href="/cart"
                  className="block text-gray-700 hover:text-blue-600 px-3 py-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  장바구니 {cartItemCount > 0 && `(${cartItemCount})`}
                </Link>
                <Link
                  href="/my-page"
                  className="block text-gray-700 hover:text-blue-600 px-3 py-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  마이페이지
                </Link>
                <button
                  className="block w-full text-left text-gray-700 hover:text-blue-600 px-3 py-2"
                  onClick={() => {
                    handleLogout();
                    setMobileMenuOpen(false);
                  }}
                >
                  로그아웃
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className="block text-gray-700 hover:text-blue-600 px-3 py-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  로그인
                </Link>
                <Link
                  href="/signup"
                  className="block text-gray-700 hover:text-blue-600 px-3 py-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  회원가입
                </Link>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
