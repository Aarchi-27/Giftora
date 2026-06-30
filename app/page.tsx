import Navbar from "./components/Navbar";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />

      <section className="flex flex-col items-center justify-center h-[80vh] text-center">
        <h2 className="text-6xl font-bold text-gray-900">
          Personalized Gifts
        </h2>

        <p className="mt-5 text-xl text-gray-600">
          Beautiful handmade gifts crafted with love ❤️
        </p>

        <button className="mt-8 bg-pink-600 text-white px-8 py-4 rounded-full text-lg hover:bg-pink-700">
          Shop Now
        </button>
      </section>
    </main>
  );
}