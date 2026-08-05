import React, { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { 
  ShoppingBag, 
  Clock, 
  CheckCircle2, 
  Truck, 
  Search, 
  Eye, 
  User, 
  MapPin, 
  Calendar,
  LayoutDashboard,
  PlusCircle,
  ClipboardList
} from "lucide-react";
// Pulling data arrays out of assets
import { dummyProducts } from "../../assets/assets"; 

// Local mock data schema replicating structural storefront order payloads
const mockOrders = [
  {
    id: "FC-9842",
    date: "2026-07-02",
    customer: { name: "Sarah Jenkins", email: "sarah.j@example.com", phone: "+1 555-0192" },
    shippingAddress: "128 Emerald Way, Metro Heights",
    items: [
      { productId: "1", quantity: 2, priceAtPurchase: 4.99 },
      { productId: "3", quantity: 1, priceAtPurchase: 12.50 }
    ],
    total: 22.48,
    status: "Pending",
    paymentMethod: "Card Ending in 4242",
    deliveryPartner: "Unassigned"
  },
  {
    id: "FC-9841",
    date: "2026-07-01",
    customer: { name: "David K.", email: "david.k@example.com", phone: "+1 555-0143" },
    shippingAddress: "45 Alpine Boulevard, Suite 4B",
    items: [
      { productId: "2", quantity: 4, priceAtPurchase: 2.25 }
    ],
    total: 9.00,
    status: "Processing",
    paymentMethod: "Digital Wallet",
    deliveryPartner: "Alex Rivera"
  },
  {
    id: "FC-9840",
    date: "2026-06-30",
    customer: { name: "Elena Rostova", email: "elena.r@example.com", phone: "+1 555-0111" },
    shippingAddress: "89 Orchard Lane, Green Valley",
    items: [
      { productId: "1", quantity: 1, priceAtPurchase: 4.99 },
      { productId: "2", quantity: 2, priceAtPurchase: 2.25 },
      { productId: "3", quantity: 2, priceAtPurchase: 12.50 }
    ],
    total: 34.49,
    status: "Delivered",
    paymentMethod: "Cash On Delivery",
    deliveryPartner: "Marcus Vance"
  }
];

// Reusable Shared Sidebar Component Layout
const AdminSidebar = () => {
  const location = useLocation();

  const navigationItems = [
    { name: "Dashboard", path: "/admin", icon: LayoutDashboard, current: location.pathname === "/admin" },
    { name: "Add Product", path: "/admin/products/new", icon: PlusCircle, current: location.pathname === "/admin/products/new" },
    { name: "Products", path: "/admin/products", icon: ShoppingBag, current: location.pathname === "/admin/products" }, 
    { name: "Orders", path: "/admin/orders", icon: ClipboardList, current: location.pathname === "/admin/orders" },
    { name: "Delivery Partners", path: "/admin/delivery-partners", icon: Truck, current: location.pathname === "/admin/delivery-partners" },
  ];

  return (
    <div className="w-64 h-screen bg-[#1B3022] text-white flex flex-col 
    fixed left-0 top-0 shadow-xl border-r border-emerald-900/30 mt-15 pb-15">
      <div className="p-6 border-b border-emerald-800/60 flex flex-col gap-1">
        <h1 className="text-xl font-bold tracking-wide text-white">Admin Panel</h1>
       
      </div>

      <nav className="flex-1 p-4 space-y-1.5 overflow-y-auto">
        {navigationItems.map((item, index) => {
          const IconComponent = item.icon;
          return (
            <NavLink
              key={index}
              to={item.path}
              end={item.path === "/admin"}
              className={({ isActive }) =>
                `flex items-center gap-4 px-4 py-3 rounded-lg transition-all duration-200 group ${
                  isActive || item.current
                    ? "bg-emerald-800 text-white font-medium shadow-sm border border-emerald-700/50"
                    : "text-emerald-100/80 hover:bg-emerald-900/40 hover:text-white"
                }`
              }
            >
              <IconComponent className="w-5 h-5 opacity-80 group-hover:opacity-100 transition-opacity" />
              <span className="text-sm font-medium">{item.name}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="p-4 border-t border-emerald-800/60 flex items-center gap-3 bg-black/10">
        <div className="w-9 h-9 rounded-full bg-emerald-700 text-white flex items-center justify-center font-bold border border-emerald-500/30">
          AD
        </div>
        <div className="overflow-hidden">
          <p className="text-xs font-semibold text-white truncate">Admin Account</p>
          <span className="text-[11px] block text-emerald-400 truncate">Store Manager</span>
        </div>
      </div>
    </div>
  );
};

const AdminOrders = () => {
  const [orders, setOrders] = useState(mockOrders);
  const [selectedOrder, setSelectedOrder] = useState(mockOrders[0]);
  const [filterStatus, setFilterStatus] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");

  // Helper function to dynamically map dummyProducts asset information onto order lines
  const getItemDetails = (productId) => {
    const assetProduct = dummyProducts?.find(p => p._id === productId);
    return {
      name: assetProduct ? assetProduct.name : "Unknown Product Asset",
      image: assetProduct ? assetProduct.image : null,
      unit: assetProduct ? assetProduct.unit : "unit"
    };
  };

  // Filter calculations matching tracking controls
  const filteredOrders = orders.filter(order => {
    const matchesStatus = filterStatus === "All" || order.status === filterStatus;
    const matchesSearch = order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          order.customer.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  // Calculate high-level status breakdown numbers for quick KPIs
  const metrics = {
    total: orders.length,
    pending: orders.filter(o => o.status === "Pending").length,
    processing: orders.filter(o => o.status === "Processing").length,
    delivered: orders.filter(o => o.status === "Delivered").length,
  };

  const getStatusStyle = (status) => {
    switch (status) {
      case "Pending": return "bg-amber-50 text-amber-700 border-amber-200";
      case "Processing": return "bg-blue-50 text-blue-700 border-blue-200";
      case "Delivered": return "bg-emerald-50 text-emerald-700 border-emerald-200";
      default: return "bg-gray-50 text-gray-700 border-gray-200";
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-50 text-gray-800 antialiased">
      {/* Shared Admin Sidebar Layout Panel */}
      <AdminSidebar />

      {/* Content Canvas Layout Area */}
      <main className="flex-1 ml-64 p-8 ">
        
        {/* Section Header Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8 pb-5 border-b border-gray-200">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 tracking-tight">Orders Fulfillment Hub</h2>
            <p className="text-sm text-gray-500 mt-1">
              Track, screen, and authorize store shipments through split-pane insights.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs font-mono font-bold bg-gray-100 text-gray-600 px-2.5 py-1 rounded-md">LIVE RELEASES</span>
          </div>
        </div>

        <div className="space-y-6">
          {/* Upper Metric Row Section */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div onClick={() => setFilterStatus("All")} className={`p-4 rounded-xl border transition-all cursor-pointer bg-white shadow-sm hover:shadow-md ${filterStatus === 'All' ? 'border-emerald-700 ring-1 ring-emerald-700' : 'border-gray-200'}`}>
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Total Orders</p>
                  <h3 className="text-2xl font-bold text-gray-900 mt-1">{metrics.total}</h3>
                </div>
                <div className="p-2.5 rounded-lg bg-gray-100 text-gray-600"><ClipboardList size={20} /></div>
              </div>
            </div>
            <div onClick={() => setFilterStatus("Pending")} className={`p-4 rounded-xl border transition-all cursor-pointer bg-white shadow-sm hover:shadow-md ${filterStatus === 'Pending' ? 'border-amber-600 ring-1 ring-amber-600' : 'border-gray-200'}`}>
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Awaiting Confirmation</p>
                  <h3 className="text-2xl font-bold text-amber-600 mt-1">{metrics.pending}</h3>
                </div>
                <div className="p-2.5 rounded-lg bg-amber-50 text-amber-600"><Clock size={20} /></div>
              </div>
            </div>
            <div onClick={() => setFilterStatus("Processing")} className={`p-4 rounded-xl border transition-all cursor-pointer bg-white shadow-sm hover:shadow-md ${filterStatus === 'Processing' ? 'border-blue-600 ring-1 ring-blue-600' : 'border-gray-200'}`}>
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Outfitting / Packing</p>
                  <h3 className="text-2xl font-bold text-blue-600 mt-1">{metrics.processing}</h3>
                </div>
                <div className="p-2.5 rounded-lg bg-blue-50 text-blue-600"><Truck size={20} /></div>
              </div>
            </div>
            <div onClick={() => setFilterStatus("Delivered")} className={`p-4 rounded-xl border transition-all cursor-pointer bg-white shadow-sm hover:shadow-md ${filterStatus === 'Delivered' ? 'border-emerald-700 ring-1 ring-emerald-700' : 'border-gray-200'}`}>
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Fulfilled Handouts</p>
                  <h3 className="text-2xl font-bold text-emerald-700 mt-1">{metrics.delivered}</h3>
                </div>
                <div className="p-2.5 rounded-lg bg-emerald-50 text-emerald-700"><CheckCircle2 size={20} /></div>
              </div>
            </div>
          </div>

          {/* Searching Utilities Grid Bar */}
          <div className="flex flex-col sm:flex-row gap-3 items-center justify-between bg-white p-4 rounded-xl border border-gray-200/80 shadow-sm">
            <div className="relative w-full sm:w-80">
              <Search className="absolute left-3 top-2.5 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search Order ID or client name..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-4 py-1.5 text-sm bg-gray-50 border border-gray-200 rounded-lg outline-none focus:border-emerald-600 focus:bg-white transition-all"
              />
            </div>
            <div className="flex items-center gap-1.5 text-xs font-medium text-gray-500 w-full sm:w-auto justify-end">
              <span className="mr-1">Status views:</span>
              {["All", "Pending", "Processing", "Delivered"].map((st) => (
                <button
                  key={st}
                  onClick={() => setFilterStatus(st)}
                  className={`px-3 py-1 rounded-md transition-all ${filterStatus === st ? 'bg-[#1B3022] text-white' : 'bg-gray-100 hover:bg-gray-200 text-gray-700'}`}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>

          {/* Main Split Screen Pane Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            
            {/* Master Panel Feed List (Left) */}
            <div className="lg:col-span-5 space-y-3 max-h-[600px] overflow-y-auto pr-1">
              {filteredOrders.length === 0 ? (
                <div className="bg-white rounded-xl border border-gray-200 p-8 text-center text-gray-400">
                  <ShoppingBag className="mx-auto mb-2 opacity-40" size={32} />
                  <p className="text-sm">No incoming data matches current query limits.</p>
                </div>
              ) : (
                filteredOrders.map((order) => (
                  <div
                    key={order.id}
                    onClick={() => setSelectedOrder(order)}
                    className={`p-4 bg-white rounded-xl border transition-all cursor-pointer flex flex-col gap-3 ${selectedOrder?.id === order.id ? 'border-emerald-700 ring-1 ring-emerald-700 shadow-sm bg-emerald-50/10' : 'border-gray-200/80 hover:border-gray-300'}`}
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <span className="text-xs font-bold font-mono text-gray-400 uppercase tracking-tight">{order.id}</span>
                        <h4 className="text-sm font-semibold text-gray-900 mt-0.5">{order.customer.name}</h4>
                      </div>
                      <span className={`px-2 py-0.5 text-[11px] font-semibold tracking-wide border rounded-full ${getStatusStyle(order.status)}`}>
                        {order.status}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-xs text-gray-500 pt-1 border-t border-gray-100">
                      <div className="flex items-center gap-1"><Calendar size={13} /> {order.date}</div>
                      <span className="font-bold text-gray-900 text-sm">${order.total.toFixed(2)}</span>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Selected Context Detail Frame (Right) */}
            <div className="lg:col-span-7 bg-white rounded-xl border border-gray-200 shadow-sm p-6 sticky top-6">
              {selectedOrder ? (
                <div className="space-y-6">
                  
                  {/* Profile Card Header Segment */}
                  <div className="flex justify-between items-center pb-4 border-b border-gray-100">
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-lg font-bold text-gray-900 font-mono">{selectedOrder.id}</h3>
                        <span className={`px-2 py-0.5 text-[11px] font-semibold border rounded-full ${getStatusStyle(selectedOrder.status)}`}>
                          {selectedOrder.status}
                        </span>
                      </div>
                      <p className="text-xs text-gray-400 mt-0.5">Recorded Transaction Timeline: {selectedOrder.date}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-gray-400">Total Invoice</p>
                      <p className="text-xl font-black text-[#1B3022]">${selectedOrder.total.toFixed(2)}</p>
                    </div>
                  </div>

                  {/* Delivery and Customer Blocks */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                    <div className="p-3 bg-gray-50/60 rounded-lg border border-gray-100 space-y-2">
                      <div className="flex items-center gap-1.5 font-semibold text-gray-800"><User size={14} className="text-emerald-800" /> Customer Information</div>
                      <div className="space-y-0.5 text-gray-600">
                        <p className="font-medium text-gray-900">{selectedOrder.customer.name}</p>
                        <p>{selectedOrder.customer.email}</p>
                        <p>{selectedOrder.customer.phone}</p>
                      </div>
                    </div>
                    <div className="p-3 bg-gray-50/60 rounded-lg border border-gray-100 space-y-2">
                      <div className="flex items-center gap-1.5 font-semibold text-gray-800"><MapPin size={14} className="text-emerald-800" /> Shipping Destination</div>
                      <p className="text-gray-600 leading-relaxed">{selectedOrder.shippingAddress}</p>
                    </div>
                  </div>

                  {/* Manifest List */}
                  <div className="space-y-3">
                    <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Basket Manifest Check</h4>
                    <div className="divide-y divide-gray-100 bg-gray-50/30 rounded-xl border border-gray-100 overflow-hidden">
                      {selectedOrder.items.map((item, index) => {
                        const details = getItemDetails(item.productId);
                        return (
                          <div key={index} className="p-3 flex items-center justify-between gap-4 text-sm bg-white">
                            <div className="flex items-center gap-3">
                              {details.image ? (
                                <img src={details.image} alt={details.name} className="w-10 h-10 object-cover rounded-lg bg-gray-50 border border-gray-100" />
                              ) : (
                                <div className="w-10 h-10 bg-emerald-50 text-emerald-800 rounded-lg flex items-center justify-center font-bold text-xs"><ShoppingBag size={16} /></div>
                              )}
                              <div>
                                <p className="font-medium text-gray-900 max-w-[240px] truncate">{details.name}</p>
                                <p className="text-xs text-gray-400 mt-0.5">${item.priceAtPurchase.toFixed(2)} per {details.unit}</p>
                              </div>
                            </div>
                            <div className="text-right whitespace-nowrap">
                              <p className="font-medium text-gray-900">Qty: {item.quantity}</p>
                              <p className="text-xs font-semibold text-emerald-800 mt-0.5">${(item.priceAtPurchase * item.quantity).toFixed(2)}</p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Fulfillment Assignment Control Footer */}
                  <div className="pt-4 border-t border-gray-100 flex flex-col sm:flex-row gap-3 items-center justify-between text-xs">
                    <div className="flex items-center gap-2 text-gray-600 w-full sm:w-auto">
                      <Truck size={14} className="text-gray-400" />
                      <span>Courier Unit:</span>
                      <span className="font-semibold px-2 py-0.5 bg-gray-100 rounded text-gray-800">{selectedOrder.deliveryPartner}</span>
                    </div>
                    <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
                      <span className="text-gray-400 font-mono">{selectedOrder.paymentMethod}</span>
                    </div>
                  </div>

                </div>
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-gray-400 py-12">
                  <Eye size={36} className="opacity-30 mb-2" />
                  <p className="text-sm">Select an active order ticket to review deep logistics.</p>
                </div>
              )}
            </div>

          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminOrders;