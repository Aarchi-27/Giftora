import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-pink-700 via-pink-600 to-rose-600 text-white mt-20">

      <div className="max-w-7xl mx-auto px-6 py-16">

        <div className="grid md:grid-cols-4 gap-10">

          {/* Brand */}

          <div>

            <h2 className="text-4xl font-bold">
              Giftora
            </h2>

            <p className="mt-4 text-pink-100 leading-7">
              Handmade resin gifts crafted with love. Every creation
              preserves your beautiful memories forever.
            </p>

          </div>

          {/* Quick Links */}

          <div>

            <h3 className="text-2xl font-semibold mb-5">
              Quick Links
            </h3>

            <ul className="space-y-3">

              <li><Link href="/" className="hover:text-pink-200 transition">Home</Link></li>

              <li><Link href="#" className="hover:text-pink-200 transition">Shop</Link></li>

              <li><Link href="#" className="hover:text-pink-200 transition">Categories</Link></li>

              <li><Link href="#" className="hover:text-pink-200 transition">Contact</Link></li>

            </ul>

          </div>

          {/* Categories */}

          <div>

            <h3 className="text-2xl font-semibold mb-5">
              Categories
            </h3>

            <ul className="space-y-3">

              <li>Keychains</li>

              <li>Frames</li>

              <li>Coasters</li>

              <li>Wall Clocks</li>

              <li>Resin Trays</li>

            </ul>

          </div>

          {/* Contact */}

          <div>

            <h3 className="text-2xl font-semibold mb-5">
              Contact
            </h3>

            <div className="space-y-4">

              <p>📍 Ahmedabad, Gujarat</p>

              <p>📧 hello@giftora.com</p>

              <p>📱 +91 7990392626</p>

              <a
                href="https://instagram.com/ha__creations_"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-2 bg-white text-pink-600 px-5 py-2 rounded-full font-semibold hover:bg-pink-100 transition"
              >
                Follow Instagram
              </a>

            </div>

          </div>

        </div>

      </div>

      <div className="border-t border-pink-400">

        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row justify-between items-center">

          <p className="text-pink-100">
            © 2026 Giftora. All Rights Reserved.
          </p>

          <p className="text-pink-100 mt-3 md:mt-0">
            Crafted with ❤️ by Archi
          </p>

        </div>

      </div>

    </footer>
  );
}