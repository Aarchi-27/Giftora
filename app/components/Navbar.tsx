import { Search, Heart, ShoppingCart, User } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between px-8 py-4 bg-white shadow-md sticky top-0 z-50">
      {/* Logo */}
      <h1 className="text-3xl font-bold text-pink-600">
        Giftora
      </h1>

      {/* Menu */}
      <div className="hidden md:flex gap-8 font-medium text-gray-700">
        <a href="#" className="hover:text-pink-600">Home</a>
        <a href="#" className="hover:text-pink-600">Shop</a>
        <a href="#" className="hover:text-pink-600">Categories</a>
        <a href="#" className="hover:text-pink-600">Custom Gifts</a>
        <a href="#" className="hover:text-pink-600">Contact</a>
      </div>

      {/* Right Side */}
      <div className="flex items-center gap-5">
        <Search className="cursor-pointer hover:text-pink-600" />
        <Heart className="cursor-pointer hover:text-pink-600" />
        <ShoppingCart className="cursor-pointer hover:text-pink-600" />
        <User className="cursor-pointer hover:text-pink-600" />
      </div>
    </nav>
  );
}