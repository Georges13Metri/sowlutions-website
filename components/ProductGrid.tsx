"use client";

import { useEffect, useState } from "react";
import { Product } from "@/types/product";
import ProductCard from "./ProductCard";
import ProductModal from "./ProductModal";

const STORAGE_KEY = "product-order";

export default function ProductGrid() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [draggedId, setDraggedId] = useState<number | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // fetch data
  useEffect(() => {
    async function fetchProducts() {
      try {
        setLoading(true);
        const res = await fetch("https://fakestoreapi.com/products");
        if (!res.ok) throw new Error("Failed to fetch products");
        const data: Product[] = await res.json();

        // check localStorage for saved order
        const savedOrder = typeof window !== "undefined"
          ? window.localStorage.getItem(STORAGE_KEY)
          : null;

        if (savedOrder) {
          const orderIds: number[] = JSON.parse(savedOrder);
          const sorted = [...data].sort(
            (a, b) =>
              orderIds.indexOf(a.id) - orderIds.indexOf(b.id)
          );
          setProducts(sorted);
        } else {
          setProducts(data);
        }
      } catch (err: any) {
        setError(err.message ?? "Something went wrong");
      } finally {
        setLoading(false);
      }
    }

    fetchProducts();
  }, []);

  function saveOrder(list: Product[]) {
    setProducts(list);
    if (typeof window !== "undefined") {
      const orderIds = list.map((p) => p.id);
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(orderIds));
    }
  }

  function handleDragStart(id: number) {
    setDraggedId(id);
  }

  function handleDrop(targetId: number) {
    if (draggedId === null || draggedId === targetId) return;

    const updated = [...products];
    const fromIndex = updated.findIndex((p) => p.id === draggedId);
    const toIndex = updated.findIndex((p) => p.id === targetId);

    if (fromIndex === -1 || toIndex === -1) return;

    const [moved] = updated.splice(fromIndex, 1);
    updated.splice(toIndex, 0, moved);

    saveOrder(updated);
    setDraggedId(null);
  }

  if (loading) {
    return <p className="mt-10 text-center text-gray-600">Loading products…</p>;
  }

  if (error) {
    return (
      <p className="mt-10 text-center text-red-600">
        Error: {error}
      </p>
    );
  }

  return (
    <>
      <section className="mx-auto mt-8 grid w-11/12 max-w-6xl grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onClick={() => setSelectedProduct(product)}
            onDragStart={handleDragStart}
            onDrop={handleDrop}
          />
        ))}
      </section>

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </>
  );
}