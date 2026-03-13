import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 px-4">
      {/* 404 code */}
      <h1 className="text-9xl font-extrabold text-blue-600 mb-6 animate-pulse">
        404
      </h1>

      {/* Message */}
      <p className="text-2xl md:text-3xl font-semibold text-gray-800 mb-2 text-center">
        Oops! Page Not Found
      </p>

      <p className="text-gray-600 mb-6 text-center">
        The page you are looking for does not exist.
      </p>

      {/* Home button */}
      <Link
        href="/"
        className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 transition-colors"
      >
        Go Back Home
      </Link>
    </div>
  );
}
