'use client';
import Link from 'next/link';
import { CalendarDaysIcon } from '@heroicons/react/24/solid';
import { Logout } from '../services/authService';
import { loginInfoStore } from '../store/loginUserStore';
import { useRouter } from 'next/navigation';

export function Header() {
  const router = useRouter();
  const clearLoginInfo = loginInfoStore((state) => state.clearLoginInfo);
  const day = new Date();

  const { mutate, isPending } = Logout();

  const handleLogout = () => {
    try {
      mutate(undefined, {
        onSuccess: () => {
          clearLoginInfo();
          loginInfoStore.persist.clearStorage();
          router.push('/pages/sign-in');
        },
        onError: (error) => {
          console.error('Logout failed:', error);
        },
      });
    } catch (err) {
      console.error('Unexpected error:', err);
    }
  };

  return (
    <header className="w-full flex justify-between border border-md border-gray-300 items-center p-4 gap-4 h-16 bg-white">
      <div className="p-2 bg-gray-50 flex items-center gap-2 rounded-md">
        <CalendarDaysIcon className="h-6 w-6 text-gray-500" />
        <label>{day.toDateString()}</label>
      </div>
      <div className="flex gap-4">
        <button
          type="submit"
          className="bg-indigo-600 text-white px-4 py-2 rounded-md cursor-pointer "
          onClick={handleLogout}
        >
          {isPending ? 'Logging out...' : 'Logout'}
        </button>
      </div>
    </header>
  );
}
