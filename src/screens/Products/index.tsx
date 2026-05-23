import axios from "axios";
import { useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { ProductItem } from "./types";
import { useNavigate } from "react-router-dom";
import { CartContext } from "../../context/cartContext";
import { Filter } from "lucide-react";
import FilterModal from "./components/FilterModal";
import { SortFilter } from "../../constants/constants";

const ProductPage = () => {
  const navigate = useNavigate();
  const cart = useContext(CartContext);

  const [productsList, setProductsList] = useState<ProductItem[]>([]);
  const [filteredList, setFilteredList] = useState<ProductItem[]>([]);

  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");
  const [openFilterModal, setOpenFilterModal] = useState<boolean>(false);
  const [renderFilterModal, setRenderFilterModal] = useState<boolean>(false);

  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [sortOrder, setSortOrder] = useState<string>("");

  // fetch products
  const fetchProductsList = async () => {
    setIsLoading(true);
    setError("");

    try {
      const resp = await axios.get("https://api.escuelajs.co/api/v1/products");

      setProductsList(resp?.data ?? []);
      setFilteredList(resp?.data ?? []);
    } catch (err) {
      console.error("error while fetching products list", err);
      setError("Something went wrong! Please try later.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchProductsList();
  }, []);

  // view product
  const viewProductHandlers = (id: number) => {
    if (!id) return;
    navigate(`/products/${id}`);
  };

  // add to cart
  const addToCartHandler = (product: ProductItem) => {
    if (!product) return;
    cart?.addToCart(product);
  };

  // error state
  if (error) {
    return (
      <div className="error-alignment">
        <h1 className="error-text">{error}</h1>
      </div>
    );
  }

  // handle open filter modal
  const handleOpenFilterModal = () => {
    setOpenFilterModal(true);
    setRenderFilterModal(true);
  };

  // close modal
  const closeFilterModalHandler = useCallback(() => {
    setOpenFilterModal(false);
  }, []);

  // categories
  const categoriesList = useMemo(() => {
    return [...new Set(productsList?.map((product) => product.category?.name))];
  }, [productsList]);

  // apply filter
  const filterProductHandler = () => {
    let updatedProducts = [...productsList];

    // category filter
    if (selectedCategories.length > 0) {
      updatedProducts = updatedProducts.filter((product) =>
        selectedCategories.includes(product.category?.name),
      );
    }

    // sorting
    if (sortOrder === SortFilter?.LOW_TO_HIGH) {
      updatedProducts.sort((a, b) => a.price - b.price);
    }

    if (sortOrder === SortFilter?.HIGH_TO_LOW) {
      updatedProducts.sort((a, b) => b.price - a.price);
    }

    setFilteredList(updatedProducts);

    // close modal
    closeFilterModalHandler();
  };

  return (
    <>
      {isLoading ? (
        // loading state
        <div className="loading-alignment">
          <h1 className="loading-text">Loading products....</h1>
        </div>
      ) : filteredList?.length === 0 ? (
        // empty state
        <div className="min-h-screen flex justify-center items-center">
          <h1 className="no-product-text">No Product Found</h1>
        </div>
      ) : (
        // products grid
        <div className="min-h-screen bg-gray-50 p-6">
          <div className="flex items-center justify-between px-4 py-2">
            <h1 className="font-bold italic text-2xl text-green-800">
              Products
            </h1>

            <button
              className="p-2 rounded-lg hover:bg-gray-100 active:scale-95"
              onClick={handleOpenFilterModal}
            >
              <Filter size={20} />
            </button>
          </div>
          <div className="product-grid">
            {filteredList.map((product) => (
              <div key={product.id} className="card">
                {/* Image */}
                <img
                  src={product.images?.[0]}
                  alt={product.title}
                  className="w-full h-48 object-cover"
                />

                {/* Content */}
                <div className="p-4 flex flex-col gap-3">
                  {/* Category */}
                  <span className="text-sm text-blue-500 font-medium">
                    {product.category?.name}
                  </span>

                  {/* Title */}
                  <h2 className="title-text">{product.title}</h2>

                  {/* Description */}
                  <p className="description-text">{product.description}</p>

                  {/* Price */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-end gap-2">
                      <span className="price-text">Price</span>

                      <span className="amount-text">${product.price}</span>
                    </div>
                  </div>

                  {/* Buttons */}
                  <div className="flex gap-3 mt-3">
                    <button
                      className="addToCart-btn"
                      onClick={() => addToCartHandler(product)}
                    >
                      Add To Cart +
                    </button>

                    <button
                      className="view-btn"
                      onClick={() => viewProductHandlers(product.id)}
                    >
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* filter modal */}
      {!!renderFilterModal && (
        <FilterModal
          isOpen={openFilterModal}
          onClose={closeFilterModalHandler}
          categoryList={categoriesList}
          selectedCategories={selectedCategories}
          setSelectedCategories={setSelectedCategories}
          sortOrder={sortOrder}
          setSortOrder={setSortOrder}
          applyFilter={filterProductHandler}
        />
      )}
    </>
  );
};

export default ProductPage;
