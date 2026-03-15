import type {
  Customer,
  SKU,
  PriceList,
  PriceListLine,
  Quotation,
  SalesOrder,
  CustomerContract,
  MarketOpportunity,
  MarketEngagement,
  Allocation,
  Shipment,
  PackingList,
  ExportDocument,
  DispatchConfirmation,
  DeliveryConfirmation,
  Claim,
  Return,
  User,
} from './types';

// ============================================
// Users
// ============================================
export const mockUsers: User[] = [
  { user_id: 'U001', username: 'admin', full_name: 'System Administrator', email: 'admin@esmlms.com', role: 'System Administrator', department: 'IT', status: 'Active' },
  { user_id: 'U002', username: 'jsmith', full_name: 'John Smith', email: 'john.smith@esmlms.com', role: 'Commercial Manager', department: 'Sales', status: 'Active' },
  { user_id: 'U003', username: 'mwilson', full_name: 'Mary Wilson', email: 'mary.wilson@esmlms.com', role: 'Sales Officer', department: 'Sales', status: 'Active' },
  { user_id: 'U004', username: 'rkelly', full_name: 'Robert Kelly', email: 'robert.kelly@esmlms.com', role: 'Export Coordinator', department: 'Logistics', status: 'Active' },
  { user_id: 'U005', username: 'alee', full_name: 'Amanda Lee', email: 'amanda.lee@esmlms.com', role: 'Market Development Officer', department: 'Business Development', status: 'Active' },
  { user_id: 'U006', username: 'tmorgan', full_name: 'Tom Morgan', email: 'tom.morgan@esmlms.com', role: 'Allocation Officer', department: 'Operations', status: 'Active' },
  { user_id: 'U007', username: 'kbrown', full_name: 'Karen Brown', email: 'karen.brown@esmlms.com', role: 'Documentation Officer', department: 'Compliance', status: 'Active' },
  { user_id: 'U008', username: 'exec', full_name: 'Executive User', email: 'exec@esmlms.com', role: 'Executive Viewer', department: 'Executive', status: 'Active' },
];

// ============================================
// Module 1: Customers
// ============================================
export const mockCustomers: Customer[] = [
  { customer_id: 'CUST001', customer_code: 'JPN-TOK-001', customer_name: 'Tokyo Seafood Trading Co.', customer_type: 'Export Buyer', country: 'Japan', city: 'Tokyo', contact_person: 'Kenji Tanaka', phone: '+81-3-1234-5678', email: 'k.tanaka@tokyoseafood.jp', address: '1-2-3 Tsukiji, Chuo-ku, Tokyo', preferred_currency: 'USD', incoterm_preference: 'CIF', status: 'Active', credit_limit: 500000, payment_terms: 'Net 30', created_at: '2024-01-15' },
  { customer_id: 'CUST002', customer_code: 'SGP-SIN-002', customer_name: 'Singapore Commodity Imports Pte Ltd', customer_type: 'Export Buyer', country: 'Singapore', city: 'Singapore', contact_person: 'David Tan', phone: '+65-6234-5678', email: 'd.tan@sgcommodity.sg', address: '50 Raffles Place, Singapore', preferred_currency: 'USD', incoterm_preference: 'FOB', status: 'Active', credit_limit: 750000, payment_terms: 'Net 45', created_at: '2024-02-20' },
  { customer_id: 'CUST003', customer_code: 'AUS-SYD-003', customer_name: 'Australian Premium Foods', customer_type: 'Distributor', country: 'Australia', city: 'Sydney', contact_person: 'Sarah Johnson', phone: '+61-2-9876-5432', email: 's.johnson@auspremium.com.au', address: '100 Circular Quay, Sydney', preferred_currency: 'AUD', incoterm_preference: 'CIF', status: 'Active', credit_limit: 400000, payment_terms: 'Net 30', created_at: '2024-03-10' },
  { customer_id: 'CUST004', customer_code: 'CHN-SHA-004', customer_name: 'Shanghai Global Trading Corp', customer_type: 'Export Buyer', country: 'China', city: 'Shanghai', contact_person: 'Li Wei', phone: '+86-21-5678-9012', email: 'l.wei@shglobal.cn', address: '888 Nanjing Road, Shanghai', preferred_currency: 'USD', incoterm_preference: 'FOB', status: 'Active', credit_limit: 1000000, payment_terms: 'LC at Sight', created_at: '2024-01-05' },
  { customer_id: 'CUST005', customer_code: 'PNG-POM-005', customer_name: 'Port Moresby Wholesale Ltd', customer_type: 'Domestic Buyer', country: 'Papua New Guinea', city: 'Port Moresby', contact_person: 'Peter Kuman', phone: '+675-321-5678', email: 'p.kuman@pomwholesale.pg', address: 'Harbour City, Port Moresby', preferred_currency: 'PGK', incoterm_preference: 'DAP', status: 'Active', credit_limit: 150000, payment_terms: 'Net 14', created_at: '2024-04-01' },
  { customer_id: 'CUST006', customer_code: 'EUR-AMS-006', customer_name: 'Amsterdam Cocoa Trading BV', customer_type: 'Export Buyer', country: 'Netherlands', city: 'Amsterdam', contact_person: 'Hans van den Berg', phone: '+31-20-123-4567', email: 'h.vandenberg@amscoca.nl', address: 'Herengracht 500, Amsterdam', preferred_currency: 'EUR', incoterm_preference: 'CIF Rotterdam', status: 'Active', credit_limit: 2000000, payment_terms: 'Net 60', created_at: '2023-11-15' },
  { customer_id: 'CUST007', customer_code: 'MYS-KUL-007', customer_name: 'Malaysia Timber Industries Sdn Bhd', customer_type: 'Export Buyer', country: 'Malaysia', city: 'Kuala Lumpur', contact_person: 'Ahmad Razak', phone: '+60-3-2345-6789', email: 'a.razak@mytimber.my', address: 'Jalan Sultan Ismail, KL', preferred_currency: 'USD', incoterm_preference: 'FOB', status: 'Active', credit_limit: 600000, payment_terms: 'Net 30', created_at: '2024-02-01' },
  { customer_id: 'CUST008', customer_code: 'PNG-LAE-008', customer_name: 'Lae Fresh Market Corp', customer_type: 'Domestic Buyer', country: 'Papua New Guinea', city: 'Lae', contact_person: 'James Tau', phone: '+675-472-1234', email: 'j.tau@laefresh.pg', address: 'Top Town, Lae', preferred_currency: 'PGK', incoterm_preference: 'DAP', status: 'Active', credit_limit: 100000, payment_terms: 'Net 14', created_at: '2024-05-10' },
  { customer_id: 'CUST009', customer_code: 'KOR-SEO-009', customer_name: 'Seoul Premium Imports Ltd', customer_type: 'Export Buyer', country: 'South Korea', city: 'Seoul', contact_person: 'Kim Min-jun', phone: '+82-2-987-6543', email: 'k.minjun@seoulpremium.kr', address: 'Gangnam-gu, Seoul', preferred_currency: 'USD', incoterm_preference: 'CIF', status: 'Active', credit_limit: 450000, payment_terms: 'Net 30', created_at: '2024-03-25' },
  { customer_id: 'CUST010', customer_code: 'USA-NYC-010', customer_name: 'New York Gourmet Foods Inc', customer_type: 'Distributor', country: 'United States', city: 'New York', contact_person: 'Michael Roberts', phone: '+1-212-555-0123', email: 'm.roberts@nygourmet.com', address: '350 Fifth Avenue, NYC', preferred_currency: 'USD', incoterm_preference: 'CIF', status: 'Active', credit_limit: 800000, payment_terms: 'Net 45', created_at: '2024-01-20' },
];

// ============================================
// Module 2: SKUs / Products
// ============================================
export const mockSKUs: SKU[] = [
  { sku_id: 'SKU001', sku_code: 'COC-DRY-001', product_name: 'Premium Dried Cocoa Beans Grade A', product_category: 'Cocoa Products', market_type: 'Export', pack_size: '50kg', unit_of_measure: 'KG', product_grade: 'Grade A', storage_requirement: 'Ambient', export_ready: true, shelf_life_days: 365, status: 'Active' },
  { sku_id: 'SKU002', sku_code: 'COC-DRY-002', product_name: 'Standard Dried Cocoa Beans Grade B', product_category: 'Cocoa Products', market_type: 'Both', pack_size: '50kg', unit_of_measure: 'KG', product_grade: 'Grade B', storage_requirement: 'Ambient', export_ready: true, shelf_life_days: 365, status: 'Active' },
  { sku_id: 'SKU003', sku_code: 'SEA-FRZ-001', product_name: 'Frozen Prawns - Large', product_category: 'Seafood', market_type: 'Export', pack_size: '10kg', unit_of_measure: 'KG', product_grade: 'Premium', storage_requirement: 'Frozen', export_ready: true, shelf_life_days: 180, status: 'Active' },
  { sku_id: 'SKU004', sku_code: 'SEA-FRZ-002', product_name: 'Frozen Barramundi Fillet', product_category: 'Seafood', market_type: 'Export', pack_size: '5kg', unit_of_measure: 'KG', product_grade: 'Premium', storage_requirement: 'Frozen', export_ready: true, shelf_life_days: 270, status: 'Active' },
  { sku_id: 'SKU005', sku_code: 'SEA-FRZ-003', product_name: 'Frozen Mud Crab - Whole', product_category: 'Seafood', market_type: 'Export', pack_size: '5kg', unit_of_measure: 'KG', product_grade: 'Premium', storage_requirement: 'Frozen', export_ready: true, shelf_life_days: 180, status: 'Active' },
  { sku_id: 'SKU006', sku_code: 'AGR-DRY-001', product_name: 'Organic Coffee Beans - Arabica', product_category: 'Agricultural Produce', market_type: 'Export', pack_size: '60kg', unit_of_measure: 'KG', product_grade: 'Specialty Grade', storage_requirement: 'Ambient', export_ready: true, shelf_life_days: 365, status: 'Active' },
  { sku_id: 'SKU007', sku_code: 'AGR-FRS-001', product_name: 'Fresh Vanilla Pods', product_category: 'Agricultural Produce', market_type: 'Export', pack_size: '1kg', unit_of_measure: 'KG', product_grade: 'Grade A', storage_requirement: 'Chilled', export_ready: true, shelf_life_days: 90, status: 'Active' },
  { sku_id: 'SKU008', sku_code: 'TIM-LOG-001', product_name: 'Kwila Timber Logs', product_category: 'Timber Products', market_type: 'Export', pack_size: '1m3', unit_of_measure: 'M3', product_grade: 'Export Grade', storage_requirement: 'Ambient', export_ready: true, status: 'Active' },
  { sku_id: 'SKU009', sku_code: 'TIM-SWN-001', product_name: 'Sawn Timber - Teak', product_category: 'Timber Products', market_type: 'Both', pack_size: '1m3', unit_of_measure: 'M3', product_grade: 'Standard', storage_requirement: 'Ambient', export_ready: true, status: 'Active' },
  { sku_id: 'SKU010', sku_code: 'PRC-OIL-001', product_name: 'Virgin Coconut Oil', product_category: 'Processed Goods', market_type: 'Export', pack_size: '20L', unit_of_measure: 'L', product_grade: 'Virgin', storage_requirement: 'Ambient', export_ready: true, shelf_life_days: 730, status: 'Active' },
  { sku_id: 'SKU011', sku_code: 'SEA-CHL-001', product_name: 'Chilled Tuna Loin - Sashimi Grade', product_category: 'Seafood', market_type: 'Export', pack_size: '5kg', unit_of_measure: 'KG', product_grade: 'Sashimi', storage_requirement: 'Chilled', export_ready: true, shelf_life_days: 14, status: 'Active' },
  { sku_id: 'SKU012', sku_code: 'AGR-DRY-002', product_name: 'Dried Copra', product_category: 'Agricultural Produce', market_type: 'Domestic', pack_size: '100kg', unit_of_measure: 'KG', product_grade: 'Standard', storage_requirement: 'Ambient', export_ready: false, status: 'Active' },
];

// ============================================
// Module 3: Price Lists
// ============================================
export const mockPriceLists: PriceList[] = [
  { price_list_id: 'PL001', price_list_name: 'Export Price List Q1 2026', market_type: 'Export', currency: 'USD', effective_from: '2026-01-01', effective_to: '2026-03-31', status: 'Active' },
  { price_list_id: 'PL002', price_list_name: 'Domestic Price List 2026', market_type: 'Domestic', currency: 'PGK', effective_from: '2026-01-01', effective_to: '2026-12-31', status: 'Active' },
  { price_list_id: 'PL003', price_list_name: 'Japan Special Rate 2026', market_type: 'Export', currency: 'USD', effective_from: '2026-01-01', effective_to: '2026-06-30', status: 'Active' },
  { price_list_id: 'PL004', price_list_name: 'EU Cocoa Contract', market_type: 'Export', currency: 'EUR', effective_from: '2025-07-01', effective_to: '2026-06-30', status: 'Active' },
];

export const mockPriceListLines: PriceListLine[] = [
  { price_line_id: 'PLL001', price_list_id: 'PL001', sku_id: 'SKU001', unit_price: 3200, minimum_order_quantity: 20000, discount_allowed: 5, pricing_basis: 'Commodity Linked' },
  { price_line_id: 'PLL002', price_list_id: 'PL001', sku_id: 'SKU003', unit_price: 18.50, minimum_order_quantity: 5000, discount_allowed: 3, pricing_basis: 'Fixed Price' },
  { price_line_id: 'PLL003', price_list_id: 'PL001', sku_id: 'SKU004', unit_price: 22.00, minimum_order_quantity: 2000, discount_allowed: 3, pricing_basis: 'Fixed Price' },
  { price_line_id: 'PLL004', price_list_id: 'PL001', sku_id: 'SKU006', unit_price: 8.50, minimum_order_quantity: 10000, discount_allowed: 5, pricing_basis: 'Commodity Linked' },
  { price_line_id: 'PLL005', price_list_id: 'PL002', sku_id: 'SKU012', unit_price: 2.80, minimum_order_quantity: 1000, discount_allowed: 10, pricing_basis: 'Fixed Price' },
  { price_line_id: 'PLL006', price_list_id: 'PL003', sku_id: 'SKU011', unit_price: 45.00, minimum_order_quantity: 500, discount_allowed: 2, pricing_basis: 'Contract Price' },
  { price_line_id: 'PLL007', price_list_id: 'PL004', sku_id: 'SKU001', unit_price: 2950, minimum_order_quantity: 50000, discount_allowed: 8, pricing_basis: 'Contract Price' },
];

// ============================================
// Module 4: Quotations
// ============================================
export const mockQuotations: Quotation[] = [
  {
    quotation_id: 'QT001', quotation_number: 'QT-2026-0001', quotation_date: '2026-02-15', customer_id: 'CUST001', customer_name: 'Tokyo Seafood Trading Co.', valid_until: '2026-03-15', currency: 'USD', incoterm: 'CIF Tokyo', delivery_term: '45 days from order confirmation', status: 'Sent', prepared_by: 'Mary Wilson', total_value: 185000,
    lines: [
      { quotation_line_id: 'QTL001', quotation_id: 'QT001', sku_id: 'SKU003', sku_code: 'SEA-FRZ-001', product_name: 'Frozen Prawns - Large', quantity: 5000, unit_price: 18.50, line_total: 92500, estimated_delivery_date: '2026-04-01' },
      { quotation_line_id: 'QTL002', quotation_id: 'QT001', sku_id: 'SKU004', sku_code: 'SEA-FRZ-002', product_name: 'Frozen Barramundi Fillet', quantity: 3000, unit_price: 22.00, line_total: 66000, estimated_delivery_date: '2026-04-01' },
      { quotation_line_id: 'QTL003', quotation_id: 'QT001', sku_id: 'SKU011', sku_code: 'SEA-CHL-001', product_name: 'Chilled Tuna Loin - Sashimi Grade', quantity: 500, unit_price: 53.00, line_total: 26500, estimated_delivery_date: '2026-04-01' },
    ]
  },
  {
    quotation_id: 'QT002', quotation_number: 'QT-2026-0002', quotation_date: '2026-02-20', customer_id: 'CUST006', customer_name: 'Amsterdam Cocoa Trading BV', valid_until: '2026-04-20', currency: 'EUR', incoterm: 'CIF Rotterdam', delivery_term: '60 days from LC opening', status: 'Under Negotiation', prepared_by: 'John Smith', total_value: 590000,
    lines: [
      { quotation_line_id: 'QTL004', quotation_id: 'QT002', sku_id: 'SKU001', sku_code: 'COC-DRY-001', product_name: 'Premium Dried Cocoa Beans Grade A', quantity: 200000, unit_price: 2.95, line_total: 590000, estimated_delivery_date: '2026-05-15' },
    ]
  },
  {
    quotation_id: 'QT003', quotation_number: 'QT-2026-0003', quotation_date: '2026-03-01', customer_id: 'CUST002', customer_name: 'Singapore Commodity Imports Pte Ltd', valid_until: '2026-03-31', currency: 'USD', incoterm: 'FOB Kikori', delivery_term: '30 days from order confirmation', status: 'Draft', prepared_by: 'Mary Wilson', total_value: 127500,
    lines: [
      { quotation_line_id: 'QTL005', quotation_id: 'QT003', sku_id: 'SKU006', sku_code: 'AGR-DRY-001', product_name: 'Organic Coffee Beans - Arabica', quantity: 15000, unit_price: 8.50, line_total: 127500, estimated_delivery_date: '2026-04-15' },
    ]
  },
  {
    quotation_id: 'QT004', quotation_number: 'QT-2026-0004', quotation_date: '2026-03-05', customer_id: 'CUST007', customer_name: 'Malaysia Timber Industries Sdn Bhd', valid_until: '2026-04-05', currency: 'USD', incoterm: 'FOB Port Moresby', delivery_term: '45 days', status: 'Accepted', prepared_by: 'John Smith', total_value: 280000,
    lines: [
      { quotation_line_id: 'QTL006', quotation_id: 'QT004', sku_id: 'SKU008', sku_code: 'TIM-LOG-001', product_name: 'Kwila Timber Logs', quantity: 400, unit_price: 700, line_total: 280000, estimated_delivery_date: '2026-05-01' },
    ]
  },
];

// ============================================
// Module 5: Sales Orders
// ============================================
export const mockSalesOrders: SalesOrder[] = [
  {
    sales_order_id: 'SO001', sales_order_number: 'SO-2026-0001', customer_id: 'CUST001', customer_name: 'Tokyo Seafood Trading Co.', order_date: '2026-01-15', market_type: 'Export', currency: 'USD', incoterm: 'CIF Tokyo', delivery_location: 'Tokyo Port, Japan', requested_ship_date: '2026-02-28', status: 'Shipped', reference_contract_id: 'CON001', total_value: 156000,
    lines: [
      { sales_order_line_id: 'SOL001', sales_order_id: 'SO001', sku_id: 'SKU003', sku_code: 'SEA-FRZ-001', product_name: 'Frozen Prawns - Large', ordered_quantity: 4000, allocated_quantity: 4000, unit_price: 18.50, line_total: 74000, delivery_status: 'Complete' },
      { sales_order_line_id: 'SOL002', sales_order_id: 'SO001', sku_id: 'SKU004', sku_code: 'SEA-FRZ-002', product_name: 'Frozen Barramundi Fillet', ordered_quantity: 2500, allocated_quantity: 2500, unit_price: 22.00, line_total: 55000, delivery_status: 'Complete' },
      { sales_order_line_id: 'SOL003', sales_order_id: 'SO001', sku_id: 'SKU005', sku_code: 'SEA-FRZ-003', product_name: 'Frozen Mud Crab - Whole', ordered_quantity: 1000, allocated_quantity: 1000, unit_price: 27.00, line_total: 27000, delivery_status: 'Complete' },
    ]
  },
  {
    sales_order_id: 'SO002', sales_order_number: 'SO-2026-0002', customer_id: 'CUST006', customer_name: 'Amsterdam Cocoa Trading BV', order_date: '2026-01-20', market_type: 'Export', currency: 'EUR', incoterm: 'CIF Rotterdam', delivery_location: 'Port of Rotterdam', requested_ship_date: '2026-03-15', status: 'Fully Allocated', reference_contract_id: 'CON002', total_value: 442500,
    lines: [
      { sales_order_line_id: 'SOL004', sales_order_id: 'SO002', sku_id: 'SKU001', sku_code: 'COC-DRY-001', product_name: 'Premium Dried Cocoa Beans Grade A', ordered_quantity: 150000, allocated_quantity: 150000, unit_price: 2.95, line_total: 442500, delivery_status: 'Pending' },
    ]
  },
  {
    sales_order_id: 'SO003', sales_order_number: 'SO-2026-0003', customer_id: 'CUST005', customer_name: 'Port Moresby Wholesale Ltd', order_date: '2026-02-01', market_type: 'Domestic', currency: 'PGK', incoterm: 'DAP', delivery_location: 'Port Moresby, PNG', requested_ship_date: '2026-02-15', status: 'Delivered', total_value: 28000,
    lines: [
      { sales_order_line_id: 'SOL005', sales_order_id: 'SO003', sku_id: 'SKU012', sku_code: 'AGR-DRY-002', product_name: 'Dried Copra', ordered_quantity: 10000, allocated_quantity: 10000, unit_price: 2.80, line_total: 28000, delivery_status: 'Complete' },
    ]
  },
  {
    sales_order_id: 'SO004', sales_order_number: 'SO-2026-0004', customer_id: 'CUST004', customer_name: 'Shanghai Global Trading Corp', order_date: '2026-02-10', market_type: 'Export', currency: 'USD', incoterm: 'FOB Port Moresby', delivery_location: 'Shanghai Port', requested_ship_date: '2026-03-20', status: 'Partially Allocated', total_value: 340000,
    lines: [
      { sales_order_line_id: 'SOL006', sales_order_id: 'SO004', sku_id: 'SKU008', sku_code: 'TIM-LOG-001', product_name: 'Kwila Timber Logs', ordered_quantity: 400, allocated_quantity: 280, unit_price: 700, line_total: 280000, delivery_status: 'Partial' },
      { sales_order_line_id: 'SOL007', sales_order_id: 'SO004', sku_id: 'SKU009', sku_code: 'TIM-SWN-001', product_name: 'Sawn Timber - Teak', ordered_quantity: 100, allocated_quantity: 100, unit_price: 600, line_total: 60000, delivery_status: 'Pending' },
    ]
  },
  {
    sales_order_id: 'SO005', sales_order_number: 'SO-2026-0005', customer_id: 'CUST002', customer_name: 'Singapore Commodity Imports Pte Ltd', order_date: '2026-02-25', market_type: 'Export', currency: 'USD', incoterm: 'FOB Kikori', delivery_location: 'Singapore Port', requested_ship_date: '2026-04-01', status: 'Confirmed', total_value: 110500,
    lines: [
      { sales_order_line_id: 'SOL008', sales_order_id: 'SO005', sku_id: 'SKU006', sku_code: 'AGR-DRY-001', product_name: 'Organic Coffee Beans - Arabica', ordered_quantity: 13000, allocated_quantity: 0, unit_price: 8.50, line_total: 110500, delivery_status: 'Pending' },
    ]
  },
  {
    sales_order_id: 'SO006', sales_order_number: 'SO-2026-0006', customer_id: 'CUST009', customer_name: 'Seoul Premium Imports Ltd', order_date: '2026-03-01', market_type: 'Export', currency: 'USD', incoterm: 'CIF Busan', delivery_location: 'Busan Port, South Korea', requested_ship_date: '2026-04-15', status: 'Confirmed', total_value: 89250,
    lines: [
      { sales_order_line_id: 'SOL009', sales_order_id: 'SO006', sku_id: 'SKU003', sku_code: 'SEA-FRZ-001', product_name: 'Frozen Prawns - Large', ordered_quantity: 3000, allocated_quantity: 0, unit_price: 18.50, line_total: 55500, delivery_status: 'Pending' },
      { sales_order_line_id: 'SOL010', sales_order_id: 'SO006', sku_id: 'SKU010', sku_code: 'PRC-OIL-001', product_name: 'Virgin Coconut Oil', ordered_quantity: 750, allocated_quantity: 0, unit_price: 45.00, line_total: 33750, delivery_status: 'Pending' },
    ]
  },
];

// ============================================
// Module 5: Customer Contracts
// ============================================
export const mockContracts: CustomerContract[] = [
  { contract_id: 'CON001', contract_number: 'CTR-2025-001', customer_id: 'CUST001', customer_name: 'Tokyo Seafood Trading Co.', contract_type: 'Export Contract', start_date: '2025-07-01', end_date: '2026-06-30', contract_value: 1500000, currency: 'USD', volume_commitment: 100000, volume_unit: 'KG', status: 'Active' },
  { contract_id: 'CON002', contract_number: 'CTR-2025-002', customer_id: 'CUST006', customer_name: 'Amsterdam Cocoa Trading BV', contract_type: 'Framework Agreement', start_date: '2025-01-01', end_date: '2026-12-31', contract_value: 5000000, currency: 'EUR', volume_commitment: 1000000, volume_unit: 'KG', status: 'Active' },
  { contract_id: 'CON003', contract_number: 'CTR-2025-003', customer_id: 'CUST002', customer_name: 'Singapore Commodity Imports Pte Ltd', contract_type: 'Supply Agreement', start_date: '2025-10-01', end_date: '2026-09-30', contract_value: 800000, currency: 'USD', volume_commitment: 50000, volume_unit: 'KG', status: 'Active' },
  { contract_id: 'CON004', contract_number: 'CTR-2026-001', customer_id: 'CUST007', customer_name: 'Malaysia Timber Industries Sdn Bhd', contract_type: 'Export Contract', start_date: '2026-01-01', end_date: '2026-12-31', contract_value: 2400000, currency: 'USD', volume_commitment: 3000, volume_unit: 'M3', status: 'Active' },
  { contract_id: 'CON005', contract_number: 'CTR-2024-010', customer_id: 'CUST003', customer_name: 'Australian Premium Foods', contract_type: 'Distributor Agreement', start_date: '2024-06-01', end_date: '2026-05-31', contract_value: 600000, currency: 'AUD', volume_commitment: 25000, volume_unit: 'KG', status: 'Active' },
  { contract_id: 'CON006', contract_number: 'CTR-2025-008', customer_id: 'CUST005', customer_name: 'Port Moresby Wholesale Ltd', contract_type: 'Seasonal Purchase Contract', start_date: '2025-03-01', end_date: '2026-02-28', contract_value: 200000, currency: 'PGK', volume_commitment: 80000, volume_unit: 'KG', status: 'Active' },
];

// ============================================
// Module 6: Market Opportunities
// ============================================
export const mockOpportunities: MarketOpportunity[] = [
  { opportunity_id: 'OPP001', opportunity_number: 'OPP-2026-001', market_name: 'Taiwan Seafood Market Entry', country: 'Taiwan', product_category: 'Seafood', buyer_type: 'Export Buyer', opportunity_source: 'Trade Fair', estimated_volume: 50000, estimated_value: 850000, currency: 'USD', stage: 'Negotiation', owner_user_id: 'U005', owner_name: 'Amanda Lee', status: 'Active', created_at: '2026-01-10' },
  { opportunity_id: 'OPP002', opportunity_number: 'OPP-2026-002', market_name: 'UK Cocoa Distributor', country: 'United Kingdom', product_category: 'Cocoa Products', buyer_type: 'Distributor', opportunity_source: 'Investor Referral', estimated_volume: 200000, estimated_value: 620000, currency: 'GBP', stage: 'Sample Sent', owner_user_id: 'U005', owner_name: 'Amanda Lee', status: 'Active', created_at: '2026-01-25' },
  { opportunity_id: 'OPP003', opportunity_number: 'OPP-2026-003', market_name: 'Vietnam Timber Partnership', country: 'Vietnam', product_category: 'Timber Products', buyer_type: 'Export Buyer', opportunity_source: 'Government Referral', estimated_volume: 500, estimated_value: 350000, currency: 'USD', stage: 'Contract Drafting', owner_user_id: 'U002', owner_name: 'John Smith', status: 'Active', created_at: '2025-11-15' },
  { opportunity_id: 'OPP004', opportunity_number: 'OPP-2026-004', market_name: 'Dubai Food Imports', country: 'UAE', product_category: 'Agricultural Produce', buyer_type: 'Consolidator', opportunity_source: 'Email', estimated_volume: 30000, estimated_value: 280000, currency: 'USD', stage: 'Qualification', owner_user_id: 'U005', owner_name: 'Amanda Lee', status: 'Active', created_at: '2026-02-20' },
  { opportunity_id: 'OPP005', opportunity_number: 'OPP-2026-005', market_name: 'Hong Kong Gourmet Retail', country: 'Hong Kong', product_category: 'Seafood', buyer_type: 'Retail Partner', opportunity_source: 'Trade Fair', estimated_volume: 15000, estimated_value: 320000, currency: 'USD', stage: 'Contacted', owner_user_id: 'U003', owner_name: 'Mary Wilson', status: 'Active', created_at: '2026-03-01' },
  { opportunity_id: 'OPP006', opportunity_number: 'OPP-2025-015', market_name: 'India Coffee Roasters', country: 'India', product_category: 'Agricultural Produce', buyer_type: 'Export Buyer', opportunity_source: 'Meeting', estimated_volume: 100000, estimated_value: 750000, currency: 'USD', stage: 'Won', owner_user_id: 'U002', owner_name: 'John Smith', status: 'Closed', created_at: '2025-08-10' },
  { opportunity_id: 'OPP007', opportunity_number: 'OPP-2025-018', market_name: 'Thailand Coconut Products', country: 'Thailand', product_category: 'Processed Goods', buyer_type: 'Export Buyer', opportunity_source: 'Call', estimated_volume: 25000, estimated_value: 180000, currency: 'USD', stage: 'Lost', owner_user_id: 'U005', owner_name: 'Amanda Lee', status: 'Closed', created_at: '2025-09-05' },
];

export const mockEngagements: MarketEngagement[] = [
  { engagement_id: 'ENG001', opportunity_id: 'OPP001', engagement_date: '2026-01-15', engagement_type: 'Trade Fair', summary: 'Met at PNG Trade Exhibition. Strong interest in premium prawns.', next_action: 'Send detailed product catalog', owner_user_id: 'U005' },
  { engagement_id: 'ENG002', opportunity_id: 'OPP001', engagement_date: '2026-02-01', engagement_type: 'Email', summary: 'Sent product catalog and pricing information.', next_action: 'Follow up call', owner_user_id: 'U005' },
  { engagement_id: 'ENG003', opportunity_id: 'OPP001', engagement_date: '2026-02-20', engagement_type: 'Sample Dispatch', summary: 'Shipped 50kg sample of frozen prawns via air freight.', next_action: 'Await sample feedback', owner_user_id: 'U005' },
  { engagement_id: 'ENG004', opportunity_id: 'OPP002', engagement_date: '2026-01-28', engagement_type: 'Meeting', summary: 'Virtual meeting with procurement team. Discussed quality requirements.', next_action: 'Prepare sample shipment', owner_user_id: 'U005' },
  { engagement_id: 'ENG005', opportunity_id: 'OPP003', engagement_date: '2026-02-15', engagement_type: 'Government Referral', summary: 'Introduction via PNG Trade Commission. Buyer interested in sustainable timber.', next_action: 'Draft contract terms', owner_user_id: 'U002' },
];

// ============================================
// Module 7: Allocations
// ============================================
export const mockAllocations: Allocation[] = [
  {
    allocation_id: 'ALL001', sales_order_id: 'SO001', sales_order_number: 'SO-2026-0001', allocation_date: '2026-01-20', allocation_status: 'Complete', allocated_by: 'Tom Morgan', remarks: 'Full allocation from Kikori warehouse',
    lines: [
      { allocation_line_id: 'ALLL001', allocation_id: 'ALL001', sku_id: 'SKU003', sku_code: 'SEA-FRZ-001', product_name: 'Frozen Prawns - Large', source_batch_number: 'BTH-PRW-2026-001', warehouse_id: 'WH001', warehouse_name: 'Kikori Cold Storage', available_quantity: 8000, allocated_quantity: 4000, reserved_quantity: 4000, status: 'Allocated' },
      { allocation_line_id: 'ALLL002', allocation_id: 'ALL001', sku_id: 'SKU004', sku_code: 'SEA-FRZ-002', product_name: 'Frozen Barramundi Fillet', source_batch_number: 'BTH-BAR-2026-003', warehouse_id: 'WH001', warehouse_name: 'Kikori Cold Storage', available_quantity: 5000, allocated_quantity: 2500, reserved_quantity: 2500, status: 'Allocated' },
      { allocation_line_id: 'ALLL003', allocation_id: 'ALL001', sku_id: 'SKU005', sku_code: 'SEA-FRZ-003', product_name: 'Frozen Mud Crab - Whole', source_batch_number: 'BTH-CRB-2026-002', warehouse_id: 'WH001', warehouse_name: 'Kikori Cold Storage', available_quantity: 2000, allocated_quantity: 1000, reserved_quantity: 1000, status: 'Allocated' },
    ]
  },
  {
    allocation_id: 'ALL002', sales_order_id: 'SO002', sales_order_number: 'SO-2026-0002', allocation_date: '2026-02-01', allocation_status: 'Complete', allocated_by: 'Tom Morgan', remarks: 'Cocoa beans from processing facility',
    lines: [
      { allocation_line_id: 'ALLL004', allocation_id: 'ALL002', sku_id: 'SKU001', sku_code: 'COC-DRY-001', product_name: 'Premium Dried Cocoa Beans Grade A', source_batch_number: 'BTH-COC-2026-005', warehouse_id: 'WH002', warehouse_name: 'Kikori Dry Goods Store', available_quantity: 200000, allocated_quantity: 150000, reserved_quantity: 150000, status: 'Allocated' },
    ]
  },
  {
    allocation_id: 'ALL003', sales_order_id: 'SO004', sales_order_number: 'SO-2026-0004', allocation_date: '2026-02-15', allocation_status: 'Partial', allocated_by: 'Tom Morgan', remarks: 'Partial allocation - awaiting additional timber stock',
    lines: [
      { allocation_line_id: 'ALLL005', allocation_id: 'ALL003', sku_id: 'SKU008', sku_code: 'TIM-LOG-001', product_name: 'Kwila Timber Logs', source_batch_number: 'BTH-KWL-2026-001', warehouse_id: 'WH003', warehouse_name: 'Timber Yard A', available_quantity: 280, allocated_quantity: 280, reserved_quantity: 0, status: 'Allocated' },
      { allocation_line_id: 'ALLL006', allocation_id: 'ALL003', sku_id: 'SKU009', sku_code: 'TIM-SWN-001', product_name: 'Sawn Timber - Teak', source_batch_number: 'BTH-TEK-2026-002', warehouse_id: 'WH003', warehouse_name: 'Timber Yard A', available_quantity: 150, allocated_quantity: 100, reserved_quantity: 0, status: 'Allocated' },
    ]
  },
];

// ============================================
// Module 8: Shipments
// ============================================
export const mockShipments: Shipment[] = [
  {
    shipment_id: 'SHP001', shipment_number: 'SHP-2026-0001', shipment_type: 'Export Shipment', customer_id: 'CUST001', customer_name: 'Tokyo Seafood Trading Co.', sales_order_id: 'SO001', sales_order_number: 'SO-2026-0001', planned_ship_date: '2026-02-28', origin_site_id: 'SITE001', origin_site_name: 'Kikori Export Terminal', destination_port_or_location: 'Tokyo Port, Japan', shipping_mode: 'Sea', container_required: true, status: 'Delivered',
    containers: [
      { container_id: 'CNT001', shipment_id: 'SHP001', container_number: 'MSKU1234567', container_type: 'Reefer Container', seal_number: 'SEAL001234', temperature_requirement: '-18C', loading_date: '2026-02-27', status: 'Unloaded' },
    ]
  },
  {
    shipment_id: 'SHP002', shipment_number: 'SHP-2026-0002', shipment_type: 'Export Shipment', customer_id: 'CUST006', customer_name: 'Amsterdam Cocoa Trading BV', sales_order_id: 'SO002', sales_order_number: 'SO-2026-0002', planned_ship_date: '2026-03-15', origin_site_id: 'SITE001', origin_site_name: 'Kikori Export Terminal', destination_port_or_location: 'Port of Rotterdam', shipping_mode: 'Sea', container_required: true, status: 'Loading',
    containers: [
      { container_id: 'CNT002', shipment_id: 'SHP002', container_number: 'OOLU7654321', container_type: 'Dry Container', seal_number: 'SEAL002345', loading_date: '2026-03-14', status: 'Loading' },
      { container_id: 'CNT003', shipment_id: 'SHP002', container_number: 'OOLU7654322', container_type: 'Dry Container', seal_number: 'SEAL002346', loading_date: '2026-03-14', status: 'Loading' },
      { container_id: 'CNT004', shipment_id: 'SHP002', container_number: 'OOLU7654323', container_type: 'Dry Container', seal_number: 'SEAL002347', loading_date: '2026-03-14', status: 'Empty' },
    ]
  },
  {
    shipment_id: 'SHP003', shipment_number: 'SHP-2026-0003', shipment_type: 'Domestic Delivery', customer_id: 'CUST005', customer_name: 'Port Moresby Wholesale Ltd', sales_order_id: 'SO003', sales_order_number: 'SO-2026-0003', planned_ship_date: '2026-02-15', origin_site_id: 'SITE002', origin_site_name: 'Kikori Processing Center', destination_port_or_location: 'Port Moresby, PNG', shipping_mode: 'Road', container_required: false, status: 'Delivered',
    containers: []
  },
  {
    shipment_id: 'SHP004', shipment_number: 'SHP-2026-0004', shipment_type: 'Export Shipment', customer_id: 'CUST004', customer_name: 'Shanghai Global Trading Corp', sales_order_id: 'SO004', sales_order_number: 'SO-2026-0004', planned_ship_date: '2026-03-20', origin_site_id: 'SITE003', origin_site_name: 'Timber Export Terminal', destination_port_or_location: 'Shanghai Port', shipping_mode: 'Sea', container_required: true, status: 'Planning',
    containers: [
      { container_id: 'CNT005', shipment_id: 'SHP004', container_number: 'PENDING', container_type: 'Open Top', seal_number: '', status: 'Empty' },
    ]
  },
];

// ============================================
// Module 9: Packing Lists & Export Documents
// ============================================
export const mockPackingLists: PackingList[] = [
  {
    packing_list_id: 'PKL001', shipment_id: 'SHP001', packing_list_number: 'PKL-2026-0001', issue_date: '2026-02-26', prepared_by: 'Karen Brown', status: 'Issued',
    lines: [
      { packing_list_line_id: 'PKLL001', packing_list_id: 'PKL001', sku_id: 'SKU003', sku_code: 'SEA-FRZ-001', product_name: 'Frozen Prawns - Large', batch_number: 'BTH-PRW-2026-001', package_type: 'Carton', package_count: 400, gross_weight: 4200, net_weight: 4000 },
      { packing_list_line_id: 'PKLL002', packing_list_id: 'PKL001', sku_id: 'SKU004', sku_code: 'SEA-FRZ-002', product_name: 'Frozen Barramundi Fillet', batch_number: 'BTH-BAR-2026-003', package_type: 'Carton', package_count: 500, gross_weight: 2650, net_weight: 2500 },
      { packing_list_line_id: 'PKLL003', packing_list_id: 'PKL001', sku_id: 'SKU005', sku_code: 'SEA-FRZ-003', product_name: 'Frozen Mud Crab - Whole', batch_number: 'BTH-CRB-2026-002', package_type: 'Carton', package_count: 200, gross_weight: 1080, net_weight: 1000 },
    ]
  },
  {
    packing_list_id: 'PKL002', shipment_id: 'SHP002', packing_list_number: 'PKL-2026-0002', issue_date: '2026-03-12', prepared_by: 'Karen Brown', status: 'Draft',
    lines: [
      { packing_list_line_id: 'PKLL004', packing_list_id: 'PKL002', sku_id: 'SKU001', sku_code: 'COC-DRY-001', product_name: 'Premium Dried Cocoa Beans Grade A', batch_number: 'BTH-COC-2026-005', package_type: 'Jute Bag', package_count: 3000, gross_weight: 153000, net_weight: 150000 },
    ]
  },
];

export const mockExportDocuments: ExportDocument[] = [
  { export_doc_id: 'EXD001', shipment_id: 'SHP001', document_type: 'Commercial Invoice', document_number: 'INV-2026-0001', issue_date: '2026-02-26', status: 'Issued' },
  { export_doc_id: 'EXD002', shipment_id: 'SHP001', document_type: 'Packing List', document_number: 'PKL-2026-0001', issue_date: '2026-02-26', status: 'Issued' },
  { export_doc_id: 'EXD003', shipment_id: 'SHP001', document_type: 'Certificate of Origin', document_number: 'COO-2026-0001', issue_date: '2026-02-27', status: 'Issued' },
  { export_doc_id: 'EXD004', shipment_id: 'SHP001', document_type: 'Health Certificate', document_number: 'HC-2026-0001', issue_date: '2026-02-27', expiry_date: '2026-05-27', status: 'Issued' },
  { export_doc_id: 'EXD005', shipment_id: 'SHP001', document_type: 'Bill of Lading Reference', document_number: 'BL-MSKU-2026-001', issue_date: '2026-02-28', status: 'Issued' },
  { export_doc_id: 'EXD006', shipment_id: 'SHP002', document_type: 'Commercial Invoice', document_number: 'INV-2026-0002', issue_date: '2026-03-12', status: 'Pending' },
  { export_doc_id: 'EXD007', shipment_id: 'SHP002', document_type: 'Phytosanitary Certificate', document_number: 'PHYTO-2026-0001', issue_date: '2026-03-13', status: 'Pending' },
  { export_doc_id: 'EXD008', shipment_id: 'SHP002', document_type: 'Export Permit', document_number: 'EP-2026-0015', issue_date: '2026-03-10', expiry_date: '2026-04-10', status: 'Issued' },
];

// ============================================
// Module 10: Dispatch & Delivery
// ============================================
export const mockDispatchConfirmations: DispatchConfirmation[] = [
  { dispatch_confirm_id: 'DSP001', shipment_id: 'SHP001', shipment_number: 'SHP-2026-0001', dispatch_date: '2026-02-28', dispatched_by: 'Robert Kelly', carrier_reference: 'MAERSK-VYG-2026-001', status: 'Confirmed', remarks: 'Vessel departed on schedule' },
  { dispatch_confirm_id: 'DSP002', shipment_id: 'SHP003', shipment_number: 'SHP-2026-0003', dispatch_date: '2026-02-15', dispatched_by: 'Robert Kelly', carrier_reference: 'TRUCK-POM-001', status: 'Confirmed', remarks: 'Road transport via highlands highway' },
];

export const mockDeliveryConfirmations: DeliveryConfirmation[] = [
  { delivery_confirm_id: 'DLV001', shipment_id: 'SHP001', shipment_number: 'SHP-2026-0001', delivery_date: '2026-03-10', received_by: 'Kenji Tanaka', proof_type: 'Signed POD', proof_reference: 'POD-TKY-2026-001', condition_on_arrival: 'Good', status: 'Confirmed', remarks: 'All items received in good condition. Temperature maintained throughout.' },
  { delivery_confirm_id: 'DLV002', shipment_id: 'SHP003', shipment_number: 'SHP-2026-0003', delivery_date: '2026-02-16', received_by: 'Peter Kuman', proof_type: 'Delivery Note', proof_reference: 'DN-POM-2026-005', condition_on_arrival: 'Good', status: 'Confirmed' },
];

// ============================================
// Module 11: Claims & Returns
// ============================================
export const mockClaims: Claim[] = [
  { claim_id: 'CLM001', customer_id: 'CUST003', customer_name: 'Australian Premium Foods', shipment_id: 'SHP-2025-0045', shipment_number: 'SHP-2025-0045', claim_date: '2025-12-20', claim_type: 'Short Shipment', claim_amount: 2500, currency: 'AUD', description: '50kg of frozen prawns missing from shipment', status: 'Resolved', resolved_by: 'John Smith', resolved_date: '2026-01-05', resolution_notes: 'Credit issued for missing goods' },
  { claim_id: 'CLM002', customer_id: 'CUST009', customer_name: 'Seoul Premium Imports Ltd', shipment_id: 'SHP-2025-0052', shipment_number: 'SHP-2025-0052', claim_date: '2026-01-15', claim_type: 'Temperature Excursion', claim_amount: 8500, currency: 'USD', description: 'Temperature logger showed excursion during transit. Product quality affected.', status: 'Under Investigation', resolved_by: undefined, resolved_date: undefined },
  { claim_id: 'CLM003', customer_id: 'CUST008', customer_name: 'Lae Fresh Market Corp', shipment_id: 'SHP-2026-0010', shipment_number: 'SHP-2026-0010', claim_date: '2026-02-28', claim_type: 'Damaged Goods', claim_amount: 1200, currency: 'PGK', description: 'Packaging damaged during transit. 3 cartons affected.', status: 'Open' },
];

export const mockReturns: Return[] = [
  { return_id: 'RET001', customer_id: 'CUST005', customer_name: 'Port Moresby Wholesale Ltd', sales_order_id: 'SO-2025-0088', sales_order_number: 'SO-2025-0088', return_date: '2026-01-10', reason: 'Quality not meeting specifications', quantity: 500, sku_id: 'SKU012', sku_code: 'AGR-DRY-002', disposition: 'Resell', status: 'Processed' },
  { return_id: 'RET002', customer_id: 'CUST008', customer_name: 'Lae Fresh Market Corp', sales_order_id: 'SO-2026-0012', sales_order_number: 'SO-2026-0012', return_date: '2026-03-01', reason: 'Wrong product delivered', quantity: 200, sku_id: 'SKU009', sku_code: 'TIM-SWN-001', disposition: 'Restock', status: 'Pending' },
];

// ============================================
// Analytics Data
// ============================================
export const mockSalesAnalytics = {
  total_sales_value: 4256750,
  export_value: 3856750,
  domestic_value: 400000,
  orders_pending: 8,
  orders_fulfilled: 24,
  avg_order_value: 132398,
  top_products: [
    { sku_code: 'COC-DRY-001', product_name: 'Premium Dried Cocoa Beans Grade A', value: 1475000 },
    { sku_code: 'TIM-LOG-001', product_name: 'Kwila Timber Logs', value: 980000 },
    { sku_code: 'SEA-FRZ-001', product_name: 'Frozen Prawns - Large', value: 556000 },
    { sku_code: 'AGR-DRY-001', product_name: 'Organic Coffee Beans - Arabica', value: 425000 },
    { sku_code: 'SEA-FRZ-002', product_name: 'Frozen Barramundi Fillet', value: 352000 },
  ],
  top_customers: [
    { customer_name: 'Amsterdam Cocoa Trading BV', value: 1475000 },
    { customer_name: 'Shanghai Global Trading Corp', value: 680000 },
    { customer_name: 'Tokyo Seafood Trading Co.', value: 468000 },
    { customer_name: 'Malaysia Timber Industries Sdn Bhd', value: 420000 },
    { customer_name: 'Singapore Commodity Imports Pte Ltd', value: 325000 },
  ],
  export_by_country: [
    { country: 'Netherlands', value: 1475000 },
    { country: 'China', value: 680000 },
    { country: 'Japan', value: 468000 },
    { country: 'Malaysia', value: 420000 },
    { country: 'Singapore', value: 325000 },
    { country: 'South Korea', value: 245000 },
    { country: 'Australia', value: 198000 },
  ],
  monthly_trend: [
    { month: 'Oct 2025', domestic: 35000, export: 285000 },
    { month: 'Nov 2025', domestic: 42000, export: 320000 },
    { month: 'Dec 2025', domestic: 38000, export: 410000 },
    { month: 'Jan 2026', domestic: 45000, export: 485000 },
    { month: 'Feb 2026', domestic: 52000, export: 520000 },
    { month: 'Mar 2026', domestic: 48000, export: 380000 },
  ],
};

export const mockExportAnalytics = {
  shipments_planned: 5,
  shipments_in_transit: 3,
  shipments_delivered: 18,
  containers_used: 42,
  reefer_shipments: 12,
  on_time_rate: 94.2,
  documents_pending: 8,
  export_by_mode: [
    { mode: 'Sea' as const, count: 35 },
    { mode: 'Air' as const, count: 8 },
    { mode: 'Road' as const, count: 12 },
    { mode: 'River' as const, count: 3 },
  ],
};

export const mockMarketAnalytics = {
  active_opportunities: 12,
  pipeline_value: 3850000,
  won_opportunities: 8,
  lost_opportunities: 3,
  conversion_rate: 72.7,
  opportunities_by_stage: [
    { stage: 'Lead Identified' as const, count: 3, value: 450000 },
    { stage: 'Contacted' as const, count: 2, value: 520000 },
    { stage: 'Qualification' as const, count: 2, value: 380000 },
    { stage: 'Sample Sent' as const, count: 2, value: 820000 },
    { stage: 'Negotiation' as const, count: 2, value: 1200000 },
    { stage: 'Contract Drafting' as const, count: 1, value: 480000 },
  ],
  opportunities_by_country: [
    { country: 'Taiwan', count: 2 },
    { country: 'United Kingdom', count: 2 },
    { country: 'Vietnam', count: 1 },
    { country: 'UAE', count: 2 },
    { country: 'Hong Kong', count: 2 },
    { country: 'India', count: 1 },
    { country: 'Thailand', count: 1 },
    { country: 'Philippines', count: 1 },
  ],
};
