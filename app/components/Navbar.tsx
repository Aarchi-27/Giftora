"use client";
import Link from "next/link";
import { Search, Heart, ShoppingCart, User } from "lucide-react";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { cart } = useCart();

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

        <Link href="/" className="hover:text-pink-600">
          Home
        </Link>

        <Link href="/shop" className="hover:text-pink-600">
          Shop
        </Link>

      </div>

      {/* Right Side */}
      <div className="flex items-center gap-5">

        <Search className="cursor-pointer hover:text-pink-600" />

        <Heart className="cursor-pointer hover:text-pink-600" />

        <Link href="/cart" className="relative">

          <ShoppingCart className="cursor-pointer hover:text-pink-600" />

          {cart.length > 0 && (
            <span className="absolute -top-2 -right-2 bg-pink-600 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
              {cart.length}
            </span>
          )}

        </Link>

        <User className="cursor-pointer hover:text-pink-600" />

      </div>

    </nav>
  );
}