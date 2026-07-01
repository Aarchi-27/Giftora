import Image from "next/image";

const galleryImages = [
  "/images/alphabet keychain.jpg",
  "/images/flower coaster.jpg",
  "/images/resin tray.jpg",
  "/images/resingeode wall mirror.jpg",
  "/images/green marine resin art wall clock.jpg",
  "/images/photo customisation square keychain.jpg",
  "/images/resin necklace.jpg",
  "/images/ocean theme resin art.jpg",
];

export default function Gallery() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-16">

          <span className="inline-block bg-pink-100 text-pink-600 px-6 py-2 rounded-full font-semibold uppercase tracking-widest">
            Instagram Gallery
          </span>

          <h2 className="text-5xl font-bold mt-6 text-gray-900">
            Follow Our Journey
          </h2>

          <p className="text-gray-600 mt-4 text-lg">
            Handmade resin creations crafted with love 💖
          </p>

        </div>

        {/* Gallery */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

          {galleryImages.map((image, index) => (

            <div
              key={index}
              className="relative aspect-square rounded-3xl overflow-hidden group cursor-pointer shadow-lg hover:shadow-2xl transition-all duration-500"
            >

              <Image
                src={image}
                alt={`Gallery ${index + 1}`}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-700"
              />

              <div className="absolute inset-0 bg-pink-600/0 group-hover:bg-pink-600/50 transition-all duration-500 flex items-center justify-center">

                {/* Instagram SVG */}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="white"
                  className="w-12 h-12 opacity-0 group-hover:opacity-100 transition duration-500"
                >
                  <path d="M7.75 2A5.75 5.75 0 0 0 2 7.75v8.5A5.75 5.75 0 0 0 7.75 22h8.5A5.75 5.75 0 0 0 22 16.25v-8.5A5.75 5.75 0 0 0 16.25 2h-8.5ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm6-1.25a1.25 1.25 0 1 0 0 2.5 1.25 1.25 0 0 0 0-2.5ZM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z"/>
                </svg>

              </div>

            </div>

          ))}

        </div>

        {/* Button */}

        <div className="text-center mt-14">

          <a
            href="https://instagram.com/ha__creations_"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-pink-600 text-white px-8 py-4 rounded-full hover:bg-pink-700 transition duration-300 shadow-lg"
          >
            Follow @ha__creations_
          </a>

        </div>

      </div>
    </section>
  );
}