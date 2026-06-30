import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">

      {/* Background Image */}
      <Image
        src="/images/hero/hero-banner.jpg"
        alt="Giftora Background"
        fill
        priority
        className="object-cover"
      />

      {/* Dark/Pink Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-pink-50/95 via-white/80 to-transparent"></div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-8">
        <div className="max-w-2xl">

          <span className="inline-block bg-pink-100 text-pink-600 px-5 py-2 rounded-full font-semibold">
            ✨ Handcrafted With Love
          </span>

          <h1 className="mt-6 text-6xl font-extrabold leading-tight text-gray-900">
            Personalized Gifts
            <br />
            That Create
            <br />
            <span className="text-pink-600">Memories</span>
          </h1>

          <p className="mt-6 text-xl text-gray-700">
            Resin Gifts • Flower Preservation • Home Decor • Personalized Keepsakes
          </p>

          <div className="mt-10 flex gap-5">
            <button className="bg-pink-600 text-white px-8 py-4 rounded-full hover:bg-pink-700">
              Shop Now
            </button>

            <button className="border-2 border-pink-600 text-pink-600 px-8 py-4 rounded-full">
              Customize Gift
            </button>
          </div>

        </div>
      </div>

    </section>
  );
}