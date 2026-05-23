import type { ChangeEvent, Dispatch, SetStateAction } from "react";
import { createPortal } from "react-dom";
import { SortFilter } from "../../../constants/constants";

const FilterModal = ({
  isOpen,
  onClose,
  categoryList,
  selectedCategories,
  setSelectedCategories,
  sortOrder,
  setSortOrder,
  applyFilter,
}: {
  isOpen: boolean;
  onClose: () => void;
  categoryList: string[];
  selectedCategories: string[];
  setSelectedCategories: Dispatch<SetStateAction<string[]>>;
  sortOrder: string;
  setSortOrder: Dispatch<SetStateAction<string>>;
  applyFilter: () => void;
}) => {
  // sorting change handler
  const sortingChangeHandler = (e: ChangeEvent<HTMLInputElement>) => {
    setSortOrder(e.target.value);
  };

  //   category select handler
  const categorySelectHandler = (e: ChangeEvent<HTMLInputElement>) => {
    const { value, checked } = e.target;

    if (checked) {
      setSelectedCategories((prev) => [...prev, value]);
    } else {
      setSelectedCategories((prev) => prev.filter((item) => item !== value));
    }
  };

  //   filter button handler
  const filterButtonHandler = () => {
    applyFilter?.();
  };

  //   cancel handler
  const cancelHandler = () => {
    setSelectedCategories([]);
    setSortOrder("");
  };
  return createPortal(
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center bg-black/40 transition-opacity duration-300 ${
        isOpen
          ? "opacity-100 pointer-events-auto"
          : "opacity-0 pointer-events-none"
      }`}
      onClick={onClose}
    >
      {/* Modal */}
      <div
        onClick={(e) => e.stopPropagation()}
        className={`bg-white w-[90%] max-w-md rounded-2xl p-6 shadow-2xl transform transition-all duration-300 ${
          isOpen
            ? "scale-100 translate-y-0 opacity-100"
            : "scale-95 translate-y-10 opacity-0"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-xl font-bold">Filters</h1>

          <button
            onClick={onClose}
            className="text-gray-500 hover:text-black text-lg"
          >
            ✕
          </button>
        </div>

        {/* Body */}
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-3">
            <h2 className="text-lg font-semibold">Categories</h2>

            {categoryList?.map((category, idx) => (
              <label
                key={idx}
                className="flex items-center gap-3 cursor-pointer"
              >
                <input
                  type="checkbox"
                  value={category}
                  checked={selectedCategories.includes(category)}
                  className="w-4 h-4 accent-blue-500"
                  onChange={categorySelectHandler}
                />

                <span className="text-gray-700">{category}</span>
              </label>
            ))}
          </div>

          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="radio"
              name="priceSort"
              value={SortFilter?.LOW_TO_HIGH}
              checked={sortOrder === SortFilter?.LOW_TO_HIGH}
              onChange={sortingChangeHandler}
              className="w-4 h-4 accent-blue-500"
            />

            <span className="text-gray-700">Price: Low to High</span>
          </label>

          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="radio"
              name="priceSort"
              value={SortFilter?.HIGH_TO_LOW}
              checked={sortOrder === SortFilter?.HIGH_TO_LOW}
              onChange={sortingChangeHandler}
              className="w-4 h-4 accent-blue-500"
            />

            <span className="text-gray-700">Price: High to Low</span>
          </label>
        </div>

        {/* Footer */}
        <div className="flex justify-end gap-3 mt-6">
          <button
            onClick={cancelHandler}
            className="px-4 py-2 rounded-xl border border-gray-300 hover:bg-gray-100"
          >
            Cancel
          </button>

          <button
            className="px-4 py-2 rounded-xl bg-blue-600 text-white hover:bg-blue-700"
            onClick={filterButtonHandler}
          >
            Apply
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
};

export default FilterModal;
