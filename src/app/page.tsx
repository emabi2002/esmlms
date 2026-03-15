"use client";

import { MainLayout } from "@/components/layout/main-layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  TrendingUp,
  TrendingDown,
  Ship,
  ShoppingCart,
  Users,
  Package,
  Globe,
  DollarSign,
  FileText,
  AlertTriangle,
  Target,
  ArrowRight,
  BarChart3,
  Anchor,
  Clock,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  Area,
  AreaChart,
} from "recharts";
import { mockSalesAnalytics, mockExportAnalytics, mockSalesOrders, mockShipments, mockOpportunities } from "@/lib/mock-data";

const salesTrendData = mockSalesAnalytics.monthly_trend;

const exportByCountryData = mockSalesAnalytics.export_by_country.slice(0, 6);

const COLORS = ["#06b6d4", "#10b981", "#f59e0b", "#8b5cf6", "#ef4444", "#ec4899"];

const shippingModeData = mockExportAnalytics.export_by_mode;

interface KPICardProps {
  title: string;
  value: string | number;
  change?: number;
  changeLabel?: string;
  icon: React.ComponentType<{ className?: string }>;
  trend?: "up" | "down" | "neutral";
  color?: string;
}

function KPICard({ title, value, change, changeLabel, icon: Icon, trend, color = "cyan" }: KPICardProps) {
  const colorClasses = {
    cyan: "from-cyan-500/20 to-cyan-500/5 border-cyan-500/30",
    emerald: "from-emerald-500/20 to-emerald-500/5 border-emerald-500/30",
    amber: "from-amber-500/20 to-amber-500/5 border-amber-500/30",
    purple: "from-purple-500/20 to-purple-500/5 border-purple-500/30",
  };

  const iconColorClasses = {
    cyan: "bg-cyan-500/20 text-cyan-400",
    emerald: "bg-emerald-500/20 text-emerald-400",
    amber: "bg-amber-500/20 text-amber-400",
    purple: "bg-purple-500/20 text-purple-400",
  };

  return (
    <Card className={`border bg-gradient-to-br ${colorClasses[color as keyof typeof colorClasses]} backdrop-blur-sm`}>
      <CardContent className="p-5">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-slate-400">{title}</p>
            <p className="mt-2 text-2xl font-bold text-white">{value}</p>
            {change !== undefined && (
              <div className="mt-2 flex items-center gap-1.5">
                {trend === "up" ? (
                  <TrendingUp className="h-3.5 w-3.5 text-emerald-400" />
                ) : trend === "down" ? (
                  <TrendingDown className="h-3.5 w-3.5 text-red-400" />
                ) : null}
                <span
                  className={`text-xs font-medium ${
                    trend === "up" ? "text-emerald-400" : trend === "down" ? "text-red-400" : "text-slate-400"
                  }`}
                >
                  {change > 0 ? "+" : ""}{change}%
                </span>
                <span className="text-xs text-slate-500">{changeLabel}</span>
              </div>
            )}
          </div>
          <div className={`rounded-xl p-3 ${iconColorClasses[color as keyof typeof iconColorClasses]}`}>
            <Icon className="h-5 w-5" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function RecentOrdersCard() {
  const recentOrders = mockSalesOrders.slice(0, 5);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Shipped":
      case "Delivered":
        return "bg-emerald-500/20 text-emerald-400 border-emerald-500/30";
      case "Confirmed":
      case "Fully Allocated":
        return "bg-cyan-500/20 text-cyan-400 border-cyan-500/30";
      case "Partially Allocated":
        return "bg-amber-500/20 text-amber-400 border-amber-500/30";
      default:
        return "bg-slate-500/20 text-slate-400 border-slate-500/30";
    }
  };

  return (
    <Card className="border-slate-800/50 bg-slate-900/50 backdrop-blur-sm">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <div>
          <CardTitle className="text-lg font-semibold text-white">Recent Sales Orders</CardTitle>
          <CardDescription className="text-slate-400">Latest commercial orders</CardDescription>
        </div>
        <Button variant="ghost" size="sm" className="text-cyan-400 hover:text-cyan-300">
          View All <ArrowRight className="ml-1 h-4 w-4" />
        </Button>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {recentOrders.map((order) => (
            <div
              key={order.sales_order_id}
              className="flex items-center justify-between rounded-lg border border-slate-800/50 bg-slate-800/30 p-3 transition-colors hover:border-slate-700/50"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-700/50">
                  <ShoppingCart className="h-4 w-4 text-slate-300" />
                </div>
                <div>
                  <p className="text-sm font-medium text-white">{order.sales_order_number}</p>
                  <p className="text-xs text-slate-400">{order.customer_name}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="text-right">
                  <p className="text-sm font-semibold text-white tabular-nums">
                    {order.currency} {order.total_value.toLocaleString()}
                  </p>
                  <p className="text-xs text-slate-500">{order.market_type}</p>
                </div>
                <Badge variant="outline" className={`text-[10px] ${getStatusColor(order.status)}`}>
                  {order.status}
                </Badge>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

function ShipmentsCard() {
  const activeShipments = mockShipments.filter((s) => s.status !== "Delivered" && s.status !== "Cancelled");

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Loading":
        return <Package className="h-4 w-4" />;
      case "In Transit":
        return <Ship className="h-4 w-4" />;
      case "Planning":
        return <Clock className="h-4 w-4" />;
      default:
        return <Anchor className="h-4 w-4" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Loading":
        return "text-amber-400 bg-amber-500/20";
      case "In Transit":
        return "text-cyan-400 bg-cyan-500/20";
      case "Planning":
        return "text-purple-400 bg-purple-500/20";
      default:
        return "text-slate-400 bg-slate-500/20";
    }
  };

  return (
    <Card className="border-slate-800/50 bg-slate-900/50 backdrop-blur-sm">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <div>
          <CardTitle className="text-lg font-semibold text-white">Active Shipments</CardTitle>
          <CardDescription className="text-slate-400">Export shipments in progress</CardDescription>
        </div>
        <Button variant="ghost" size="sm" className="text-cyan-400 hover:text-cyan-300">
          View All <ArrowRight className="ml-1 h-4 w-4" />
        </Button>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {activeShipments.map((shipment) => (
            <div
              key={shipment.shipment_id}
              className="rounded-lg border border-slate-800/50 bg-slate-800/30 p-3"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`rounded-lg p-2 ${getStatusColor(shipment.status)}`}>
                    {getStatusIcon(shipment.status)}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white">{shipment.shipment_number}</p>
                    <p className="text-xs text-slate-400">{shipment.customer_name}</p>
                  </div>
                </div>
                <Badge variant="outline" className="border-slate-700 text-slate-300">
                  {shipment.status}
                </Badge>
              </div>
              <div className="mt-3 flex items-center justify-between text-xs">
                <div className="flex items-center gap-4">
                  <span className="text-slate-500">
                    <span className="text-slate-300">{shipment.origin_site_name}</span> → {shipment.destination_port_or_location}
                  </span>
                </div>
                <span className="text-slate-400">{shipment.shipping_mode}</span>
              </div>
              {shipment.containers.length > 0 && (
                <div className="mt-2 flex items-center gap-2">
                  <Anchor className="h-3 w-3 text-slate-500" />
                  <span className="text-xs text-slate-500">
                    {shipment.containers.length} container{shipment.containers.length > 1 ? "s" : ""}
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

function OpportunitiesCard() {
  const activeOpps = mockOpportunities.filter((o) => o.status === "Active").slice(0, 4);

  const getStageColor = (stage: string) => {
    switch (stage) {
      case "Negotiation":
      case "Contract Drafting":
        return "bg-emerald-500/20 text-emerald-400";
      case "Sample Sent":
        return "bg-cyan-500/20 text-cyan-400";
      case "Qualification":
      case "Contacted":
        return "bg-amber-500/20 text-amber-400";
      default:
        return "bg-slate-500/20 text-slate-400";
    }
  };

  return (
    <Card className="border-slate-800/50 bg-slate-900/50 backdrop-blur-sm">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <div>
          <CardTitle className="text-lg font-semibold text-white">Market Pipeline</CardTitle>
          <CardDescription className="text-slate-400">Active opportunities</CardDescription>
        </div>
        <Button variant="ghost" size="sm" className="text-cyan-400 hover:text-cyan-300">
          View All <ArrowRight className="ml-1 h-4 w-4" />
        </Button>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {activeOpps.map((opp) => (
            <div
              key={opp.opportunity_id}
              className="rounded-lg border border-slate-800/50 bg-slate-800/30 p-3"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-white">{opp.market_name}</p>
                  <p className="text-xs text-slate-400">{opp.country} - {opp.product_category}</p>
                </div>
                <Badge variant="outline" className={`text-[10px] ${getStageColor(opp.stage)}`}>
                  {opp.stage}
                </Badge>
              </div>
              <div className="mt-2 flex items-center justify-between">
                <span className="text-xs text-slate-500">Est. Value</span>
                <span className="text-sm font-semibold text-cyan-400">
                  {opp.currency} {opp.estimated_value.toLocaleString()}
                </span>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

export default function Dashboard() {
  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white">Executive Dashboard</h1>
            <p className="mt-1 text-sm text-slate-400">
              Kikori Basin Export Hub - Commercial Operations Overview
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" className="border-slate-700 bg-slate-800/50 text-slate-300 hover:bg-slate-700 hover:text-white">
              <FileText className="mr-2 h-4 w-4" />
              Export Report
            </Button>
            <Button className="bg-gradient-to-r from-cyan-600 to-teal-600 text-white hover:from-cyan-500 hover:to-teal-500">
              <ShoppingCart className="mr-2 h-4 w-4" />
              New Order
            </Button>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <KPICard
            title="Total Sales Value"
            value={`$${(mockSalesAnalytics.total_sales_value / 1000000).toFixed(2)}M`}
            change={12.5}
            changeLabel="vs last month"
            icon={DollarSign}
            trend="up"
            color="cyan"
          />
          <KPICard
            title="Export Value"
            value={`$${(mockSalesAnalytics.export_value / 1000000).toFixed(2)}M`}
            change={15.2}
            changeLabel="vs last month"
            icon={Globe}
            trend="up"
            color="emerald"
          />
          <KPICard
            title="Active Orders"
            value={mockSalesAnalytics.orders_pending}
            change={-8}
            changeLabel="vs last week"
            icon={ShoppingCart}
            trend="down"
            color="amber"
          />
          <KPICard
            title="Pipeline Value"
            value={`$${(3850000 / 1000000).toFixed(2)}M`}
            change={22.8}
            changeLabel="new opportunities"
            icon={Target}
            trend="up"
            color="purple"
          />
        </div>

        {/* Charts Row */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Sales Trend */}
          <Card className="border-slate-800/50 bg-slate-900/50 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-white">Sales Trend</CardTitle>
              <CardDescription className="text-slate-400">Domestic vs Export sales (6 months)</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={salesTrendData}>
                    <defs>
                      <linearGradient id="exportGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
                      </linearGradient>
                      <linearGradient id="domesticGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                    <XAxis dataKey="month" stroke="#64748b" fontSize={11} tickLine={false} />
                    <YAxis stroke="#64748b" fontSize={11} tickLine={false} tickFormatter={(v) => `$${v / 1000}k`} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#1e293b",
                        border: "1px solid #334155",
                        borderRadius: "8px",
                        color: "#fff",
                      }}
                      formatter={(value) => [`${Number(value).toLocaleString()}`, ""]}
                    />
                    <Area type="monotone" dataKey="export" stroke="#06b6d4" strokeWidth={2} fill="url(#exportGradient)" name="Export" />
                    <Area type="monotone" dataKey="domestic" stroke="#10b981" strokeWidth={2} fill="url(#domesticGradient)" name="Domestic" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Export by Country */}
          <Card className="border-slate-800/50 bg-slate-900/50 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-white">Export by Country</CardTitle>
              <CardDescription className="text-slate-400">Revenue distribution by destination</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={exportByCountryData} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" stroke="#334155" horizontal={false} />
                    <XAxis type="number" stroke="#64748b" fontSize={11} tickLine={false} tickFormatter={(v) => `$${v / 1000}k`} />
                    <YAxis type="category" dataKey="country" stroke="#64748b" fontSize={11} tickLine={false} width={90} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#1e293b",
                        border: "1px solid #334155",
                        borderRadius: "8px",
                        color: "#fff",
                      }}
                      formatter={(value) => [`${Number(value).toLocaleString()}`, "Value"]}
                    />
                    <Bar dataKey="value" fill="#06b6d4" radius={[0, 4, 4, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Second Row - Performance & Activity */}
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Shipping Mode Distribution */}
          <Card className="border-slate-800/50 bg-slate-900/50 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-white">Shipping Modes</CardTitle>
              <CardDescription className="text-slate-400">Distribution by transport type</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-52">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={shippingModeData}
                      cx="50%"
                      cy="50%"
                      innerRadius={50}
                      outerRadius={80}
                      paddingAngle={2}
                      dataKey="count"
                      nameKey="mode"
                    >
                      {shippingModeData.map((_, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#1e293b",
                        border: "1px solid #334155",
                        borderRadius: "8px",
                        color: "#fff",
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-2">
                {shippingModeData.map((item, index) => (
                  <div key={item.mode} className="flex items-center gap-2">
                    <div className="h-3 w-3 rounded-full" style={{ backgroundColor: COLORS[index] }} />
                    <span className="text-xs text-slate-400">{item.mode}: {item.count}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Export Performance */}
          <Card className="border-slate-800/50 bg-slate-900/50 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-white">Export Performance</CardTitle>
              <CardDescription className="text-slate-400">Key metrics overview</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <div className="mb-2 flex items-center justify-between text-sm">
                  <span className="text-slate-400">On-Time Delivery Rate</span>
                  <span className="font-semibold text-emerald-400">{mockExportAnalytics.on_time_rate}%</span>
                </div>
                <Progress value={mockExportAnalytics.on_time_rate} className="h-2 bg-slate-700" />
              </div>
              <div>
                <div className="mb-2 flex items-center justify-between text-sm">
                  <span className="text-slate-400">Document Compliance</span>
                  <span className="font-semibold text-cyan-400">88%</span>
                </div>
                <Progress value={88} className="h-2 bg-slate-700" />
              </div>
              <div>
                <div className="mb-2 flex items-center justify-between text-sm">
                  <span className="text-slate-400">Container Utilization</span>
                  <span className="font-semibold text-amber-400">76%</span>
                </div>
                <Progress value={76} className="h-2 bg-slate-700" />
              </div>
              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="rounded-lg bg-slate-800/50 p-3 text-center">
                  <p className="text-2xl font-bold text-white">{mockExportAnalytics.shipments_in_transit}</p>
                  <p className="text-xs text-slate-400">In Transit</p>
                </div>
                <div className="rounded-lg bg-slate-800/50 p-3 text-center">
                  <p className="text-2xl font-bold text-white">{mockExportAnalytics.containers_used}</p>
                  <p className="text-xs text-slate-400">Containers</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Alerts & Actions */}
          <Card className="border-slate-800/50 bg-slate-900/50 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-white">Alerts & Actions</CardTitle>
              <CardDescription className="text-slate-400">Items requiring attention</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center gap-3 rounded-lg border border-amber-500/30 bg-amber-500/10 p-3">
                <AlertTriangle className="h-5 w-5 text-amber-400" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-amber-300">8 Documents Pending</p>
                  <p className="text-xs text-amber-400/70">Export docs need attention</p>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-lg border border-cyan-500/30 bg-cyan-500/10 p-3">
                <Ship className="h-5 w-5 text-cyan-400" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-cyan-300">5 Shipments Planned</p>
                  <p className="text-xs text-cyan-400/70">Ready for dispatch this week</p>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-lg border border-purple-500/30 bg-purple-500/10 p-3">
                <Target className="h-5 w-5 text-purple-400" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-purple-300">3 Quotations Expiring</p>
                  <p className="text-xs text-purple-400/70">Follow-up required</p>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-lg border border-red-500/30 bg-red-500/10 p-3">
                <AlertTriangle className="h-5 w-5 text-red-400" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-red-300">2 Claims Open</p>
                  <p className="text-xs text-red-400/70">Under investigation</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Activity Cards Row */}
        <div className="grid gap-6 lg:grid-cols-3">
          <RecentOrdersCard />
          <ShipmentsCard />
          <OpportunitiesCard />
        </div>

        {/* Top Products & Customers */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Top Products */}
          <Card className="border-slate-800/50 bg-slate-900/50 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-white">Top Products</CardTitle>
              <CardDescription className="text-slate-400">By revenue contribution</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {mockSalesAnalytics.top_products.map((product, index) => (
                  <div key={product.sku_code} className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-800 text-sm font-bold text-slate-300">
                      {index + 1}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-white">{product.product_name}</p>
                      <p className="text-xs text-slate-500">{product.sku_code}</p>
                    </div>
                    <p className="text-sm font-semibold text-cyan-400">${product.value.toLocaleString()}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Top Customers */}
          <Card className="border-slate-800/50 bg-slate-900/50 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-white">Top Customers</CardTitle>
              <CardDescription className="text-slate-400">By purchase value</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {mockSalesAnalytics.top_customers.map((customer, index) => (
                  <div key={customer.customer_name} className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-800 text-sm font-bold text-slate-300">
                      {index + 1}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-white">{customer.customer_name}</p>
                    </div>
                    <p className="text-sm font-semibold text-emerald-400">${customer.value.toLocaleString()}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </MainLayout>
  );
}
