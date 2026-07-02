import { notFound } from "next/navigation";
import Image from "next/image";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { products } from "../../data/products";

type Props = {
  params: Promise<{
    id: string;
  }>;
};

export default async function ProductPage({ params }: Props) {
  const { id } = await params;

  const product = products.find((p) => p.id === Number(id));

  if (!product) {
    notFound();
  }

  return (
    <>
      <Navbar />

      <section className="bg-pink-50 py-20 min-h-screen">
        <div className="max-w-6xl mx-auto px-6">

          <div className="grid md:grid-cols-2 gap-12 items-center">

            <div className="relative h-[500px] rounded-3xl overflow-hidden shadow-xl bg-white">

              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-cover"
              />

            </div>

            <div>

              <span className="inline-block bg-pink-100 text-pink-600 px-4 py-2 rounded-full">
                {product.category}
              </span>

              <h1 className="text-5xl font-bold mt-6">
                {product.name}
              </h1>

              <p className="text-yellow-500 text-xl mt-4">
                ⭐ {product.rating} / 5
              </p>

              <p className="text-4xl font-bold text-pink-600 mt-6">
                ₹{product.price}
              </p>

              <p className="text-gray-600 leading-8 mt-8">
                Handmade resin artwork crafted with premium quality materials.
                Perfect for gifting, home décor and preserving memories forever.
              </p>

              <button className="mt-10 bg-pink-600 text-white px-8 py-4 rounded-full hover:bg-pink-700 transition">
                Add to Cart
              </button>

            </div>

          </div>

        </div>
      </section>

      <Footer />
    </>
  );
}