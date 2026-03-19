
import Link from 'next/link';
import Image from 'next/image';

export default function Navbar() {
  return (
    <nav className="border-b border-gray-200 py-4 bg-white sticky top-0 z-50">
      <div className="container mx-auto px-4 flex items-center justify-between">
        <Link href="/" className="relative h-12 w-48">
          <Image
            src="/logo.jpg"
            alt="Insperfume"
            fill
            className="object-contain object-left"
            priority
          />
        </Link>
        <div className="flex items-center space-x-4">
          <input 
            type="search" 
            placeholder="Search..." 
            className="border rounded-full px-4 py-2 text-sm w-48 focus:outline-none focus:ring-2 focus:ring-black"
          />
          <button className="text-sm font-medium hover:underline">Sign In</button>
        </div>
      </div>
    </nav>
  );
}
