import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ProductCard from "../components/ProductCard";
import { products } from "../data/products";

export default function ShopPage() {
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
              placeholder="Search Products..."
              className="w-full p-4 rounded-2xl border border-pink-200 bg-white focus:outline-none focus:ring-2 focus:ring-pink-500"
            />
          </div>

          {/* Categories */}

          <div className="flex flex-wrap justify-center gap-4 mt-10">

            {[
              "All",
              "Keychains",
              "Frames",
              "Coasters",
              "Tray",
              "Mirror",
              "Jewellery",
              "Wall Clock",
            ].map((category) => (
              <button
                key={category}
                className="px-6 py-3 rounded-full bg-white shadow-md hover:bg-pink-600 hover:text-white transition duration-300"
              >
                {category}
              </button>
            ))}

          </div>

          {/* Products */}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">

            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))}

          </div>

        </div>
      </section>

      <Footer />
    </>
  );
}