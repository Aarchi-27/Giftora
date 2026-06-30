export default function Navbar() {
  return (
    <nav className="flex items-center justify-between px-10 py-5 bg-white shadow">
      <h1 className="text-3xl font-bold text-pink-600">
        Giftora
      </h1>

      <div className="flex gap-8 text-gray-700 font-medium">
        <a href="#">Home</a>
        <a href="#">Shop</a>
        <a href="#">Categories</a>
        <a href="#">About</a>
        <a href="#">Contact</a>
      </div>

      <button className="bg-pink-600 text-white px-5 py-2 rounded-full hover:bg-pink-700">
        Login
      </button>
    </nav>
  );
}