import Link from 'next/link';
import Button from '@/components/ui/Button';

export default function Home() {
  return (
    <div className="bg-gradient-to-b from-blue-50 to-white">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            모두의 쇼핑몰에 오신 것을<br />환영합니다! 🛍️
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            최고의 품질과 합리적인 가격으로 제공하는<br />
            프리미엄 온라인 쇼핑 경험을 만나보세요
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="/products">
              <Button size="lg">
                지금 쇼핑하기
              </Button>
            </Link>
            <Link href="/signup">
              <Button variant="outline" size="lg">
                회원가입
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
          왜 모두의 쇼핑몰인가요?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <div className="text-4xl mb-4">🚚</div>
            <h3 className="text-xl font-semibold mb-2">빠른 배송</h3>
            <p className="text-gray-600">
              주문 후 2-3일 내 배송되는 초고속 배송 시스템
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <div className="text-4xl mb-4">💰</div>
            <h3 className="text-xl font-semibold mb-2">합리적인 가격</h3>
            <p className="text-gray-600">
              중간 유통 과정을 줄여 최저가로 제공
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <div className="text-4xl mb-4">✨</div>
            <h3 className="text-xl font-semibold mb-2">프리미엄 품질</h3>
            <p className="text-gray-600">
              엄격한 품질 관리를 통한 최상의 상품만 제공
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-blue-600 text-white py-16 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">
            지금 바로 시작하세요!
          </h2>
          <p className="text-xl mb-8">
            회원가입하고 특별한 할인 혜택을 받아보세요
          </p>
          <Link href="/signup">
            <Button variant="secondary" size="lg">
              무료로 가입하기
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
