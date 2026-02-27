"use client";

import { format } from "date-fns";
import { DataTable, type Column } from "@/components/common/DataTable";
import { EmptyState } from "@/components/common/EmptyState";
import { useSalesStore } from "@/store/useSalesStore";
import type { Sale } from "@/types/sales.types";
import { useState } from "react";

const PAGE_SIZE = 10;

export function SalesHistory() {
  const { sales } = useSalesStore();
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(sales.length / PAGE_SIZE);
  const paginatedSales = sales.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  const columns: Column<Sale>[] = [
    {
      key: "id",
      header: "Sale ID",
      render: (sale) => (
        <span className="text-xs font-mono text-surface-400">
          {sale.id.slice(0, 14)}...
        </span>
      ),
    },
    {
      key: "customer",
      header: "Customer",
      render: (sale) => (
        <span className="text-sm font-medium text-white">
          {sale.customerName}
        </span>
      ),
    },
    {
      key: "items",
      header: "Product",
      render: (sale) => (
        <div>
          <p className="text-sm text-surface-300">
            {sale.items[0]?.productName ?? "—"}
          </p>
          <p className="text-xs text-surface-500">
            Qty: {sale.items[0]?.quantity ?? 0}
          </p>
        </div>
      ),
    },
    {
      key: "total",
      header: "Total",
      render: (sale) => (
        <span className="text-sm font-semibold text-white">
          ${sale.total.toFixed(2)}
        </span>
      ),
    },
    {
      key: "date",
      header: "Date",
      className: "hidden md:table-cell",
      render: (sale) => (
        <span className="text-sm text-surface-400">
          {format(new Date(sale.createdAt), "MMM d, yyyy")}
        </span>
      ),
    },
  ];

  if (sales.length === 0) {
    return (
      <EmptyState
        title="No sales recorded"
        description="Sales will appear here once you record your first transaction."
      />
    );
  }

  return (
    <DataTable
      columns={columns}
      data={paginatedSales}
      currentPage={currentPage}
      totalPages={totalPages}
      onPageChange={setCurrentPage}
      keyExtractor={(sale) => sale.id}
    />
  );
}