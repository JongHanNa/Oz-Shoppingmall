'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { authApi, User } from '@/lib/api';
import { useAuthStore } from '@/store/authStore';
import { getErrorMessage } from '@/lib/helpers';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';

const MyPageClient: React.FC = () => {
  const router = useRouter();
  const { isAuthenticated, user: authUser, setUser } = useAuthStore();

  const [user, setUserData] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
  });

  const [error, setError] = useState('');

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login');
      return;
    }

    const fetchProfile = async () => {
      try {
        const data = await authApi.getProfile();
        setUserData(data.user);
        setFormData({
          name: data.user.name,
          phone: data.user.phone || '',
          address: data.user.address || '',
        });
      } catch (err) {
        setError(getErrorMessage(err));
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [isAuthenticated, router]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = async () => {
    setSaving(true);
    setError('');

    try {
      const response = await authApi.updateProfile(formData);
      setUserData(response.user);
      setUser(response.user);
      setEditing(false);
      alert('프로필이 업데이트되었습니다!');
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    if (user) {
      setFormData({
        name: user.name,
        phone: user.phone || '',
        address: user.address || '',
      });
    }
    setEditing(false);
    setError('');
  };

  if (!isAuthenticated) {
    return null;
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          <p className="mt-4 text-gray-600">프로필을 불러오는 중...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">마이페이지</h1>

      <div className="bg-white rounded-lg shadow-md p-6">
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        <div className="space-y-4">
          {/* Email (read-only) */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              이메일
            </label>
            <div className="px-3 py-2 border border-gray-300 rounded-lg bg-gray-50">
              {user?.email}
            </div>
          </div>

          {/* Name */}
          {editing ? (
            <Input
              label="이름"
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              fullWidth
            />
          ) : (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                이름
              </label>
              <div className="px-3 py-2 border border-gray-300 rounded-lg">
                {user?.name}
              </div>
            </div>
          )}

          {/* Phone */}
          {editing ? (
            <Input
              label="전화번호"
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              fullWidth
              placeholder="010-1234-5678"
            />
          ) : (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                전화번호
              </label>
              <div className="px-3 py-2 border border-gray-300 rounded-lg">
                {user?.phone || '등록된 전화번호가 없습니다'}
              </div>
            </div>
          )}

          {/* Address */}
          {editing ? (
            <Input
              label="주소"
              type="text"
              name="address"
              value={formData.address}
              onChange={handleChange}
              fullWidth
              placeholder="배송 받으실 주소를 입력해주세요"
            />
          ) : (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                주소
              </label>
              <div className="px-3 py-2 border border-gray-300 rounded-lg">
                {user?.address || '등록된 주소가 없습니다'}
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-2 pt-4">
            {editing ? (
              <>
                <Button onClick={handleSave} loading={saving} fullWidth>
                  저장
                </Button>
                <Button
                  variant="outline"
                  onClick={handleCancel}
                  disabled={saving}
                  fullWidth
                >
                  취소
                </Button>
              </>
            ) : (
              <Button onClick={() => setEditing(true)} fullWidth>
                프로필 수정
              </Button>
            )}
          </div>
        </div>

        {/* Account Info */}
        <div className="mt-6 pt-6 border-t">
          <p className="text-sm text-gray-600">
            가입일: {user?.created_at ? new Date(user.created_at).toLocaleDateString('ko-KR') : '-'}
          </p>
        </div>
      </div>
    </div>
  );
};

export default MyPageClient;
