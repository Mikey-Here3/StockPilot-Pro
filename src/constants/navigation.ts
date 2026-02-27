import {
  LayoutDashboard,
  Package,
  Warehouse,
  ShoppingCart,
  BarChart3,
  Settings,
  type LucideIcon,
} from "lucide-react";

export interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
  description: string;
}

export const NAVIGATION_ITEMS: NavItem[] = [
  {
    label: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
    description: "Overview and analytics",
  },
  {
    label: "Products",
    href: "/dashboard/products",
    icon: Package,
    description: "Manage product catalog",
  },
  {
    label: "Inventory",
    href: "/dashboard/inventory",
    icon: Warehouse,
    description: "Stock adjustments and alerts",
  },
  {
    label: "Sales",
    href: "/dashboard/sales",
    icon: ShoppingCart,
    description: "Record and track sales",
  },
  {
    label: "Reports",
    href: "/dashboard/reports",
    icon: BarChart3,
    description: "Analytics and exports",
  },
  {
    label: "Settings",
    href: "/dashboard/settings",
    icon: Settings,
    description: "System configuration",
  },
];