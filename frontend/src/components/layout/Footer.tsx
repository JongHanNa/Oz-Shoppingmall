import React from 'react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-800 text-white mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">모두의 쇼핑몰</h3>
            <p className="text-gray-400 text-sm">
              최고의 품질과 합리적인 가격의<br />
              온라인 쇼핑몰입니다.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">바로가기</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="/products" className="text-gray-400 hover:text-white">
                  상품 목록
                </a>
              </li>
              <li>
                <a href="/cart" className="text-gray-400 hover:text-white">
                  장바구니
                </a>
              </li>
              <li>
                <a href="/my-page" className="text-gray-400 hover:text-white">
                  마이페이지
                </a>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="text-lg font-semibold mb-4">고객센터</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>이메일: support@shopping-mall.com</li>
              <li>전화: 1234-5678</li>
              <li>운영시간: 평일 09:00 - 18:00</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-6 text-center text-sm text-gray-400">
          <p>&copy; {currentYear} 모두의 쇼핑몰. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
