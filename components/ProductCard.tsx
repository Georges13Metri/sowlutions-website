"use client";

import { Product } from "@/types/product";

type ProductCardProps = {
  product: Product;
  onClick: () => void;
  onDragStart: (id: number) => void;
  onDrop: (id: number) => void;
};

export default function ProductCard({
  product,
  onClick,
  onDragStart,
  onDrop,
}: ProductCardProps) {
  return (
    <article
      className="cursor-move rounded-xl bg-white shadow hover:shadow-lg transition p-4 flex flex-col"
      draggable
      onDragStart={() => onDragStart(product.id)}
      onDragOver={(e) => e.preventDefault()}
      onDrop={() => onDrop(product.id)}
      onClick={onClick}
    >
      <div className="flex justify-center mb-3">
        <img
          src={product.image}
          alt={product.title}
          className="h-40 w-40 object-contain"
        />
      </div>

      <h2 className="mb-2 line-clamp-2 text-sm font-semibold text-gray-900">
        {product.title}
      </h2>

      <p className="mt-auto text-lg font-bold text-emerald-600">
        ${product.price}
      </p>
    </article>
  );
}