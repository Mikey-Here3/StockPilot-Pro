"use client";

import { useEffect } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/common/PageHeader";
import { GlassCard } from "@/components/common/GlassCard";
import { ProductFilters } from "@/features/products/ProductFilters";
import { ProductList } from "@/features/products/ProductList";
import { ProductForm } from "@/features/products/ProductForm";
import { useProductStore } from "@/store/useProductStore";

export default function ProductsPage() {
  const { loadProducts, setFormOpen, setSelectedProduct } = useProductStore();

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  const handleAddNew = () => {
    setSelectedProduct(null);
    setFormOpen(true);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Products"
        description="Manage your product catalog"
        action={
          <Button
            onClick={handleAddNew}
            className="bg-brand-600 hover:bg-brand-700 text-white"
          >
            <Plus className="mr-2 h-4 w-4" />
            Add Product
          </Button>
        }
      />

      <GlassCard>
        <div className="space-y-6">
          <ProductFilters />
          <ProductList />
        </div>
      </GlassCard>

      <ProductForm />
    </div>
  );
}
