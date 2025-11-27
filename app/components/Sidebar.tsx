'use client';

import {
  Squares2X2Icon,
  TagIcon,
  CubeIcon,
  ShoppingBagIcon,
} from '@heroicons/react/24/solid';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export function Sidebar() {
  const pathname = usePathname();

  return (
    <div className="h-vh p-5 bg-white border border-gray-100 w-64 transition-all duration-300">
      <div className="my-4 mb-4 mt-5">
        <h1 className=" text-2xl text-center font-bold mb-6 text-blue-600">
          <Link href="/pages/dashboard">AVM Trading</Link>
        </h1>
      </div>

      <div className="mt-3 text-gray-500 flex flex-col space-y-2">
        <Link
          href="/pages/dashboard"
          className={`rounded-md py-3 px-3 flex items-center transition-colors duration-200 ${
            pathname === 'pages/dashboard'
              ? 'bg-violet-700 text-white font-semibold'
              : 'hover:bg-gray-50 hover:text-gray-700 hover:font-semibold'
          }`}
        >
          {/* <Squares2X2Icon className="w-5 h-5 mr-2" /> */}
          Dashboard
        </Link>

        <Link
          href=""
          className={`rounded-md py-3 px-3 flex items-center transition-colors duration-200 ${
            pathname === '/123'
              ? 'bg-violet-700 text-white font-semibold'
              : 'hover:bg-gray-50 hover:text-gray-700 hover:font-semibold'
          }`}
        >
          {/* <TagIcon className="w-5 h-5 mr-2" /> */}
          Trading
        </Link>

        <Link
          href="/"
          className={`rounded-md py-3 px-3 flex items-center transition-colors duration-200 ${
            pathname === '/456'
              ? 'bg-violet-700 text-white font-semibold'
              : 'hover:bg-gray-50 hover:text-gray-700 hover:font-semibold'
          }`}
        >
          {/* <CubeIcon className="w-5 h-5 mr-2" /> */}
          Users
        </Link>

        <Link
          href="/"
          className={`rounded-md py-3 px-3 flex items-center transition-colors duration-200 ${
            pathname === '/789'
              ? 'bg-violet-700 text-white font-semibold'
              : 'hover:bg-gray-50 hover:text-gray-700 hover:font-semibold'
          }`}
        >
          {/* <ShoppingBagIcon className="w-5 h-5 mr-2" /> */}
          Customers
        </Link>

        <Link
          href="/"
          className={`rounded-md py-3 px-3 flex items-center transition-colors duration-200 ${
            pathname === '/789'
              ? 'bg-violet-700 text-white font-semibold'
              : 'hover:bg-gray-50 hover:text-gray-700 hover:font-semibold'
          }`}
        >
          {/* <ShoppingBagIcon className="w-5 h-5 mr-2" /> */}
          Settings
        </Link>
      </div>
    </div>
  );
}
