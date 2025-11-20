"use client";

import { Product } from "@/types/product";

type ProductModalProps = {
  product: Product | null;
  onClose: () => void;
};

export default function ProductModal({ product, onClose }: ProductModalProps) {
  if (!product) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60"
      // onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-[90%] max-w-xl overflow-y-auto rounded-2xl bg-white p-5 shadow-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          className="ml-auto mb-3 block rounded-full bg-gray-200 px-3 py-1 text-xs font-medium text-gray-700 hover:bg-gray-300"
          onClick={onClose}
        >
          Close
        </button>

        <div className="flex flex-col gap-4 md:flex-row">
          <div className="flex-1 flex justify-center">
            <img
              src={product.image}
              alt={product.title}
              className="h-56 w-56 object-contain"
            />
          </div>

          <div className="flex-1 space-y-2">
            <h2 className="text-lg font-semibold text-gray-900">
              {product.title}
            </h2>

            <p className="text-sm text-gray-600">
              <span className="font-semibold">Category:</span>{" "}
              {product.category}
            </p>

            <p className="text-xl font-bold text-emerald-600">
              ${product.price}
            </p>

            {product.rating && (
              <p className="text-sm text-gray-700">
                <span className="font-semibold">Rating:</span>{" "}
                {product.rating.rate} / 5 ({product.rating.count} reviews)
              </p>
            )}

            <p className="pt-2 text-sm leading-relaxed text-gray-700">
              {product.description}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}