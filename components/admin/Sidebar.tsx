"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, 
  Package, 
  Tags, 
  ShoppingBag, 
  Share2, 
  FileText, 
  BarChart3, 
  Settings,
  Image as ImageIcon
} from "lucide-react";
import { cn } from "@/utils/cn";

const navItems = [
  { name: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
  { name: "Products", href: "/admin/products", icon: Package },
  { name: "Categories", href: "/admin/categories", icon: Tags },
  { name: "Brands", href: "/admin/brands", icon: ShoppingBag },
  { name: "Affiliates", href: "/admin/affiliates", icon: Share2 },
  { name: "Blog", href: "/admin/blog", icon: FileText },
  { name: "Media", href: "/admin/media", icon: ImageIcon },
  { name: "Analytics", href: "/admin/analytics", icon: BarChart3 },
  { name: "Settings", href: "/admin/settings", icon: Settings },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 flex-shrink-0 border-r border-gray-200 dark:border-gray-800 bg-white dark:bg-slate-900 hidden md:flex md:flex-col">
      <div className="h-16 flex items-center px-6 border-b border-gray-200 dark:border-gray-800">
        <Link href="/admin/dashboard" className="text-xl font-bold tracking-tight text-accent">
          MOBIL <span className="text-primary dark:text-white">ZONE</span>
        </Link>
      </div>
      
      <div className="flex-1 overflow-y-auto py-4">
        <nav className="space-y-1 px-3">
          {navItems.map((item) => {
            const isActive = pathname.startsWith(item.href);
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "flex items-center px-3 py-2.5 text-sm font-medium rounded-md group transition-colors",
                  isActive 
                    ? "bg-accent/10 text-accent" 
                    : "text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-slate-800 hover:text-gray-900 dark:hover:text-white"
                )}
              >
                <item.icon 
                  className={cn(
                    "mr-3 flex-shrink-0 h-5 w-5",
                    isActive ? "text-accent" : "text-gray-400 group-hover:text-gray-500 dark:group-hover:text-gray-300"
                  )} 
                />
                {item.name}
              </Link>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}
