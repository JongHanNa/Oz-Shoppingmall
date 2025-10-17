import SignupForm from '@/components/forms/SignupForm';

export default function SignupPage() {
  return (
    <div className="min-h-[calc(100vh-200px)] flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">회원가입</h1>
          <p className="mt-2 text-sm text-gray-600">
            모두의 쇼핑몰에서 특별한 쇼핑을 시작하세요!
          </p>
        </div>
        <SignupForm />
      </div>
    </div>
  );
}
