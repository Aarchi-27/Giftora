import { Star } from "lucide-react";

const reviews = [
  {
    name: "Priya Shah",
    city: "Ahmedabad",
    review: "Absolutely loved my resin frame! Premium quality and beautiful finishing.",
  },
  {
    name: "Riya Patel",
    city: "Surat",
    review: "Amazing craftsmanship. The customized keychain was exactly what I wanted.",
  },
  {
    name: "Neha Mehta",
    city: "Vadodara",
    review: "Beautiful handmade gifts and excellent customer service.",
  },
];

export default function Reviews() {
  return (
    <section className="py-20 bg-pink-50">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-5xl font-bold text-center mb-12">
          What Our Customers Say
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((review) => (
            <div
              key={review.name}
              className="bg-white rounded-3xl p-8 shadow-lg"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={18}
                    className="fill-yellow-400 text-yellow-400"
                  />
                ))}
              </div>

              <p className="text-gray-600 italic">
                "{review.review}"
              </p>

              <div className="mt-6">
                <h4 className="font-bold">{review.name}</h4>
                <p className="text-sm text-gray-500">
                  {review.city}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}