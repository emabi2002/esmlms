// ============================================
// ESMLMS - Export, Sales and Market Linkage Management System
// Complete Type Definitions
// ============================================

// ============================================
// Module 1: Customer, Buyer and Market Registry
// ============================================

export type CustomerType =
  | 'Domestic Buyer'
  | 'Export Buyer'
  | 'Distributor'
  | 'Retail Partner'
  | 'Institutional Buyer'
  | 'Resource Operator Buyer'
  | 'Broker'
  | 'Consolidator'
  | 'Government Buyer';

export type CustomerStatus = 'Active' | 'Inactive' | 'Pending' | 'Suspended';

export interface Customer {
  customer_id: string;
  customer_code: string;
  customer_name: string;
  customer_type: CustomerType;
  country: string;
  city: string;
  contact_person: string;
  phone: string;
  email: string;
  address: string;
  preferred_currency: string;
  incoterm_preference: string;
  status: CustomerStatus;
  credit_limit?: number;
  payment_terms?: string;
  created_at: string;
}

// ============================================
// Module 2: Product Commercial Catalog & SKU
// ============================================

export type ProductCategory =
  | 'Cocoa Products'
  | 'Seafood'
  | 'Agricultural Produce'
  | 'Timber Products'
  | 'Processed Goods'
  | 'Frozen Goods'
  | 'Chilled Goods'
  | 'Dry Goods';

export type MarketType = 'Domestic' | 'Export' | 'Both';

export type StorageRequirement = 'Ambient' | 'Chilled' | 'Frozen' | 'Controlled Humidity';

export interface SKU {
  sku_id: string;
  sku_code: string;
  product_name: string;
  product_category: ProductCategory;
  market_type: MarketType;
  pack_size: string;
  unit_of_measure: string;
  product_grade: string;
  storage_requirement: StorageRequirement;
  export_ready: boolean;
  shelf_life_days?: number;
  status: 'Active' | 'Inactive' | 'Discontinued';
}

// ============================================
// Module 3: Price List & Commodity Pricing
// ============================================

export type PricingBasis =
  | 'Fixed Price'
  | 'Contract Price'
  | 'Spot Price'
  | 'Commodity Linked'
  | 'Seasonal Price'
  | 'Negotiated Price';

export interface PriceList {
  price_list_id: string;
  price_list_name: string;
  market_type: MarketType;
  currency: string;
  effective_from: string;
  effective_to: string;
  status: 'Active' | 'Inactive' | 'Draft';
}

export interface PriceListLine {
  price_line_id: string;
  price_list_id: string;
  sku_id: string;
  unit_price: number;
  minimum_order_quantity: number;
  discount_allowed: number;
  pricing_basis: PricingBasis;
  remarks?: string;
}

// ============================================
// Module 4: Quotations & Commercial Offers
// ============================================

export type QuotationStatus =
  | 'Draft'
  | 'Sent'
  | 'Under Negotiation'
  | 'Accepted'
  | 'Rejected'
  | 'Expired';

export interface Quotation {
  quotation_id: string;
  quotation_number: string;
  quotation_date: string;
  customer_id: string;
  customer_name?: string;
  valid_until: string;
  currency: string;
  incoterm: string;
  delivery_term: string;
  status: QuotationStatus;
  prepared_by: string;
  total_value: number;
  lines: QuotationLine[];
}

export interface QuotationLine {
  quotation_line_id: string;
  quotation_id: string;
  sku_id: string;
  sku_code?: string;
  product_name?: string;
  quantity: number;
  unit_price: number;
  line_total: number;
  estimated_delivery_date?: string;
  remarks?: string;
}

// ============================================
// Module 5: Sales Orders & Customer Contracts
// ============================================

export type SalesOrderStatus =
  | 'Draft'
  | 'Confirmed'
  | 'Partially Allocated'
  | 'Fully Allocated'
  | 'In Progress'
  | 'Shipped'
  | 'Delivered'
  | 'Cancelled';

export type DeliveryStatus = 'Pending' | 'Partial' | 'Complete';

export interface SalesOrder {
  sales_order_id: string;
  sales_order_number: string;
  customer_id: string;
  customer_name?: string;
  order_date: string;
  market_type: MarketType;
  currency: string;
  incoterm: string;
  delivery_location: string;
  requested_ship_date: string;
  status: SalesOrderStatus;
  reference_contract_id?: string;
  total_value: number;
  lines: SalesOrderLine[];
}

export interface SalesOrderLine {
  sales_order_line_id: string;
  sales_order_id: string;
  sku_id: string;
  sku_code?: string;
  product_name?: string;
  ordered_quantity: number;
  allocated_quantity: number;
  unit_price: number;
  line_total: number;
  delivery_status: DeliveryStatus;
  remarks?: string;
}

export type ContractType =
  | 'Supply Agreement'
  | 'Export Contract'
  | 'Distributor Agreement'
  | 'Seasonal Purchase Contract'
  | 'Framework Agreement'
  | 'Operator Supply Agreement';

export type ContractStatus = 'Draft' | 'Active' | 'Expired' | 'Terminated' | 'Under Review';

export interface CustomerContract {
  contract_id: string;
  contract_number: string;
  customer_id: string;
  customer_name?: string;
  contract_type: ContractType;
  start_date: string;
  end_date: string;
  contract_value: number;
  currency: string;
  volume_commitment: number;
  volume_unit: string;
  status: ContractStatus;
}

// ============================================
// Module 6: Market Linkage & Opportunities
// ============================================

export type OpportunityStage =
  | 'Lead Identified'
  | 'Contacted'
  | 'Qualification'
  | 'Sample Sent'
  | 'Negotiation'
  | 'Contract Drafting'
  | 'Won'
  | 'Lost'
  | 'Dormant';

export type EngagementType =
  | 'Call'
  | 'Meeting'
  | 'Email'
  | 'Sample Dispatch'
  | 'Trade Fair'
  | 'Investor Referral'
  | 'Government Referral';

export interface MarketOpportunity {
  opportunity_id: string;
  opportunity_number: string;
  market_name: string;
  country: string;
  product_category: ProductCategory;
  buyer_type: CustomerType;
  opportunity_source: string;
  estimated_volume: number;
  estimated_value: number;
  currency: string;
  stage: OpportunityStage;
  owner_user_id: string;
  owner_name?: string;
  status: 'Active' | 'Closed' | 'On Hold';
  created_at: string;
}

export interface MarketEngagement {
  engagement_id: string;
  opportunity_id: string;
  engagement_date: string;
  engagement_type: EngagementType;
  summary: string;
  next_action: string;
  owner_user_id: string;
}

// ============================================
// Module 7: Allocation & Availability
// ============================================

export type AllocationStatus = 'Pending' | 'Partial' | 'Complete' | 'Released';

export interface Allocation {
  allocation_id: string;
  sales_order_id: string;
  sales_order_number?: string;
  allocation_date: string;
  allocation_status: AllocationStatus;
  allocated_by: string;
  remarks?: string;
  lines: AllocationLine[];
}

export interface AllocationLine {
  allocation_line_id: string;
  allocation_id: string;
  sku_id: string;
  sku_code?: string;
  product_name?: string;
  source_batch_number: string;
  warehouse_id: string;
  warehouse_name?: string;
  available_quantity: number;
  allocated_quantity: number;
  reserved_quantity: number;
  status: 'Available' | 'Reserved' | 'Allocated' | 'Released';
}

// ============================================
// Module 8: Shipment & Container Management
// ============================================

export type ShipmentType =
  | 'Domestic Delivery'
  | 'Export Shipment'
  | 'Sample Shipment'
  | 'Consolidated Shipment';

export type ShippingMode = 'Road' | 'River' | 'Sea' | 'Air' | 'Mixed';

export type ContainerType = 'Dry Container' | 'Reefer Container' | 'Open Top' | 'Consolidated Cargo Unit';

export type ShipmentStatus =
  | 'Planning'
  | 'Ready'
  | 'Loading'
  | 'In Transit'
  | 'At Port'
  | 'Delivered'
  | 'Cancelled';

export interface Shipment {
  shipment_id: string;
  shipment_number: string;
  shipment_type: ShipmentType;
  customer_id: string;
  customer_name?: string;
  sales_order_id: string;
  sales_order_number?: string;
  planned_ship_date: string;
  origin_site_id: string;
  origin_site_name?: string;
  destination_port_or_location: string;
  shipping_mode: ShippingMode;
  container_required: boolean;
  status: ShipmentStatus;
  containers: ContainerRecord[];
}

export interface ContainerRecord {
  container_id: string;
  shipment_id: string;
  container_number: string;
  container_type: ContainerType;
  seal_number: string;
  temperature_requirement?: string;
  loading_date?: string;
  status: 'Empty' | 'Loading' | 'Loaded' | 'Sealed' | 'In Transit' | 'Unloaded';
}

// ============================================
// Module 9: Packing List & Export Documentation
// ============================================

export type ExportDocumentType =
  | 'Commercial Invoice'
  | 'Packing List'
  | 'Certificate of Origin'
  | 'Phytosanitary Certificate'
  | 'Health Certificate'
  | 'Export Permit'
  | 'Bill of Lading Reference'
  | 'Insurance Certificate'
  | 'Inspection Certificate';

export interface PackingList {
  packing_list_id: string;
  shipment_id: string;
  packing_list_number: string;
  issue_date: string;
  prepared_by: string;
  status: 'Draft' | 'Issued' | 'Revised';
  lines: PackingListLine[];
}

export interface PackingListLine {
  packing_list_line_id: string;
  packing_list_id: string;
  sku_id: string;
  sku_code?: string;
  product_name?: string;
  batch_number: string;
  package_type: string;
  package_count: number;
  gross_weight: number;
  net_weight: number;
  remarks?: string;
}

export interface ExportDocument {
  export_doc_id: string;
  shipment_id: string;
  document_type: ExportDocumentType;
  document_number: string;
  issue_date: string;
  expiry_date?: string;
  status: 'Pending' | 'Issued' | 'Verified' | 'Expired';
  file_path?: string;
  remarks?: string;
}

// ============================================
// Module 10: Dispatch & Delivery Tracking
// ============================================

export type ProofType =
  | 'Signed POD'
  | 'Email Confirmation'
  | 'Delivery Note'
  | 'Port Receipt'
  | 'Carrier Confirmation';

export interface DispatchConfirmation {
  dispatch_confirm_id: string;
  shipment_id: string;
  shipment_number?: string;
  dispatch_date: string;
  dispatched_by: string;
  carrier_reference: string;
  status: 'Confirmed' | 'Pending' | 'Cancelled';
  remarks?: string;
}

export interface DeliveryConfirmation {
  delivery_confirm_id: string;
  shipment_id: string;
  shipment_number?: string;
  delivery_date: string;
  received_by: string;
  proof_type: ProofType;
  proof_reference: string;
  condition_on_arrival: 'Good' | 'Damaged' | 'Partial' | 'Rejected';
  status: 'Confirmed' | 'Pending' | 'Disputed';
  remarks?: string;
}

// ============================================
// Module 11: Claims, Returns & Short Shipment
// ============================================

export type ClaimType =
  | 'Short Shipment'
  | 'Quality Complaint'
  | 'Damaged Goods'
  | 'Temperature Excursion'
  | 'Wrong Product'
  | 'Documentation Issue'
  | 'Late Delivery';

export type ClaimStatus = 'Open' | 'Under Investigation' | 'Resolved' | 'Rejected' | 'Closed';

export interface Claim {
  claim_id: string;
  customer_id: string;
  customer_name?: string;
  shipment_id: string;
  shipment_number?: string;
  claim_date: string;
  claim_type: ClaimType;
  claim_amount: number;
  currency: string;
  description: string;
  status: ClaimStatus;
  resolved_by?: string;
  resolved_date?: string;
  resolution_notes?: string;
}

export type ReturnDisposition = 'Restock' | 'Dispose' | 'Resell' | 'Investigate' | 'Pending';

export interface Return {
  return_id: string;
  customer_id: string;
  customer_name?: string;
  sales_order_id: string;
  sales_order_number?: string;
  return_date: string;
  reason: string;
  quantity: number;
  sku_id: string;
  sku_code?: string;
  disposition: ReturnDisposition;
  status: 'Pending' | 'Received' | 'Processed' | 'Closed';
}

// ============================================
// Module 12: Analytics Types
// ============================================

export interface SalesAnalytics {
  total_sales_value: number;
  export_value: number;
  domestic_value: number;
  orders_pending: number;
  orders_fulfilled: number;
  avg_order_value: number;
  top_products: Array<{ sku_code: string; product_name: string; value: number }>;
  top_customers: Array<{ customer_name: string; value: number }>;
  export_by_country: Array<{ country: string; value: number }>;
  monthly_trend: Array<{ month: string; domestic: number; export: number }>;
}

export interface ExportAnalytics {
  shipments_planned: number;
  shipments_in_transit: number;
  shipments_delivered: number;
  containers_used: number;
  reefer_shipments: number;
  on_time_rate: number;
  documents_pending: number;
  export_by_mode: Array<{ mode: ShippingMode; count: number }>;
}

export interface MarketAnalytics {
  active_opportunities: number;
  pipeline_value: number;
  won_opportunities: number;
  lost_opportunities: number;
  conversion_rate: number;
  opportunities_by_stage: Array<{ stage: OpportunityStage; count: number; value: number }>;
  opportunities_by_country: Array<{ country: string; count: number }>;
}

// ============================================
// User & RBAC Types
// ============================================

export type UserRole =
  | 'System Administrator'
  | 'Commercial Manager'
  | 'Sales Officer'
  | 'Export Coordinator'
  | 'Market Development Officer'
  | 'Allocation Officer'
  | 'Documentation Officer'
  | 'Executive Viewer';

export interface User {
  user_id: string;
  username: string;
  full_name: string;
  email: string;
  role: UserRole;
  department: string;
  status: 'Active' | 'Inactive';
  avatar?: string;
}

// ============================================
// Dashboard KPI Types
// ============================================

export interface DashboardKPI {
  label: string;
  value: string | number;
  change?: number;
  changeLabel?: string;
  trend?: 'up' | 'down' | 'neutral';
}
