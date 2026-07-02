"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Heart, ShoppingCart, Star } from "lucide-react";
import { useCart } from "../context/CartContext";

type Product = {
  id: number;
  name: string;
  image: string;
  price: number;
  category: string;
  rating: number;
  bestseller: boolean;
};

export default function ProductCard({
  product,
}: {
  product: Product;
}) {
  const [liked, setLiked] = useState(false);
  const { addToCart } = useCart();

  return (
    <Link href={`/product/${product.id}`}>
      <div className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 cursor-pointer">

        <div className="relative h-72 overflow-hidden">

          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover hover:scale-110 transition duration-500"
          />

          {product.bestseller && (
            <span className="absolute top-4 left-4 bg-pink-600 text-white px-3 py-1 rounded-full text-xs">
              Bestseller
            </span>
          )}

          <button
            onClick={(e) => {
              e.preventDefault();
              setLiked(!liked);
            }}
            className="absolute top-4 right-4 bg-white p-2 rounded-full shadow hover:scale-110 transition"
          >
            <Heart
              size={20}
              className={
                liked
                  ? "fill-pink-600 text-pink-600"
                  : "text-gray-500"
              }
            />
          </button>

        </div>

        <div className="p-6">

          <p className="text-sm text-pink-600">
            {product.category}
          </p>

          <h3 className="font-bold text-xl mt-2 text-gray-900">
            {product.name}
          </h3>

          <div className="flex items-center gap-2 mt-3">

            <Star
              size={18}
              className="fill-yellow-400 text-yellow-400"
            />

            <span>{product.rating}</span>

          </div>

          <div className="mt-4">

            <span className="text-2xl font-bold text-pink-600">
              ₹{product.price}
            </span>

          </div>

          <button
            onClick={(e) => {
              e.preventDefault();
              addToCart(product);
            }}
            className="w-full mt-6 bg-pink-600 text-white py-3 rounded-full hover:bg-pink-700 transition flex justify-center items-center gap-2"
          >
            <ShoppingCart size={18} />
            Add to Cart
          </button>

        </div>

      </div>
    </Link>
  );
}