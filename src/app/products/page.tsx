"use client";

import { useState } from "react";
import { MainLayout } from "@/components/layout/main-layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Package,
  Plus,
  Search,
  Download,
  Edit,
  Eye,
  Snowflake,
  Thermometer,
  Sun,
  Droplets,
  Globe,
  Home,
  Check,
  X,
} from "lucide-react";
import { mockSKUs } from "@/lib/mock-data";
import type { ProductCategory, MarketType, StorageRequirement } from "@/lib/types";

const categories: ProductCategory[] = [
  "Cocoa Products",
  "Seafood",
  "Agricultural Produce",
  "Timber Products",
  "Processed Goods",
  "Frozen Goods",
  "Chilled Goods",
  "Dry Goods",
];

const categoryColors: Record<ProductCategory, string> = {
  "Cocoa Products": "bg-amber-500/20 text-amber-400 border-amber-500/30",
  Seafood: "bg-cyan-500/20 text-cyan-400 border-cyan-500/30",
  "Agricultural Produce": "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
  "Timber Products": "bg-orange-500/20 text-orange-400 border-orange-500/30",
  "Processed Goods": "bg-purple-500/20 text-purple-400 border-purple-500/30",
  "Frozen Goods": "bg-blue-500/20 text-blue-400 border-blue-500/30",
  "Chilled Goods": "bg-sky-500/20 text-sky-400 border-sky-500/30",
  "Dry Goods": "bg-slate-500/20 text-slate-400 border-slate-500/30",
};

const storageIcons: Record<StorageRequirement, React.ComponentType<{ className?: string }>> = {
  Frozen: Snowflake,
  Chilled: Thermometer,
  Ambient: Sun,
  "Controlled Humidity": Droplets,
};

const marketTypeIcons: Record<MarketType, React.ComponentType<{ className?: string }>> = {
  Export: Globe,
  Domestic: Home,
  Both: Package,
};

export default function ProductsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterCategory, setFilterCategory] = useState<string>("all");
  const [filterMarket, setFilterMarket] = useState<string>("all");

  const filteredProducts = mockSKUs.filter((sku) => {
    const matchesSearch =
      sku.product_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sku.sku_code.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory = filterCategory === "all" || sku.product_category === filterCategory;
    const matchesMarket = filterMarket === "all" || sku.market_type === filterMarket;

    return matchesSearch && matchesCategory && matchesMarket;
  });

  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white">Product Commercial Catalog</h1>
            <p className="mt-1 text-sm text-slate-400">
              Manage sellable products and export-ready SKUs
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" className="border-slate-700 bg-slate-800/50 text-slate-300 hover:bg-slate-700">
              <Download className="mr-2 h-4 w-4" />
              Export
            </Button>
            <Button className="bg-gradient-to-r from-cyan-600 to-teal-600 text-white hover:from-cyan-500 hover:to-teal-500">
              <Plus className="mr-2 h-4 w-4" />
              Add Product
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid gap-4 md:grid-cols-4">
          <Card className="border-slate-800/50 bg-slate-900/50">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-cyan-500/20 p-2">
                  <Package className="h-5 w-5 text-cyan-400" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-white">{mockSKUs.length}</p>
                  <p className="text-xs text-slate-400">Total SKUs</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="border-slate-800/50 bg-slate-900/50">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-emerald-500/20 p-2">
                  <Globe className="h-5 w-5 text-emerald-400" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-white">
                    {mockSKUs.filter((s) => s.export_ready).length}
                  </p>
                  <p className="text-xs text-slate-400">Export Ready</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="border-slate-800/50 bg-slate-900/50">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-blue-500/20 p-2">
                  <Snowflake className="h-5 w-5 text-blue-400" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-white">
                    {mockSKUs.filter((s) => s.storage_requirement === "Frozen").length}
                  </p>
                  <p className="text-xs text-slate-400">Frozen Products</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="border-slate-800/50 bg-slate-900/50">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-amber-500/20 p-2">
                  <Package className="h-5 w-5 text-amber-400" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-white">
                    {new Set(mockSKUs.map((s) => s.product_category)).size}
                  </p>
                  <p className="text-xs text-slate-400">Categories</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters & Search */}
        <Card className="border-slate-800/50 bg-slate-900/50">
          <CardContent className="p-4">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div className="relative flex-1 md:max-w-sm">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                <Input
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="border-slate-700 bg-slate-800 pl-10 text-white placeholder:text-slate-500"
                />
              </div>
              <div className="flex items-center gap-3">
                <Select value={filterCategory} onValueChange={setFilterCategory}>
                  <SelectTrigger className="w-[180px] border-slate-700 bg-slate-800 text-white">
                    <SelectValue placeholder="Category" />
                  </SelectTrigger>
                  <SelectContent className="border-slate-700 bg-slate-800">
                    <SelectItem value="all" className="text-white hover:bg-slate-700">
                      All Categories
                    </SelectItem>
                    {categories.map((cat) => (
                      <SelectItem key={cat} value={cat} className="text-white hover:bg-slate-700">
                        {cat}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Select value={filterMarket} onValueChange={setFilterMarket}>
                  <SelectTrigger className="w-[140px] border-slate-700 bg-slate-800 text-white">
                    <SelectValue placeholder="Market" />
                  </SelectTrigger>
                  <SelectContent className="border-slate-700 bg-slate-800">
                    <SelectItem value="all" className="text-white hover:bg-slate-700">
                      All Markets
                    </SelectItem>
                    <SelectItem value="Export" className="text-white hover:bg-slate-700">
                      Export
                    </SelectItem>
                    <SelectItem value="Domestic" className="text-white hover:bg-slate-700">
                      Domestic
                    </SelectItem>
                    <SelectItem value="Both" className="text-white hover:bg-slate-700">
                      Both
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Products Grid */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((sku) => {
            const StorageIcon = storageIcons[sku.storage_requirement];
            const MarketIcon = marketTypeIcons[sku.market_type];

            return (
              <Card
                key={sku.sku_id}
                className="group border-slate-800/50 bg-slate-900/50 transition-all hover:border-cyan-500/30 hover:shadow-lg hover:shadow-cyan-500/5"
              >
                <CardContent className="p-5">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <p className="font-mono text-xs text-cyan-400">{sku.sku_code}</p>
                      <h3 className="mt-1 font-semibold text-white">{sku.product_name}</h3>
                    </div>
                    <Badge variant="outline" className={categoryColors[sku.product_category]}>
                      {sku.product_category}
                    </Badge>
                  </div>

                  <div className="mt-4 grid grid-cols-2 gap-3">
                    <div className="rounded-lg bg-slate-800/50 p-2">
                      <div className="flex items-center gap-2">
                        <StorageIcon className="h-4 w-4 text-slate-400" />
                        <span className="text-xs text-slate-400">{sku.storage_requirement}</span>
                      </div>
                    </div>
                    <div className="rounded-lg bg-slate-800/50 p-2">
                      <div className="flex items-center gap-2">
                        <MarketIcon className="h-4 w-4 text-slate-400" />
                        <span className="text-xs text-slate-400">{sku.market_type}</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-slate-800 pt-4">
                    <div className="flex items-center gap-4 text-xs">
                      <span className="text-slate-500">
                        Pack: <span className="text-white">{sku.pack_size}</span>
                      </span>
                      <span className="text-slate-500">
                        Grade: <span className="text-white">{sku.product_grade}</span>
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      {sku.export_ready ? (
                        <div className="flex items-center gap-1 rounded bg-emerald-500/20 px-2 py-0.5 text-xs text-emerald-400">
                          <Check className="h-3 w-3" />
                          Export
                        </div>
                      ) : (
                        <div className="flex items-center gap-1 rounded bg-slate-500/20 px-2 py-0.5 text-xs text-slate-400">
                          <X className="h-3 w-3" />
                          N/A
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="mt-4 flex items-center gap-2 opacity-0 transition-opacity group-hover:opacity-100">
                    <Button variant="outline" size="sm" className="flex-1 border-slate-700 bg-slate-800 text-white">
                      <Eye className="mr-1 h-3 w-3" />
                      View
                    </Button>
                    <Button variant="outline" size="sm" className="flex-1 border-slate-700 bg-slate-800 text-white">
                      <Edit className="mr-1 h-3 w-3" />
                      Edit
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between">
          <p className="text-sm text-slate-400">
            Showing {filteredProducts.length} of {mockSKUs.length} products
          </p>
        </div>
      </div>
    </MainLayout>
  );
}
