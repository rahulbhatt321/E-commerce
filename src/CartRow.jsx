
import React from "react";
import { ImCross } from "react-icons/im";
import { FaMinus, FaPlus } from "react-icons/fa";

export const CartRow = ({
  product,
  quantity,
  onQuantityChange,
  onRemove,
}) => {
  const price = Number(product.priceCents) / 100;
  const safeQuantity = Number(quantity) || 1;
  const subtotal = price * safeQuantity;

  return (
    <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-4 mb-4 hover:shadow-md transition">

      <div className="flex flex-col sm:flex-row sm:items-center gap-4">

        {/* Remove button */}
        <button
          type="button"
          onClick={() => onRemove(product.id)}
          aria-label={`Remove ${product.name}`}
          className="self-end sm:self-center text-gray-400 hover:text-red-600 hover:bg-red-50 p-3 rounded-full transition"
        >
          <ImCross size={15} />
        </button>

        {/* Product image */}
        <div className="w-full sm:w-24 h-36 sm:h-24 bg-gray-50 rounded-lg p-2 shrink-0">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-contain"
          />
        </div>

        {/* Product details */}
        <div className="flex-1 min-w-0">
          <h3 className="text-base sm:text-lg font-bold text-gray-800">
            {product.name}
          </h3>

          <p className="text-sm text-gray-500 mt-1">
            Price per item
          </p>

          <p className="text-orange-600 font-bold mt-1">
            ${price.toFixed(2)}
          </p>
        </div>

        {/* Quantity */}
        <div className="flex flex-col gap-2">
          <label className="text-sm font-semibold text-gray-600">
            Quantity
          </label>

          <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden w-fit">

            <button
              type="button"
              onClick={() =>
                onQuantityChange(product.id, safeQuantity - 1)
              }
              disabled={safeQuantity <= 1}
              className="px-3 py-3 bg-gray-100 hover:bg-orange-100 disabled:opacity-40"
              aria-label="Decrease quantity"
            >
              <FaMinus size={11} />
            </button>

            <input
              type="number"
              min="1"
              step="1"
              value={quantity}
              onChange={(event) => {
                const value = event.target.value;
                if (value === "") {
                  onQuantityChange(product.id, "");
                } else if (/^\d+$/.test(value) && Number(value) >= 1) {
                  onQuantityChange(product.id, Number(value));
                }
              }}
              onBlur={() => {
                if (!Number.isInteger(Number(quantity)) || Number(quantity) < 1) {
                  onQuantityChange(product.id, 1);
                }
              }}
              className="w-14 text-center font-semibold outline-none py-2"
              aria-label={`Quantity for ${product.name}`}
            />

            <button
              type="button"
              onClick={() =>
                onQuantityChange(product.id, safeQuantity + 1)
              }
              className="px-3 py-3 bg-gray-100 hover:bg-orange-100"
              aria-label="Increase quantity"
            >
              <FaPlus size={11} />
            </button>

          </div>
        </div>

        {/* Subtotal */}
        <div className="sm:w-28 sm:text-right border-t sm:border-t-0 pt-3 sm:pt-0">
          <p className="text-sm text-gray-500">Subtotal</p>
          <p className="text-lg font-extrabold text-gray-900">
            ${subtotal.toFixed(2)}
          </p>
        </div>

      </div>
    </div>
  );
};
