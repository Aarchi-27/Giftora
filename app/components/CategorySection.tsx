import Image from "next/image";

const categories = [
  {
    title: "Keychains",
    image: "/images/alphabet keychain.jpg",
  },
  {
    title: "Rose Preservation",
    image: "/images/rose preservation resin frame (5 inch).jpg",
  },
  {
    title: "Frames",
    image: "/images/5 inch resin art mini frame.jpg",
  },
  {
    title: "Coasters",
    image: "/images/flower coaster.jpg",
  },
  {
    title: "Resin Trays",
    image: "/images/resin tray.jpg",
  },
  {
    title: "Wall Clocks",
    image: "/images/green marine resin art wall clock.jpg",
  },
  {
    title: "Car Hanging",
    image: "/images/car hanging.jpg",
  },
  {
    title: "Necklace",
    image: "/images/resin necklace.jpg",
  },
  {
    title: "Photo Keychain",
    image: "/images/photo customisation square keychain.jpg",
  },
  {
    title: "Wall Mirror",
    image: "/images/resingeode wall mirror.jpg",
  },
  {
    title: "Ocean Art",
    image: "/images/ocean theme resin art.jpg",
  },
  {
    title: "Puja Thali",
    image: "/images/puja thali.jpg",
  },
];

export default function CategorySection() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-14">
          <h2 className="text-5xl font-bold text-gray-900">
            Shop By Category
          </h2>

          <p className="text-gray-600 mt-4 text-lg">
            Handmade Resin Gifts Crafted With Love
          </p>
        </div>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {categories.map((item) => (
            <div
              key={item.title}
              className="group rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 bg-white cursor-pointer hover:-translate-y-2"
            >
              <div className="relative h-72">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover group-hover:scale-110 transition duration-500"
                />
              </div>

              <div className="p-5 text-center">
                <h3 className="text-xl font-semibold">
                  {item.title}
                </h3>

                <button className="mt-4 w-full bg-pink-600 text-white py-3 rounded-full hover:bg-pink-700">
                  Explore →
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}