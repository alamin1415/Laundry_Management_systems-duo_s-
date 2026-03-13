import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-white text-green-600 py-6 text-center shadow-inner">
      <p className="font-semibold">
        © {new Date().getFullYear()} Laundry Services. All rights reserved.
      </p>
      <p className="mt-2">
        Follow us on{' '}
        <a
          href="https://www.facebook.com/profile.php?id=61577162186980"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-green-800 underline transition-colors"
        >
          Facebook
        </a>{' '}
        |{' '}
        <Link
          href="/notfound"
          className="hover:text-green-800 underline transition-colors"
        >
          Instagram
        </Link>{' '}
        |{' '}
        <a
          href="/notfound"
          className="hover:text-green-800 underline transition-colors"
        >
          Twitter
        </a>
      </p>
    </footer>
  );
}
