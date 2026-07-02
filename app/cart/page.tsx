"use client";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useCart } from "../context/CartContext";
import Image from "next/image";

export default function CartPage() {
  const { cart, removeFromCart } = useCart();

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <>
      <Navbar />

      <section className="min-h-screen bg-pink-50 py-20">
        <div className="max-w-7xl mx-auto px-6">

          <h1 className="text-5xl font-bold text-center text-gray-900">
            Shopping Cart
          </h1>

          {cart.length === 0 ? (
            <div className="text-center mt-20">

              <h2 className="text-3xl font-bold">
                Your Cart is Empty 🛒
              </h2>

              <p className="text-gray-600 mt-4">
                Add some beautiful handmade gifts.
              </p>

            </div>
          ) : (
            <>
              <div className="space-y-6 mt-12">

                {cart.map((item) => (

                  <div
                    key={item.id}
                    className="bg-white rounded-3xl shadow-lg p-6 flex items-center justify-between gap-6"
                  >

                    <div className="flex items-center gap-6">

                      <div className="relative w-28 h-28">

                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          className="object-cover rounded-2xl"
                        />

                      </div>

                      <div>

                        <h2 className="text-2xl font-bold">
                          {item.name}
                        </h2>

                        <p className="text-pink-600">
                          {item.category}
                        </p>

                        <p className="text-xl font-semibold mt-2">
                          ₹{item.price}
                        </p>

                      </div>

                    </div>

                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="bg-red-500 text-white px-5 py-3 rounded-full hover:bg-red-600 transition"
                    >
                      Remove
                    </button>

                  </div>

                ))}

              </div>

              <div className="mt-12 bg-white rounded-3xl shadow-lg p-8">

                <h2 className="text-3xl font-bold">
                  Order Summary
                </h2>

                <div className="flex justify-between mt-6 text-xl">

                  <span>Total</span>

                  <span className="font-bold text-pink-600">
                    ₹{total}
                  </span>

                </div>

                <button className="w-full mt-8 bg-pink-600 text-white py-4 rounded-full hover:bg-pink-700 transition">
                  Proceed to Checkout
                </button>

              </div>
            </>
          )}

        </div>
      </section>

      <Footer />
    </>
  );
}