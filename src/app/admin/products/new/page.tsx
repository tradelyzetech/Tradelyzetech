import { ProductForm } from "@/components/admin/ProductForm";

export default function AdminNewProductPage() {
  return (
    <div className="space-y-6">
      <div className="border-b border-border-pearl pb-5">
        <p className="text-[11px] uppercase tracking-[0.22em] text-muted">
          Catalog
        </p>
        <h1 className="mt-1 font-serif text-4xl font-light text-ink">
          Add New Product
        </h1>
      </div>
      <ProductForm mode="create" />
    </div>
  );
}
