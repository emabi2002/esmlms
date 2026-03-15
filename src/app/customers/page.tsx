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
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import {
  Users,
  Plus,
  Search,
  Filter,
  MoreHorizontal,
  Eye,
  Edit,
  Trash2,
  Download,
  Mail,
  Phone,
  MapPin,
  Globe,
  Building2,
  FileText,
} from "lucide-react";
import { mockCustomers } from "@/lib/mock-data";
import type { Customer, CustomerType, CustomerStatus } from "@/lib/types";

const customerTypes: CustomerType[] = [
  "Domestic Buyer",
  "Export Buyer",
  "Distributor",
  "Retail Partner",
  "Institutional Buyer",
  "Resource Operator Buyer",
  "Broker",
  "Consolidator",
  "Government Buyer",
];

const statusColors: Record<CustomerStatus, string> = {
  Active: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
  Inactive: "bg-slate-500/20 text-slate-400 border-slate-500/30",
  Pending: "bg-amber-500/20 text-amber-400 border-amber-500/30",
  Suspended: "bg-red-500/20 text-red-400 border-red-500/30",
};

const typeColors: Record<string, string> = {
  "Export Buyer": "bg-cyan-500/20 text-cyan-400 border-cyan-500/30",
  "Domestic Buyer": "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
  Distributor: "bg-purple-500/20 text-purple-400 border-purple-500/30",
  "Retail Partner": "bg-amber-500/20 text-amber-400 border-amber-500/30",
  default: "bg-slate-500/20 text-slate-400 border-slate-500/30",
};

function CustomerDetailDialog({ customer }: { customer: Customer }) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400 hover:text-white">
          <Eye className="h-4 w-4" />
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl border-slate-700 bg-slate-900">
        <DialogHeader>
          <DialogTitle className="text-xl text-white">{customer.customer_name}</DialogTitle>
          <DialogDescription className="text-slate-400">
            Customer Code: {customer.customer_code}
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-6 py-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <div>
                <Label className="text-xs text-slate-500">Customer Type</Label>
                <p className="text-sm text-white">{customer.customer_type}</p>
              </div>
              <div>
                <Label className="text-xs text-slate-500">Contact Person</Label>
                <p className="text-sm text-white">{customer.contact_person}</p>
              </div>
              <div>
                <Label className="text-xs text-slate-500">Email</Label>
                <p className="text-sm text-cyan-400">{customer.email}</p>
              </div>
              <div>
                <Label className="text-xs text-slate-500">Phone</Label>
                <p className="text-sm text-white">{customer.phone}</p>
              </div>
            </div>
            <div className="space-y-4">
              <div>
                <Label className="text-xs text-slate-500">Location</Label>
                <p className="text-sm text-white">{customer.city}, {customer.country}</p>
              </div>
              <div>
                <Label className="text-xs text-slate-500">Address</Label>
                <p className="text-sm text-white">{customer.address}</p>
              </div>
              <div>
                <Label className="text-xs text-slate-500">Preferred Currency</Label>
                <p className="text-sm text-white">{customer.preferred_currency}</p>
              </div>
              <div>
                <Label className="text-xs text-slate-500">Incoterm Preference</Label>
                <p className="text-sm text-white">{customer.incoterm_preference}</p>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4 rounded-lg bg-slate-800/50 p-4">
            <div className="text-center">
              <p className="text-2xl font-bold text-cyan-400">
                ${customer.credit_limit?.toLocaleString() || "N/A"}
              </p>
              <p className="text-xs text-slate-500">Credit Limit</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-emerald-400">
                {customer.payment_terms || "N/A"}
              </p>
              <p className="text-xs text-slate-500">Payment Terms</p>
            </div>
            <div className="text-center">
              <Badge variant="outline" className={statusColors[customer.status]}>
                {customer.status}
              </Badge>
              <p className="mt-1 text-xs text-slate-500">Status</p>
            </div>
          </div>
        </div>
        <DialogFooter className="gap-2">
          <Button variant="outline" className="border-slate-700 bg-slate-800 text-slate-300">
            <Mail className="mr-2 h-4 w-4" />
            Send Email
          </Button>
          <Button className="bg-cyan-600 hover:bg-cyan-500">
            <Edit className="mr-2 h-4 w-4" />
            Edit Customer
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export default function CustomersPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterType, setFilterType] = useState<string>("all");
  const [filterStatus, setFilterStatus] = useState<string>("all");

  const filteredCustomers = mockCustomers.filter((customer) => {
    const matchesSearch =
      customer.customer_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      customer.customer_code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      customer.country.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesType = filterType === "all" || customer.customer_type === filterType;
    const matchesStatus = filterStatus === "all" || customer.status === filterStatus;

    return matchesSearch && matchesType && matchesStatus;
  });

  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white">Customer Registry</h1>
            <p className="mt-1 text-sm text-slate-400">
              Manage domestic and export buyers, distributors, and market partners
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" className="border-slate-700 bg-slate-800/50 text-slate-300 hover:bg-slate-700">
              <Download className="mr-2 h-4 w-4" />
              Export
            </Button>
            <Button className="bg-gradient-to-r from-cyan-600 to-teal-600 text-white hover:from-cyan-500 hover:to-teal-500">
              <Plus className="mr-2 h-4 w-4" />
              Add Customer
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid gap-4 md:grid-cols-4">
          <Card className="border-slate-800/50 bg-slate-900/50">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-cyan-500/20 p-2">
                  <Users className="h-5 w-5 text-cyan-400" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-white">{mockCustomers.length}</p>
                  <p className="text-xs text-slate-400">Total Customers</p>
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
                    {mockCustomers.filter((c) => c.customer_type === "Export Buyer").length}
                  </p>
                  <p className="text-xs text-slate-400">Export Buyers</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="border-slate-800/50 bg-slate-900/50">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-purple-500/20 p-2">
                  <Building2 className="h-5 w-5 text-purple-400" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-white">
                    {mockCustomers.filter((c) => c.customer_type === "Distributor").length}
                  </p>
                  <p className="text-xs text-slate-400">Distributors</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="border-slate-800/50 bg-slate-900/50">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-amber-500/20 p-2">
                  <FileText className="h-5 w-5 text-amber-400" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-white">
                    {new Set(mockCustomers.map((c) => c.country)).size}
                  </p>
                  <p className="text-xs text-slate-400">Countries</p>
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
                  placeholder="Search customers..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="border-slate-700 bg-slate-800 pl-10 text-white placeholder:text-slate-500"
                />
              </div>
              <div className="flex items-center gap-3">
                <Select value={filterType} onValueChange={setFilterType}>
                  <SelectTrigger className="w-[180px] border-slate-700 bg-slate-800 text-white">
                    <SelectValue placeholder="Customer Type" />
                  </SelectTrigger>
                  <SelectContent className="border-slate-700 bg-slate-800">
                    <SelectItem value="all" className="text-white hover:bg-slate-700">
                      All Types
                    </SelectItem>
                    {customerTypes.map((type) => (
                      <SelectItem key={type} value={type} className="text-white hover:bg-slate-700">
                        {type}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Select value={filterStatus} onValueChange={setFilterStatus}>
                  <SelectTrigger className="w-[140px] border-slate-700 bg-slate-800 text-white">
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent className="border-slate-700 bg-slate-800">
                    <SelectItem value="all" className="text-white hover:bg-slate-700">
                      All Status
                    </SelectItem>
                    <SelectItem value="Active" className="text-white hover:bg-slate-700">
                      Active
                    </SelectItem>
                    <SelectItem value="Inactive" className="text-white hover:bg-slate-700">
                      Inactive
                    </SelectItem>
                    <SelectItem value="Pending" className="text-white hover:bg-slate-700">
                      Pending
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Data Table */}
        <Card className="border-slate-800/50 bg-slate-900/50">
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow className="border-slate-800 hover:bg-transparent">
                  <TableHead className="text-slate-400">Customer Code</TableHead>
                  <TableHead className="text-slate-400">Customer Name</TableHead>
                  <TableHead className="text-slate-400">Type</TableHead>
                  <TableHead className="text-slate-400">Country</TableHead>
                  <TableHead className="text-slate-400">Contact</TableHead>
                  <TableHead className="text-slate-400">Status</TableHead>
                  <TableHead className="text-right text-slate-400">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredCustomers.map((customer) => (
                  <TableRow
                    key={customer.customer_id}
                    className="border-slate-800 transition-colors hover:bg-slate-800/50"
                  >
                    <TableCell className="font-mono text-sm text-cyan-400">
                      {customer.customer_code}
                    </TableCell>
                    <TableCell>
                      <div>
                        <p className="font-medium text-white">{customer.customer_name}</p>
                        <p className="text-xs text-slate-500">{customer.city}</p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant="outline"
                        className={typeColors[customer.customer_type] || typeColors.default}
                      >
                        {customer.customer_type}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <MapPin className="h-3.5 w-3.5 text-slate-500" />
                        <span className="text-white">{customer.country}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <p className="text-sm text-white">{customer.contact_person}</p>
                        <p className="text-xs text-slate-500">{customer.email}</p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className={statusColors[customer.status]}>
                        {customer.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-1">
                        <CustomerDetailDialog customer={customer} />
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-slate-400 hover:text-white"
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 text-slate-400 hover:text-white"
                            >
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent
                            align="end"
                            className="border-slate-700 bg-slate-800"
                          >
                            <DropdownMenuItem className="text-slate-300 hover:bg-slate-700">
                              <Mail className="mr-2 h-4 w-4" />
                              Send Email
                            </DropdownMenuItem>
                            <DropdownMenuItem className="text-slate-300 hover:bg-slate-700">
                              <FileText className="mr-2 h-4 w-4" />
                              View Orders
                            </DropdownMenuItem>
                            <DropdownMenuItem className="text-red-400 hover:bg-red-500/10">
                              <Trash2 className="mr-2 h-4 w-4" />
                              Delete
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Pagination */}
        <div className="flex items-center justify-between">
          <p className="text-sm text-slate-400">
            Showing {filteredCustomers.length} of {mockCustomers.length} customers
          </p>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              disabled
              className="border-slate-700 bg-slate-800 text-slate-400"
            >
              Previous
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="border-slate-700 bg-slate-800 text-white hover:bg-slate-700"
            >
              1
            </Button>
            <Button
              variant="outline"
              size="sm"
              disabled
              className="border-slate-700 bg-slate-800 text-slate-400"
            >
              Next
            </Button>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
