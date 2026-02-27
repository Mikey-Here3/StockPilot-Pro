import type {
  MonthlyRevenueData,
  TopProductData,
  DashboardStats,
  CategoryDistribution,
} from "@/types/report.types";
import { productService } from "./productService";
import { salesService } from "./salesService";
import type { ProductCategory } from "@/types/product.types";

export const reportService = {
  getDashboardStats(): DashboardStats {
    const products = productService.getAll();
    const sales = salesService.getAll();

    const totalProducts = products.length;
    const totalStockValue = products.reduce(
      (sum, p) => sum + p.price * p.quantity,
      0
    );
    const lowStockCount = products.filter(
      (p) => p.status === "low_stock" || p.status === "out_of_stock"
    ).length;
    const totalRevenue = sales.reduce((sum, s) => sum + s.total, 0);
    const totalSales = sales.length;
    const averageOrderValue = totalSales > 0 ? totalRevenue / totalSales : 0;

    return {
      totalProducts,
      totalStockValue,
      lowStockCount,
      totalRevenue,
      totalSales,
      averageOrderValue,
    };
  },

  getMonthlyRevenue(): MonthlyRevenueData[] {
    const sales = salesService.getAll();
    const monthMap = new Map<string, { revenue: number; orders: number; profit: number }>();

    const months = [
      "Jan", "Feb", "Mar", "Apr", "May", "Jun",
      "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
    ];

    // Initialize last 6 months
    const now = new Date();
    for (let i = 5; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const key = `${months[d.getMonth()]} ${d.getFullYear()}`;
      monthMap.set(key, { revenue: 0, orders: 0, profit: 0 });
    }

    sales.forEach((sale) => {
      const date = new Date(sale.createdAt);
      const key = `${months[date.getMonth()]} ${date.getFullYear()}`;
      const existing = monthMap.get(key);
      if (existing) {
        existing.revenue += sale.total;
        existing.orders += 1;
        existing.profit += sale.subtotal * 0.35; // ~35% margin
      }
    });

    return Array.from(monthMap.entries()).map(([month, data]) => ({
      month,
      ...data,
    }));
  },

  getTopProducts(): TopProductData[] {
    const sales = salesService.getAll();
    const productMap = new Map<string, { name: string; totalSold: number; totalRevenue: number }>();

    sales.forEach((sale) => {
      sale.items.forEach((item) => {
        const existing = productMap.get(item.productId);
        if (existing) {
          existing.totalSold += item.quantity;
          existing.totalRevenue += item.total;
        } else {
          productMap.set(item.productId, {
            name: item.productName,
            totalSold: item.quantity,
            totalRevenue: item.total,
          });
        }
      });
    });

    return Array.from(productMap.entries())
      .map(([id, data]) => ({
        productId: id,
        productName: data.name,
        totalSold: data.totalSold,
        totalRevenue: data.totalRevenue,
      }))
      .sort((a, b) => b.totalRevenue - a.totalRevenue)
      .slice(0, 5);
  },

  getCategoryDistribution(): CategoryDistribution[] {
    const products = productService.getAll();
    const catMap = new Map<ProductCategory, { count: number; value: number }>();

    products.forEach((p) => {
      const existing = catMap.get(p.category);
      if (existing) {
        existing.count += 1;
        existing.value += p.price * p.quantity;
      } else {
        catMap.set(p.category, { count: 1, value: p.price * p.quantity });
      }
    });

    return Array.from(catMap.entries()).map(([category, data]) => ({
      category,
      ...data,
    }));
  },
};