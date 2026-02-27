"use client";

import { Pencil, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DataTable, type Column } from "@/components/common/DataTable";
import { StatusBadge } from "@/components/common/StatusBadge";
import { EmptyState } from "@/components/common/EmptyState";
import { useProductStore } from "@/store/useProductStore";
import type { Product } from "@/types/product.types";

export function ProductList() {
  const {
    getPaginatedProducts,
    getFilteredProducts,
    currentPage,
    getTotalPages,
    setCurrentPage,
    setSelectedProduct,
    setFormOpen,
    deleteProduct,
  } = useProductStore();

  const data = getPaginatedProducts();
  const totalPages = getTotalPages();
  const totalFiltered = getFilteredProducts().length;

  const handleEdit = (product: Product) => {
    setSelectedProduct(product);
    setFormOpen(true);
  };

  const columns: Column<Product>[] = [
    {
      key: "name",
      header: "Product",
      render: (product) => (
        <div>
          <p className="font-medium text-white">{product.name}</p>
          <p className="text-xs text-surface-500">{product.sku}</p>
        </div>
      ),
    },
    {
      key: "category",
      header: "Category",
      className: "hidden md:table-cell",
      render: (product) => (
        <span className="text-surface-300 capitalize">{product.category}</span>
      ),
    },
    {
      key: "price",
      header: "Price",
      render: (product) => (
        <div>
          <span className="text-white font-medium">
            ${product.price.toFixed(2)}
          </span>
          <p className="text-xs text-surface-600">
            Cost: ${product.costPrice.toFixed(2)}
          </p>
        </div>
      ),
    },
    {
      key: "quantity",
      header: "Stock",
      render: (product) => (
        <span className="text-surface-300">{product.quantity}</span>
      ),
    },
    {
      key: "status",
      header: "Status",
      render: (product) => <StatusBadge status={product.status} />,
    },
    {
      key: "actions",
      header: "",
      className: "text-right",
      render: (product) => (
        <div className="flex items-center justify-end gap-1">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => handleEdit(product)}
            className="h-8 w-8 text-surface-400 hover:text-white"
          >
            <Pencil className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => deleteProduct(product.id)}
            className="h-8 w-8 text-surface-400 hover:text-red-400"
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      ),
    },
  ];

  if (totalFiltered === 0) {
    return (
      <EmptyState
        title="No products found"
        description="Try adjusting your search or filters, or add a new product."
      />
    );
  }

  return (
    <DataTable
      columns={columns}
      data={data}
      currentPage={currentPage}
      totalPages={totalPages}
      onPageChange={setCurrentPage}
      keyExtractor={(product) => product.id}
    />
  );
}