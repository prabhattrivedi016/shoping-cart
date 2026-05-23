import axios from "axios";
import { useContext, useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

import type { ProductItem } from "../Products/types";
import { CartContext } from "../../context/cartContext";

const ProductDetails = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const cart = useContext(CartContext);

  const [product, setProduct] = useState<ProductItem | null>(null);
  const [loading, setLoading] = useState<boolean>(Boolean(id));
  const [error, setError] = useState<string>("");

  const addToCartHandler = () => {
    if (!product) return;

    cart?.addToCart(product);
  };

  useEffect(() => {
    if (!id) return;

    let isMounted = true;
    const controller = new AbortController();

    axios
      .get<ProductItem>(`https://api.escuelajs.co/api/v1/products/${id}`, {
        signal: controller.signal,
      })
      .then((response) => {
        if (!isMounted) return;
        setError("");
        setProduct(response?.data ?? null);
      })
      .catch((err) => {
        if (axios.isCancel(err)) return;
        console.error("Error while fetching product details", err);
        if (!isMounted) return;
        setError("Unable to fetch product details.");
      })
      .finally(() => {
        if (!isMounted) return;
        setLoading(false);
      });

    return () => {
      isMounted = false;
      controller.abort();
    };
  }, [id]);

  if (!id) {
    return (
      <div className="min-h-screen flex justify-center items-center bg-gray-50">
        <h1 className="text-2xl font-bold text-red-500">
          Product id is missing.
        </h1>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-start pt-10 bg-gray-50">
        <h1 className="text-xl font-bold italic bg-linear-to-r from-blue-500 to-green-500 bg-clip-text text-transparent animate-pulse">
          Loading product details...
        </h1>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex-1 flex-col justify-center items-center gap-5 bg-gray-50 px-4">
        <h1 className="text-2xl font-bold text-red-500 text-center">{error}</h1>

        <button
          onClick={() => navigate(-1)}
          className="bg-black text-white px-6 py-3 rounded-xl hover:opacity-90 transition-all duration-300"
        >
          Go Back
        </button>
      </div>
    );
  }

  if (!product && !loading) {
    return (
      <div className="min-h-screen flex justify-center items-center bg-gray-50">
        <h1 className="text-2xl font-bold text-gray-600">Product not found</h1>
      </div>
    );
  }

  if (!product) return null;

  return (
    <div className="flex-1 bg-gray-100 py-2 px-4">
      <div className="max-w-6xl mx-auto">
        <Link
          to="/products"
          className="inline-flex items-center gap-2 mb-6 text-blue-600 hover:text-blue-700 font-semibold transition-all duration-300"
        >
          {"<-"} Back to Products
        </Link>

        <div className="bg-white rounded-3xl shadow-xl overflow-hidden grid grid-cols-1 md:grid-cols-2">
          <div className="bg-gray-100">
            <img
              src={product.images?.[0] || "https://via.placeholder.com/600x400"}
              alt={product.title}
              className="w-full h-full object-cover md:h-[650px]"
            />
          </div>

          <div className="p-8 flex flex-col justify-between">
            <div className="space-y-6">
              <div>
                <span className="bg-blue-100 text-blue-700 text-sm font-semibold px-4 py-1 rounded-full">
                  {product.category?.name}
                </span>
              </div>

              <h1 className="text-4xl font-bold text-gray-900 leading-tight">
                {product.title}
              </h1>

              <p className="text-gray-600 leading-8 text-lg">
                {product.description}
              </p>

              <div className="flex items-center gap-3">
                <span className="text-gray-500 text-lg font-medium">
                  Price:
                </span>

                <span className="text-4xl font-bold text-emerald-600">
                  ${product.price}
                </span>
              </div>

              <div className="border-t border-gray-200 pt-6 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-gray-500 font-medium">Product ID</span>

                  <span className="font-semibold text-gray-800">
                    #{product.id}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-gray-500 font-medium">Slug</span>

                  <span className="font-semibold text-gray-800 text-right">
                    {product.slug}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 mt-10">
              <button
                className="flex-1 bg-linear-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-8 py-4 rounded-2xl font-semibold shadow-lg hover:scale-[1.02] active:scale-95 transition-all duration-300"
                onClick={addToCartHandler}
              >
                Add To Cart +
              </button>

              <button className="flex-1 border-2 border-gray-300 hover:border-black hover:bg-black hover:text-white text-gray-700 px-8 py-4 rounded-2xl font-semibold transition-all duration-300">
                Buy Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
