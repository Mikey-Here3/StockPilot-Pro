export interface MonthlyRevenueData {
  month: string;
  revenue: number;
  orders: number;
  profit: number;
}

export interface TopProductData {
  productId: string;
  productName: string;
  totalSold: number;
  totalRevenue: number;
}

export interface DashboardStats {
  totalProducts: number;
  totalStockValue: number;
  lowStockCount: number;
  totalRevenue: number;
  totalSales: number;
  averageOrderValue: number;
}

export interface CategoryDistribution {
  category: string;
  count: number;
  value: number;
}