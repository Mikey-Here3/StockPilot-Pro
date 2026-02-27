"use client";

import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { exportToCsv } from "@/utils/csvExport";
import { salesService } from "@/services/salesService";
import { format } from "date-fns";

export function ExportButton() {
  const handleExport = () => {
    const sales = salesService.getAll();

    const headers = [
      "Sale ID",
      "Customer",
      "Product",
      "Quantity",
      "Subtotal",
      "Tax",
      "Total",
      "Date",
    ];

    const rows = sales.map((sale) => [
      sale.id,
      sale.customerName,
      sale.items.map((i) => i.productName).join("; "),
      sale.items.reduce((s, i) => s + i.quantity, 0).toString(),
      sale.subtotal.toFixed(2),
      sale.tax.toFixed(2),
      sale.total.toFixed(2),
      format(new Date(sale.createdAt), "yyyy-MM-dd"),
    ]);

    exportToCsv(
      `stockpilot-sales-${format(new Date(), "yyyy-MM-dd")}`,
      headers,
      rows
    );
  };

  return (
    <Button
      onClick={handleExport}
      variant="outline"
      className="border-white/[0.1] text-white hover:bg-white/[0.05]"
    >
      <Download className="mr-2 h-4 w-4" />
      Export CSV
    </Button>
  );
}