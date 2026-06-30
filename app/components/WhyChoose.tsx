import {
  HeartHandshake,
  Truck,
  Sparkles,
  ShieldCheck,
} from "lucide-react";

const features = [
  {
    icon: HeartHandshake,
    title: "Handmade With Love",
    description:
      "Every resin creation is handcrafted with care, creativity and attention to every tiny detail.",
  },
  {
    icon: Sparkles,
    title: "Fully Personalized",
    description:
      "Customize your gifts with names, photos, flowers, dates and special memories.",
  },
  {
    icon: Truck,
    title: "Pan India Delivery",
    description:
      "Fast, secure and carefully packed shipping to every corner of India.",
  },
  {
    icon: ShieldCheck,
    title: "Premium Quality",
    description:
      "Made using high-quality resin, pigments and premium finishing for long-lasting beauty.",
  },
];

export default function WhyChoose() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">

          <span className="inline-block bg-pink-100 text-pink-600 px-6 py-2 rounded-full font-semibold uppercase tracking-widest">
            Why Choose Us
          </span>

          <h2 className="text-5xl font-bold text-gray-900 mt-6">
            Why Choose Giftora?
          </h2>

          <p className="text-gray-600 text-lg mt-5 max-w-2xl mx-auto">
            We create meaningful handmade resin gifts that preserve memories
            beautifully and make every occasion unforgettable.
          </p>

        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {features.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={index}
                className="bg-gradient-to-br from-pink-50 to-white rounded-3xl p-8 text-center shadow-md hover:shadow-2xl hover:-translate-y-3 transition-all duration-500 border border-pink-100"
              >
                <div className="w-20 h-20 mx-auto rounded-full bg-pink-600 flex items-center justify-center shadow-lg">

                  <Icon className="text-white" size={36} />

                </div>

                <h3 className="text-2xl font-bold mt-6 text-gray-900">
                  {item.title}
                </h3>

                <p className="text-gray-600 mt-4 leading-7">
                  {item.description}
                </p>
              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
}