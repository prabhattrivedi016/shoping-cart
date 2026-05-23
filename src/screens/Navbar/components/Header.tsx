import { ShoppingCart, Trash2, X } from "lucide-react";
import { useContext, useState } from "react";
import { Link, NavLink } from "react-router-dom";

import { CartContext } from "../../../context/cartContext";

const Header = () => {
  const cart = useContext(CartContext);

  const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    <>
      <header className="bg-white shadow-md border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-2 py-4 flex items-center justify-between">
          {/* Logo */}

          <Link
            to="/"
            className="text-2xl font-bold bg-linear-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent"
          >
            ShopCart
          </Link>

          {/* Navigation Links */}

          <nav className="flex items-center gap-8">
            <NavLink
              to="/"
              className={({ isActive }) =>
                `font-medium transition-all duration-300 hover:text-blue-600 ${
                  isActive ? "text-blue-600" : "text-gray-700"
                }`
              }
            >
              Home
            </NavLink>

            <NavLink
              to="/products"
              className={({ isActive }) =>
                `font-medium transition-all duration-300 hover:text-blue-600 ${
                  isActive ? "text-blue-600" : "text-gray-700"
                }`
              }
            >
              Products
            </NavLink>
          </nav>

          {/* Cart Icon */}

          <button
            onClick={() => setIsCartOpen(true)}
            className="relative p-2 rounded-full hover:bg-gray-100 transition-all duration-300"
          >
            <ShoppingCart size={26} className="text-gray-700" />

            {/* Cart Count */}

            <span className="absolute -top-1 -right-3 bg-red-500 text-white text-xs min-w-6 h-6 px-1 rounded-full flex items-center justify-center font-semibold">
              {cart?.cartItems?.length}
            </span>
          </button>
        </div>
      </header>

      {isCartOpen && (
        <div className="fixed inset-0 z-100">
          {/* Overlay */}

          <div
            className="absolute inset-0 bg-black/40"
            onClick={() => setIsCartOpen(false)}
          />

          {/* Drawer */}

          <div className="absolute right-0 top-0 h-full w-full sm:w-120 bg-white shadow-2xl flex flex-col">
            {/* Header */}

            <div className="flex items-center justify-between border-b border-gray-200 p-2">
              <h2 className="text-2xl font-bold text-gray-900">
                Shopping Cart
              </h2>

              <button
                onClick={() => setIsCartOpen(false)}
                className="p-2 rounded-full hover:bg-gray-100 transition-all duration-300"
              >
                <X size={24} />
              </button>
            </div>

            {/* Cart Items */}

            <div className="flex-1 overflow-y-auto p-2 space-y-2">
              {cart?.cartItems?.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center">
                  <ShoppingCart size={60} className="text-gray-300" />

                  <h2 className="text-xl font-semibold text-gray-600 mt-4">
                    Your cart is empty
                  </h2>

                  <p className="text-gray-400 mt-2">
                    Add products to your cart.
                  </p>
                </div>
              ) : (
                cart?.cartItems?.map((item) => (
                  <div
                    key={item.id}
                    className="flex gap-4 border border-gray-200 rounded-2xl p-4"
                  >
                    {/* Image */}

                    <img
                      src={item.images?.[0]}
                      alt={item.title}
                      className="w-24 h-24 object-cover rounded-xl"
                    />

                    {/* Content */}

                    <div className="flex-1">
                      <h3 className="font-bold text-gray-900 line-clamp-1">
                        {item.title}
                      </h3>

                      <p className="text-sm text-gray-500 mt-1">
                        Qty: {item.quantity}
                      </p>

                      <p className="text-lg font-bold text-emerald-600 mt-2">
                        ${item.price * item.quantity}
                      </p>
                    </div>

                    {/* Remove */}

                    <button
                      onClick={() => cart?.removeFromCart(item.id)}
                      className="h-fit p-2 rounded-lg hover:bg-red-100 text-red-500 transition-all duration-300"
                    >
                      <Trash2 size={20} />
                    </button>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}

            {cart?.cartItems?.length !== 0 && (
              <div className="border-t border-gray-200 p-2 space-y-2">
                {/* Total */}

                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-bold text-gray-900">Total</h2>

                  <h2 className="text-2xl font-bold text-emerald-600">
                    ${cart?.totalPrice}
                  </h2>
                </div>

                {/* Buttons */}

                <button className="w-full bg-linear-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white py-2 rounded-2xl font-semibold shadow-lg hover:scale-[1.01] active:scale-95 transition-all duration-300">
                  Proceed To Checkout
                </button>

                <button
                  onClick={() => cart?.clearCart()}
                  className="w-full border border-red-300 text-red-500 hover:bg-red-50 py-2  rounded-2xl font-semibold transition-all duration-300"
                >
                  Clear Cart
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default Header;
