"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { SearchInput } from "@/components/common/SearchInput";
import { PRODUCT_CATEGORIES } from "@/constants/categories";
import { useProductStore } from "@/store/useProductStore";
import { useDebounce } from "@/hooks/useDebounce";
import { useEffect, useState } from "react";

export function ProductFilters() {
  const { filters, setFilters } = useProductStore();
  const [localSearch, setLocalSearch] = useState(filters.search);
  const debouncedSearch = useDebounce(localSearch, 300);

  useEffect(() => {
    setFilters({ search: debouncedSearch });
  }, [debouncedSearch, setFilters]);

  return (
    <div className="flex flex-col sm:flex-row gap-3">
      <SearchInput
        value={localSearch}
        onChange={setLocalSearch}
        placeholder="Search products or SKU..."
        className="sm:w-72"
      />

      <Select
        value={filters.category}
        onValueChange={(v) =>
          setFilters({ category: v as typeof filters.category })
        }
      >
        <SelectTrigger className="w-full sm:w-44 bg-white/[0.03] border-white/[0.08] text-white">
          <SelectValue placeholder="Category" />
        </SelectTrigger>
        <SelectContent className="bg-surface-900 border-white/[0.08]">
          <SelectItem value="all">All Categories</SelectItem>
          {PRODUCT_CATEGORIES.map((cat) => (
            <SelectItem key={cat.value} value={cat.value}>
              {cat.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select
        value={filters.status}
        onValueChange={(v) =>
          setFilters({ status: v as typeof filters.status })
        }
      >
        <SelectTrigger className="w-full sm:w-40 bg-white/[0.03] border-white/[0.08] text-white">
          <SelectValue placeholder="Status" />
        </SelectTrigger>
        <SelectContent className="bg-surface-900 border-white/[0.08]">
          <SelectItem value="all">All Status</SelectItem>
          <SelectItem value="in_stock">In Stock</SelectItem>
          <SelectItem value="low_stock">Low Stock</SelectItem>
          <SelectItem value="out_of_stock">Out of Stock</SelectItem>
        </SelectContent>
      </Select>

      <Select
        value={`${filters.sortField}_${filters.sortDirection}`}
        onValueChange={(v) => {
          const [field, dir] = v.split("_") as [
            typeof filters.sortField,
            typeof filters.sortDirection,
          ];
          setFilters({ sortField: field, sortDirection: dir });
        }}
      >
        <SelectTrigger className="w-full sm:w-44 bg-white/[0.03] border-white/[0.08] text-white">
          <SelectValue placeholder="Sort by" />
        </SelectTrigger>
        <SelectContent className="bg-surface-900 border-white/[0.08]">
          <SelectItem value="createdAt_desc">Newest First</SelectItem>
          <SelectItem value="createdAt_asc">Oldest First</SelectItem>
          <SelectItem value="name_asc">Name A-Z</SelectItem>
          <SelectItem value="name_desc">Name Z-A</SelectItem>
          <SelectItem value="price_desc">Price High-Low</SelectItem>
          <SelectItem value="price_asc">Price Low-High</SelectItem>
          <SelectItem value="quantity_asc">Stock Low-High</SelectItem>
          <SelectItem value="quantity_desc">Stock High-Low</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}