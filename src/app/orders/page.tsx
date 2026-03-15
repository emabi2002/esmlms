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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  ShoppingCart,
  Plus,
  Search,
  Download,
  Eye,
  Edit,
  Calendar,
  Package,
  Truck,
  Globe,
  Home,
  DollarSign,
  Clock,
  CheckCircle,
  AlertCircle,
} from "lucide-react";
import { mockSalesOrders, mockContracts } from "@/lib/mock-data";
import type { SalesOrder, SalesOrderStatus } from "@/lib/types";

const statusColors: Record<SalesOrderStatus, string> = {
  Draft: "bg-slate-500/20 text-slate-400 border-slate-500/30",
  Confirmed: "bg-cyan-500/20 text-cyan-400 border-cyan-500/30",
  "Partially Allocated": "bg-amber-500/20 text-amber-400 border-amber-500/30",
  "Fully Allocated": "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
  "In Progress": "bg-blue-500/20 text-blue-400 border-blue-500/30",
  Shipped: "bg-purple-500/20 text-purple-400 border-purple-500/30",
  Delivered: "bg-green-500/20 text-green-400 border-green-500/30",
  Cancelled: "bg-red-500/20 text-red-400 border-red-500/30",
};

const statusIcons: Record<SalesOrderStatus, React.ComponentType<{ className?: string }>> = {
  Draft: Clock,
  Confirmed: CheckCircle,
  "Partially Allocated": AlertCircle,
  "Fully Allocated": Package,
  "In Progress": Clock,
  Shipped: Truck,
  Delivered: CheckCircle,
  Cancelled: AlertCircle,
};

function OrderDetailDialog({ order }: { order: SalesOrder }) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400 hover:text-white">
          <Eye className="h-4 w-4" />
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-3xl border-slate-700 bg-slate-900">
        <DialogHeader>
          <DialogTitle className="text-xl text-white">{order.sales_order_number}</DialogTitle>
          <DialogDescription className="text-slate-400">
            {order.customer_name} - {order.market_type} Order
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-6 py-4">
          {/* Order Summary */}
          <div className="grid grid-cols-4 gap-4">
            <div className="rounded-lg bg-slate-800/50 p-3 text-center">
              <p className="text-xl font-bold text-cyan-400">
                {order.currency} {order.total_value.toLocaleString()}
              </p>
              <p className="text-xs text-slate-500">Total Value</p>
            </div>
            <div className="rounded-lg bg-slate-800/50 p-3 text-center">
              <Badge variant="outline" className={statusColors[order.status]}>
                {order.status}
              </Badge>
              <p className="mt-1 text-xs text-slate-500">Status</p>
            </div>
            <div className="rounded-lg bg-slate-800/50 p-3 text-center">
              <p className="text-sm font-medium text-white">{order.incoterm}</p>
              <p className="text-xs text-slate-500">Incoterm</p>
            </div>
            <div className="rounded-lg bg-slate-800/50 p-3 text-center">
              <p className="text-sm font-medium text-white">{order.requested_ship_date}</p>
              <p className="text-xs text-slate-500">Ship Date</p>
            </div>
          </div>

          {/* Order Lines */}
          <div>
            <h4 className="mb-3 font-semibold text-white">Order Lines</h4>
            <Table>
              <TableHeader>
                <TableRow className="border-slate-800">
                  <TableHead className="text-slate-400">SKU</TableHead>
                  <TableHead className="text-slate-400">Product</TableHead>
                  <TableHead className="text-right text-slate-400">Qty</TableHead>
                  <TableHead className="text-right text-slate-400">Allocated</TableHead>
                  <TableHead className="text-right text-slate-400">Unit Price</TableHead>
                  <TableHead className="text-right text-slate-400">Total</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {order.lines.map((line) => (
                  <TableRow key={line.sales_order_line_id} className="border-slate-800">
                    <TableCell className="font-mono text-xs text-cyan-400">{line.sku_code}</TableCell>
                    <TableCell className="text-white">{line.product_name}</TableCell>
                    <TableCell className="text-right text-white">{line.ordered_quantity.toLocaleString()}</TableCell>
                    <TableCell className="text-right">
                      <span className={line.allocated_quantity >= line.ordered_quantity ? "text-emerald-400" : "text-amber-400"}>
                        {line.allocated_quantity.toLocaleString()}
                      </span>
                    </TableCell>
                    <TableCell className="text-right text-white">{line.unit_price.toFixed(2)}</TableCell>
                    <TableCell className="text-right font-medium text-white">{line.line_total.toLocaleString()}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default function OrdersPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [filterMarket, setFilterMarket] = useState<string>("all");

  const filteredOrders = mockSalesOrders.filter((order) => {
    const matchesSearch =
      order.sales_order_number.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.customer_name?.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus = filterStatus === "all" || order.status === filterStatus;
    const matchesMarket = filterMarket === "all" || order.market_type === filterMarket;

    return matchesSearch && matchesStatus && matchesMarket;
  });

  const orderStats = {
    total: mockSalesOrders.length,
    pending: mockSalesOrders.filter((o) => ["Draft", "Confirmed", "Partially Allocated"].includes(o.status)).length,
    shipped: mockSalesOrders.filter((o) => o.status === "Shipped").length,
    totalValue: mockSalesOrders.reduce((sum, o) => sum + o.total_value, 0),
  };

  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white">Sales Orders</h1>
            <p className="mt-1 text-sm text-slate-400">
              Manage domestic and export sales orders
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" className="border-slate-700 bg-slate-800/50 text-slate-300 hover:bg-slate-700">
              <Download className="mr-2 h-4 w-4" />
              Export
            </Button>
            <Button className="bg-gradient-to-r from-cyan-600 to-teal-600 text-white hover:from-cyan-500 hover:to-teal-500">
              <Plus className="mr-2 h-4 w-4" />
              New Order
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid gap-4 md:grid-cols-4">
          <Card className="border-slate-800/50 bg-slate-900/50">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-cyan-500/20 p-2">
                  <ShoppingCart className="h-5 w-5 text-cyan-400" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-white">{orderStats.total}</p>
                  <p className="text-xs text-slate-400">Total Orders</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="border-slate-800/50 bg-slate-900/50">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-amber-500/20 p-2">
                  <Clock className="h-5 w-5 text-amber-400" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-white">{orderStats.pending}</p>
                  <p className="text-xs text-slate-400">Pending</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="border-slate-800/50 bg-slate-900/50">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-purple-500/20 p-2">
                  <Truck className="h-5 w-5 text-purple-400" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-white">{orderStats.shipped}</p>
                  <p className="text-xs text-slate-400">Shipped</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="border-slate-800/50 bg-slate-900/50">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-emerald-500/20 p-2">
                  <DollarSign className="h-5 w-5 text-emerald-400" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-white">${(orderStats.totalValue / 1000).toFixed(0)}k</p>
                  <p className="text-xs text-slate-400">Total Value</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="orders" className="space-y-4">
          <TabsList className="bg-slate-800/50">
            <TabsTrigger value="orders" className="data-[state=active]:bg-slate-700">
              Sales Orders
            </TabsTrigger>
            <TabsTrigger value="contracts" className="data-[state=active]:bg-slate-700">
              Contracts
            </TabsTrigger>
          </TabsList>

          <TabsContent value="orders" className="space-y-4">
            {/* Filters */}
            <Card className="border-slate-800/50 bg-slate-900/50">
              <CardContent className="p-4">
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                  <div className="relative flex-1 md:max-w-sm">
                    <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                    <Input
                      placeholder="Search orders..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="border-slate-700 bg-slate-800 pl-10 text-white placeholder:text-slate-500"
                    />
                  </div>
                  <div className="flex items-center gap-3">
                    <Select value={filterStatus} onValueChange={setFilterStatus}>
                      <SelectTrigger className="w-[180px] border-slate-700 bg-slate-800 text-white">
                        <SelectValue placeholder="Status" />
                      </SelectTrigger>
                      <SelectContent className="border-slate-700 bg-slate-800">
                        <SelectItem value="all" className="text-white hover:bg-slate-700">All Status</SelectItem>
                        <SelectItem value="Confirmed" className="text-white hover:bg-slate-700">Confirmed</SelectItem>
                        <SelectItem value="Partially Allocated" className="text-white hover:bg-slate-700">Partially Allocated</SelectItem>
                        <SelectItem value="Fully Allocated" className="text-white hover:bg-slate-700">Fully Allocated</SelectItem>
                        <SelectItem value="Shipped" className="text-white hover:bg-slate-700">Shipped</SelectItem>
                        <SelectItem value="Delivered" className="text-white hover:bg-slate-700">Delivered</SelectItem>
                      </SelectContent>
                    </Select>
                    <Select value={filterMarket} onValueChange={setFilterMarket}>
                      <SelectTrigger className="w-[140px] border-slate-700 bg-slate-800 text-white">
                        <SelectValue placeholder="Market" />
                      </SelectTrigger>
                      <SelectContent className="border-slate-700 bg-slate-800">
                        <SelectItem value="all" className="text-white hover:bg-slate-700">All Markets</SelectItem>
                        <SelectItem value="Export" className="text-white hover:bg-slate-700">Export</SelectItem>
                        <SelectItem value="Domestic" className="text-white hover:bg-slate-700">Domestic</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Orders Table */}
            <Card className="border-slate-800/50 bg-slate-900/50">
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow className="border-slate-800 hover:bg-transparent">
                      <TableHead className="text-slate-400">Order #</TableHead>
                      <TableHead className="text-slate-400">Customer</TableHead>
                      <TableHead className="text-slate-400">Market</TableHead>
                      <TableHead className="text-slate-400">Order Date</TableHead>
                      <TableHead className="text-slate-400">Ship Date</TableHead>
                      <TableHead className="text-right text-slate-400">Value</TableHead>
                      <TableHead className="text-slate-400">Status</TableHead>
                      <TableHead className="text-right text-slate-400">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredOrders.map((order) => {
                      const StatusIcon = statusIcons[order.status];
                      return (
                        <TableRow key={order.sales_order_id} className="border-slate-800 hover:bg-slate-800/50">
                          <TableCell className="font-mono text-sm text-cyan-400">
                            {order.sales_order_number}
                          </TableCell>
                          <TableCell>
                            <div>
                              <p className="font-medium text-white">{order.customer_name}</p>
                              <p className="text-xs text-slate-500">{order.delivery_location}</p>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              {order.market_type === "Export" ? (
                                <Globe className="h-4 w-4 text-cyan-400" />
                              ) : (
                                <Home className="h-4 w-4 text-emerald-400" />
                              )}
                              <span className="text-white">{order.market_type}</span>
                            </div>
                          </TableCell>
                          <TableCell className="text-slate-300">{order.order_date}</TableCell>
                          <TableCell className="text-slate-300">{order.requested_ship_date}</TableCell>
                          <TableCell className="text-right">
                            <p className="font-semibold text-white tabular-nums">
                              {order.currency} {order.total_value.toLocaleString()}
                            </p>
                          </TableCell>
                          <TableCell>
                            <Badge variant="outline" className={statusColors[order.status]}>
                              <StatusIcon className="mr-1 h-3 w-3" />
                              {order.status}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-right">
                            <div className="flex items-center justify-end gap-1">
                              <OrderDetailDialog order={order} />
                              <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400 hover:text-white">
                                <Edit className="h-4 w-4" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="contracts" className="space-y-4">
            <Card className="border-slate-800/50 bg-slate-900/50">
              <CardHeader>
                <CardTitle className="text-white">Customer Contracts</CardTitle>
                <CardDescription className="text-slate-400">
                  Active supply agreements and export contracts
                </CardDescription>
              </CardHeader>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow className="border-slate-800 hover:bg-transparent">
                      <TableHead className="text-slate-400">Contract #</TableHead>
                      <TableHead className="text-slate-400">Customer</TableHead>
                      <TableHead className="text-slate-400">Type</TableHead>
                      <TableHead className="text-slate-400">Period</TableHead>
                      <TableHead className="text-right text-slate-400">Value</TableHead>
                      <TableHead className="text-slate-400">Volume</TableHead>
                      <TableHead className="text-slate-400">Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {mockContracts.map((contract) => (
                      <TableRow key={contract.contract_id} className="border-slate-800 hover:bg-slate-800/50">
                        <TableCell className="font-mono text-sm text-cyan-400">
                          {contract.contract_number}
                        </TableCell>
                        <TableCell className="font-medium text-white">{contract.customer_name}</TableCell>
                        <TableCell>
                          <Badge variant="outline" className="border-slate-700 text-slate-300">
                            {contract.contract_type}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-slate-300">
                          {contract.start_date} - {contract.end_date}
                        </TableCell>
                        <TableCell className="text-right font-semibold text-white">
                          {contract.currency} {contract.contract_value.toLocaleString()}
                        </TableCell>
                        <TableCell className="text-slate-300">
                          {contract.volume_commitment.toLocaleString()} {contract.volume_unit}
                        </TableCell>
                        <TableCell>
                          <Badge
                            variant="outline"
                            className={
                              contract.status === "Active"
                                ? "bg-emerald-500/20 text-emerald-400 border-emerald-500/30"
                                : "bg-slate-500/20 text-slate-400 border-slate-500/30"
                            }
                          >
                            {contract.status}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </MainLayout>
  );
}
