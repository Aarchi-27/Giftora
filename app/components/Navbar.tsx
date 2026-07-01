import Link from "next/link";
import { Search, Heart, ShoppingCart, User } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between px-8 py-4 bg-white shadow-md sticky top-0 z-50">

      {/* Logo */}
      <Link
        href="/"
        className="text-3xl font-bold text-pink-600"
      >
        Giftora
      </Link>

      {/* Menu */}
      <div className="hidden md:flex gap-8 font-medium text-gray-700">

        <Link href="/" className="hover:text-pink-600 transition">
          Home
        </Link>

        <Link href="/shop" className="hover:text-pink-600 transition">
          Shop
        </Link>

        <Link href="/" className="hover:text-pink-600 transition">
          Categories
        </Link>

        <Link href="/customize" className="hover:text-pink-600 transition">
          Custom Gifts
        </Link>

        <Link href="/contact" className="hover:text-pink-600 transition">
          Contact
        </Link>

      </div>

      {/* Right Side */}
      <div className="flex items-center gap-5">

        <Search className="cursor-pointer hover:text-pink-600 transition" />

        <Link href="/wishlist">
          <Heart className="cursor-pointer hover:text-pink-600 transition" />
        </Link>

        <Link href="/cart">
          <ShoppingCart className="cursor-pointer hover:text-pink-600 transition" />
        </Link>

        <User className="cursor-pointer hover:text-pink-600 transition" />

      </div>

    </nav>
  );
}