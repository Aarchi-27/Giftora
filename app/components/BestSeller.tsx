import Image from "next/image";
import { Heart, ShoppingCart, Star } from "lucide-react";

const products = [
  {
    id: 1,
    name: "Rose Preservation Frame",
    image: "/images/rose preservation resin frame (5 inch).jpg",
    price: "₹1,999",
    oldPrice: "₹2,499",
    rating: 4.9,
  },
  {
    id: 2,
    name: "Alphabet Keychain",
    image: "/images/alphabet keychain.jpg",
    price: "₹299",
    oldPrice: "₹399",
    rating: 4.8,
  },
  {
    id: 3,
    name: "Ocean Resin Clock",
    image: "/images/green marine resin art wall clock.jpg",
    price: "₹2,499",
    oldPrice: "₹2,999",
    rating: 5.0,
  },
  {
    id: 4,
    name: "Resin Tray",
    image: "/images/resin tray.jpg",
    price: "₹999",
    oldPrice: "₹1,299",
    rating: 4.9,
  },
];

export default function BestSeller() {
  return (
    <section className="py-24 bg-gradient-to-b from-pink-50 to-white">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}

        <div className="text-center mb-16">

          <span className="inline-block bg-pink-100 text-pink-600 px-6 py-2 rounded-full font-semibold uppercase tracking-widest">
            Our Collection
          </span>

          <h2 className="text-5xl font-bold text-gray-900 mt-6">
            Best Sellers
          </h2>

          <p className="mt-5 text-lg text-gray-600">
            Discover our most loved handcrafted resin creations.
          </p>

        </div>

        {/* Products */}

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">

          {products.map((item) => (

            <div
              key={item.id}
              className="bg-white rounded-3xl shadow-lg overflow-hidden group hover:-translate-y-3 hover:shadow-2xl transition-all duration-500 flex flex-col"
            >

              {/* Image */}

              <div className="relative h-80 overflow-hidden">

                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />

                {/* Bestseller */}

                <span className="absolute top-4 left-4 bg-gradient-to-r from-pink-500 to-rose-500 text-white px-4 py-1 rounded-full text-xs font-semibold shadow-lg">
                  Bestseller
                </span>

                {/* Heart */}

                <button className="absolute top-4 right-4 bg-white/90 backdrop-blur-md p-3 rounded-full shadow-xl hover:bg-pink-600 hover:text-white transition duration-300">

                  <Heart size={20} />

                </button>

              </div>

              {/* Content */}

              <div className="p-6 flex flex-col flex-1">

                <h3 className="text-xl font-bold text-gray-900 min-h-[60px]">
                  {item.name}
                </h3>

                {/* Rating */}

                <div className="flex items-center gap-2 mt-3">

                  <Star
                    size={18}
                    className="fill-yellow-400 text-yellow-400"
                  />

                  <span className="font-semibold">
                    {item.rating}
                  </span>

                </div>

                {/* Price */}

                <div className="flex items-center gap-3 mt-4">

                  <span className="text-2xl font-bold text-pink-600">
                    {item.price}
                  </span>

                  <span className="text-gray-400 line-through">
                    {item.oldPrice}
                  </span>

                </div>

                {/* Button */}

                <button className="w-full mt-6 bg-pink-600 text-white py-3 rounded-full flex items-center justify-center gap-2 hover:bg-pink-700 transition duration-300">

                  <ShoppingCart size={18} />

                  Add to Cart

                </button>

              </div>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}