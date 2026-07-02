"use client";

import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ProductCard from "../components/ProductCard";
import { products } from "../data/products";

const categories = [
  "All",
  "Keychains",
  "Frames",
  "Coasters",
  "Tray",
  "Mirror",
  "Jewellery",
  "Wall Clock",
  "Wall Art",
];

export default function ShopPage() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProducts = products.filter((product) => {
    const text = search.toLowerCase();

    const matchesSearch =
      product.name.toLowerCase().includes(text) ||
      product.category.toLowerCase().includes(text);

    const matchesCategory =
      selectedCategory === "All" ||
      product.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <>
      <Navbar />

      <section className="bg-pink-50 py-20 min-h-screen">
        <div className="max-w-7xl mx-auto px-6">

          {/* Heading */}

          <div className="text-center">

            <span className="bg-pink-100 text-pink-600 px-5 py-2 rounded-full font-semibold">
              Shop
            </span>

            <h1 className="text-5xl md:text-6xl font-bold mt-6 text-gray-900">
              Explore Our Collection
            </h1>

            <p className="text-gray-600 mt-5 text-lg">
              Handmade resin gifts crafted with love.
            </p>

          </div>

          {/* Search */}

          <div className="mt-12">

            <input
              type="text"
              placeholder="Search by name or category..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full p-4 rounded-2xl border border-pink-200 bg-white focus:outline-none focus:ring-2 focus:ring-pink-500"
            />

          </div>

          {/* Categories */}

          <div className="flex flex-wrap justify-center gap-4 mt-10">

            {categories.map((category) => (

              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-3 rounded-full shadow-md transition-all duration-300 ${
                  selectedCategory === category
                    ? "bg-pink-600 text-white"
                    : "bg-white hover:bg-pink-100"
                }`}
              >
                {category}
              </button>

            ))}

          </div>

          {/* Product Count */}

          <p className="mt-8 text-gray-600 font-medium">
            {filteredProducts.length} Products Found
          </p>

          {/* Products */}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-8">

            {filteredProducts.length > 0 ? (

              filteredProducts.map((product) => (

                <ProductCard
                  key={product.id}
                  product={product}
                />

              ))

            ) : (

              <div className="col-span-full text-center py-20">

                <h2 className="text-3xl font-bold text-gray-700">
                  No Products Found 😢
                </h2>

                <p className="text-gray-500 mt-3">
                  Try another search or choose a different category.
                </p>

              </div>

            )}

          </div>

        </div>
      </section>

      <Footer />
    </>
  );
}