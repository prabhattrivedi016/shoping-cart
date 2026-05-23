import { Link } from "react-router-dom";

const HomePage = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}

      <section className="max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        {/* Left Content */}

        <div className="space-y-8">
          <div className="space-y-4">
            <span className="bg-blue-100 text-blue-700 px-4 py-1 rounded-full text-sm font-semibold">
              New Collection 2026
            </span>

            <h1 className="text-5xl md:text-6xl font-extrabold leading-tight text-gray-900">
              Discover The Best
              <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                {" "}
                Shopping Experience
              </span>
            </h1>

            <p className="text-lg text-gray-600 leading-8">
              Explore premium quality products with amazing discounts, trending
              collections, and lightning-fast delivery.
            </p>
          </div>

          {/* Buttons */}

          <div className="flex flex-wrap gap-4">
            <Link
              to="/products"
              className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-8 py-4 rounded-2xl font-semibold shadow-lg hover:scale-105 transition-all duration-300"
            >
              Shop Now
            </Link>

            <button className="border-2 border-gray-300 hover:border-black hover:bg-black hover:text-white px-8 py-4 rounded-2xl font-semibold transition-all duration-300">
              Explore Deals
            </button>
          </div>

          {/* Stats */}

          <div className="flex gap-10 pt-6">
            <div>
              <h2 className="text-3xl font-bold text-gray-900">10K+</h2>

              <p className="text-gray-500">Happy Customers</p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-gray-900">500+</h2>

              <p className="text-gray-500">Premium Products</p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-gray-900">24/7</h2>

              <p className="text-gray-500">Customer Support</p>
            </div>
          </div>
        </div>

        {/* Right Image */}

        <div className="relative">
          <img
            src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1200&auto=format&fit=crop"
            alt="Shopping"
            className="rounded-3xl shadow-2xl w-full h-[600px] object-cover"
          />

          {/* Floating Card */}

          <div className="absolute bottom-6 left-6 bg-white shadow-xl rounded-2xl p-5 w-64">
            <p className="text-gray-500 text-sm">Special Offer</p>

            <h2 className="text-xl font-bold text-gray-900 mt-1">
              Up To 50% OFF
            </h2>

            <p className="text-gray-600 text-sm mt-2">
              On selected premium products.
            </p>
          </div>
        </div>
      </section>

      {/* Features Section */}

      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Feature 1 */}

          <div className="bg-gray-50 rounded-3xl p-8 shadow-sm hover:shadow-lg transition-all duration-300">
            <div className="text-5xl mb-5">🚚</div>

            <h2 className="text-2xl font-bold text-gray-900 mb-3">
              Fast Delivery
            </h2>

            <p className="text-gray-600 leading-7">
              Get your products delivered safely and quickly to your doorstep.
            </p>
          </div>

          {/* Feature 2 */}

          <div className="bg-gray-50 rounded-3xl p-8 shadow-sm hover:shadow-lg transition-all duration-300">
            <div className="text-5xl mb-5">💳</div>

            <h2 className="text-2xl font-bold text-gray-900 mb-3">
              Secure Payment
            </h2>

            <p className="text-gray-600 leading-7">
              Multiple secure payment options for smooth shopping.
            </p>
          </div>

          {/* Feature 3 */}

          <div className="bg-gray-50 rounded-3xl p-8 shadow-sm hover:shadow-lg transition-all duration-300">
            <div className="text-5xl mb-5">⭐</div>

            <h2 className="text-2xl font-bold text-gray-900 mb-3">
              Premium Quality
            </h2>

            <p className="text-gray-600 leading-7">
              Carefully selected premium products with top-rated quality.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
