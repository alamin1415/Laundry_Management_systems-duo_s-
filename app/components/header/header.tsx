'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useContext, useState } from 'react';
import { UserContext } from '../../context/UserContext';
import HeaderNotifications from '../../orders/HeaderNotifications';
import { HiMenu, HiX } from 'react-icons/hi';

export default function Header() {
  const { user, setUser } = useContext(UserContext);
  const [showDropdown, setShowDropdown] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const router = useRouter();

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    router.push('/login');
  };

  return (
    <header className="bg-white text-green-600 px-6 py-4 flex justify-between items-center fixed top-0 left-0 w-full z-50 shadow-md">
      {/* Logo / Home */}
      <h1 className="font-extrabold italic text-2xl cursor-pointer tracking-wider uppercase hover:text-green-800 transition-colors">
        <Link href="/">Laundry Service</Link>
      </h1>

      {/* Desktop Links */}
      <ul className="hidden md:flex gap-4 items-center">
        <li>
          <Link href="/" className="hover:text-green-800 transition-colors">
            Home
          </Link>
        </li>
        <li>
          <Link
            href="/about"
            className="hover:text-green-800 transition-colors"
          >
            About
          </Link>
        </li>
        <li>
          <Link
            href="/pricing"
            className="hover:text-green-800 transition-colors"
          >
            Pricing
          </Link>
        </li>
        <li>
          <Link
            href="/customer"
            className="hover:text-green-800 transition-colors"
          >
            CUSTOMER-DASHBOARD
          </Link>
        </li>

        {!user ? (
          <>
            <li>
              <Link
                href="/login"
                className="hover:text-green-800 transition-colors"
              >
                Login
              </Link>
            </li>
            <li>
              <Link
                href="/register"
                className="hover:text-green-800 transition-colors"
              >
                Sign Up
              </Link>
            </li>
          </>
        ) : (
          <>
            <li className="relative">
              <HeaderNotifications />
            </li>
            <li className="relative">
              <button
                onClick={() => setShowDropdown(!showDropdown)}
                className="w-10 h-10 rounded-full bg-green-600 text-white font-bold"
              >
                {user.full_name ? user.full_name[0] : 'U'}
              </button>

              {showDropdown && (
                <div className="absolute right-0 mt-2 bg-white text-green-600 rounded shadow-lg p-4 w-52 z-50">
                  <p>
                    <strong>{user.full_name}</strong>
                  </p>
                  <p className="text-sm">📞 {user.phone}</p>

                  <Link
                    href={`/profile/${user.phone}`}
                    className="block mt-3 px-3 py-2 bg-green-600 text-white rounded text-center hover:bg-green-700 transition-colors"
                  >
                    Profile
                  </Link>

                  <button
                    onClick={handleLogout}
                    className="block mt-2 w-full px-3 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition-colors"
                  >
                    Logout
                  </button>
                </div>
              )}
            </li>
          </>
        )}
      </ul>

      {/* Mobile Menu Button */}
      <div className="md:hidden flex items-center">
        <button
          onClick={() => setMobileMenu(!mobileMenu)}
          className="text-green-600 text-2xl"
        >
          {mobileMenu ? <HiX /> : <HiMenu />}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenu && (
        <div className="absolute top-full left-0 w-full bg-white shadow-md flex flex-col items-center md:hidden z-40 py-4">
          <Link
            href="/"
            className="py-2 text-green-600 hover:text-green-800 transition-colors w-full text-center"
          >
            Home
          </Link>
          <Link
            href="/about"
            className="py-2 text-green-600 hover:text-green-800 transition-colors w-full text-center"
          >
            About
          </Link>
          <Link
            href="/pricing"
            className="py-2 text-green-600 hover:text-green-800 transition-colors w-full text-center"
          >
            Pricing
          </Link>
          <Link
            href="/customer"
            className="py-2 text-green-600 hover:text-green-800 transition-colors w-full text-center"
          >
            CUSTOMER-DASHBOARD
          </Link>

          {!user ? (
            <>
              <Link
                href="/login"
                className="py-2 text-green-600 hover:text-green-800 transition-colors w-full text-center"
              >
                Login
              </Link>
              <Link
                href="/register"
                className="py-2 text-green-600 hover:text-green-800 transition-colors w-full text-center"
              >
                Sign Up
              </Link>
            </>
          ) : (
            <>
              <Link
                href={`/profile/${user.phone}`}
                className="py-2 text-green-600 hover:text-green-800 transition-colors w-full text-center"
              >
                Profile
              </Link>
              <button
                onClick={handleLogout}
                className="py-2 w-full bg-red-600 text-white rounded hover:bg-red-700 transition-colors"
              >
                Logout
              </button>
            </>
          )}
        </div>
      )}
    </header>
  );
}
