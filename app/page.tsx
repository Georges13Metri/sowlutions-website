import ProductGrid from "@/components/ProductGrid";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-slate-100">
      <header className="border-b bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <p className="text-xl font-bold text-gray-900">
            Sowlutions
          </p>
          <p className="text-xs text-gray-500">
            Drag & drop products to change order. Click card for details.
          </p>
        </div>
      </header>

      <ProductGrid />
    </main>
  );
}