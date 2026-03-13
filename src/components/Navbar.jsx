import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="w-full bg-blue-600 p-4 flex justify-between items-center">

      <h1 className="text-white text-2xl font-bold">
        Simple Nav
      </h1>

      <div className="flex gap-6">

        <Link
          className="text-white hover:text-gray-200"
          to="/"
        >
          Home
        </Link>

        <Link
          className="text-white hover:text-gray-200"
          to="/products"
        >
          Products
        </Link>

        <Link
          className="text-white hover:text-gray-200"
          to="/checkout"
        >
          Checkout
        </Link>

      </div>

    </nav>
  );
}