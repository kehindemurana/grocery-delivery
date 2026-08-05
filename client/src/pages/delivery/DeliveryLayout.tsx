import { useState } from "react";
import { Outlet, NavLink, useNavigate } from "react-router-dom";
import { 
  Truck, 
  LayoutDashboard, 
  LogOut, 
  Menu, 
  X, 
  User,
  MapPin,
  Share2,
  Package,
  CheckCircle2,
  Clock
} from "lucide-react";

import { dummyDashboardOrdersData } from "../../assets/assets"; 

interface OrderItem {
  image: string;
  product: {
    name: string;
    price: number;
  };
  quantity: number;
}

interface Order {
  id: string;
  date: string;
  status: string;
  totalAmount: number;
  shippingAddress: {
    label: string;
    address: string;
    city: string;
    state: string;
    zip: string;
  };
  items: OrderItem[];
}

const DeliveryLayout = () => {
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
  const [isOnline, setIsOnline] = useState<boolean>(true);
  const [activeTab, setActiveTab] = useState<"active" | "completed">("active");
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate("/delivery/login");
  };

  const handleShareLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          alert(`Location shared! Lat: ${position.coords.latitude}, Lng: ${position.coords.longitude}`);
        },
        () => alert("Unable to retrieve location. Please check permissions.")
      );
    } else {
      alert("Geolocation is not supported by your browser.");
    }
  };

  const orders = dummyDashboardOrdersData as Order[];

  const filteredOrders = orders.filter((order) => {
    if (activeTab === "active") {
      return order.status === "Out for Delivery" || order.status === "Placed";
    }
    return order.status === "Delivered";
  });

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-2 px-3 py-2 rounded-lg transition-colors text-sm font-medium ${
      isActive
        ? "bg-emerald-50 text-white"
        : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
    }`;

  return (
    <div className="flex flex-col min-h-screen bg-white text-slate-800">
      
      {/* GLOBAL TOP NAVBAR */}
      <header className="sticky top-0 z-50 w-full bg-white border-b border-slate-200 
      shadow-sm backdrop-blur supports-[backdrop-filter]:bg-white/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between gap-4">
            
            {/* Left: Brand Logo & Desktop Nav */}
            <div className="flex items-center gap-8">
              <div className="flex items-center gap-2 font-bold text-lg text-emerald-600 shrink-0">
                <Truck className="w-6 h-6" />
                <span>Express Delivery</span>
              </div>
              
              <nav className="hidden md:flex items-center space-x-1">
                <NavLink to="/delivery" end className={linkClass}>
                  <LayoutDashboard className="w-4 h-4" />
                  <span>Dashboard</span>
                </NavLink>
              </nav>
            </div>

            {/* Right: Actions */}
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded-full border border-slate-200">
                <span className={`w-2.5 h-2.5 rounded-full ${isOnline ? "bg-emerald-500 animate-pulse" : "bg-slate-400"}`} />
                <span className="hidden xs:inline text-xs font-semibold tracking-wide text-slate-600">
                  {isOnline ? "ON DUTY" : "OFF DUTY"}
                </span>
              </div>

              <button 
                onClick={() => setIsOnline(!isOnline)}
                className={`text-xs font-semibold px-3 py-1.5 rounded-md transition-colors ${
                  isOnline 
                    ? "bg-slate-100 text-slate-700 hover:bg-slate-200" 
                    : "bg-emerald-600 text-white hover:bg-emerald-500"
                }`}
              >
                {isOnline ? "Go Offline" : "Go Online"}
              </button>

              <hr className="hidden md:block h-6 w-px bg-slate-200" />

              {/* Desktop User Details */}
              <div className="hidden md:flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 bg-slate-100 rounded-full text-emerald-600">
                    <User className="w-4 h-4" />
                  </div>
                  <div className="text-left leading-tight">
                    <p className="text-xs font-semibold text-slate-900">John Doe</p>
                    <p className="text-[10px] text-slate-500">#402</p>
                  </div>
                </div>
                
                <button 
                  onClick={handleLogout}
                  title="Log Out"
                  className="p-2 text-slate-400 hover:text-red-500 rounded-lg hover:bg-slate-50 transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>

              {/* Hamburger Button */}
              <button 
                className="p-2 rounded-md hover:bg-slate-100 md:hidden text-slate-600"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>

          </div>
        </div>

        {/* MOBILE MENU */}
        {isMenuOpen && (
          <div className="md:hidden border-b border-slate-200 bg-white px-4 py-4 space-y-4 shadow-inner">
            <nav className="flex flex-col space-y-1">
              <NavLink to="/delivery" end className={linkClass} onClick={() => setIsMenuOpen(false)}>
                <LayoutDashboard className="w-4 h-4" />
                <span>Dashboard</span>
              </NavLink>
            </nav>

            <div className="pt-4 border-t border-slate-200 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-slate-100 rounded-full text-emerald-600">
                  <User className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-900">John Doe</p>
                  <p className="text-xs text-slate-500">Driver #402</p>
                </div>
              </div>
              
              <button 
                onClick={handleLogout}
                className="flex items-center gap-2 px-3 py-2 text-xs font-medium text-red-600 border border-red-200 bg-red-50 rounded-lg hover:bg-red-100 transition-colors"
              >
                <LogOut className="w-4 h-4" />
                <span>Log Out</span>
              </button>
            </div>
          </div>
        )}
      </header>

      {/* CORE LAYOUT MANAGEMENT PLATFORM */}
      <main className="flex-1 p-4 sm:p-6 lg:p-8 bg-slate-50/50">
        <div className="mx-auto max-w-7xl space-y-6">
          
          {/* CONTROL SECTION (Tabs & Share Button Layout) */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
            {/* Filter Toggle Tabs */}
            <div className="flex p-1 bg-slate-100 rounded-lg border border-slate-200 w-full sm:w-auto">
              <button
                onClick={() => setActiveTab("active")}
                className={`flex-1 sm:flex-none px-4 py-2 text-sm font-medium rounded-md transition-all ${
                  activeTab === "active"
                    ? "bg-white text-slate-900 shadow-sm border border-slate-200/50"
                    : "text-slate-500 hover:text-slate-900"
                }`}
              >
                Active Orders
              </button>
              <button
                onClick={() => setActiveTab("completed")}
                className={`flex-1 sm:flex-none px-4 py-2 text-sm font-medium rounded-md transition-all ${
                  activeTab === "completed"
                    ? "bg-white text-slate-900 shadow-sm border border-slate-200/50"
                    : "text-slate-500 hover:text-slate-900"
                }`}
              >
                Completed
              </button>
            </div>

            {/* Positioned at flex-end */}
            <button
              onClick={handleShareLocation}
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-500 rounded-lg shadow transition-colors ml-auto"
            >
              <Share2 className="w-4 h-4" />
              <span>Share Location</span>
            </button>
          </div>

          {/* DYNAMIC ORDERS LIST DISPATCHER CONTAINER */}
          <div className="grid gap-4 sm:grid-cols-1 lg:grid-cols-2">
            {filteredOrders.length > 0 ? (
              filteredOrders.map((order) => {
                const totalItemCount = order.items.reduce((acc, item) => acc + item.quantity, 0);
                const isDelivered = order.status === "Delivered";

                return (
                  <div 
                    key={order.id} 
                    className="flex flex-col justify-between bg-white p-5 rounded-xl border border-slate-200 shadow-sm hover:border-slate-300 hover:shadow transition-all"
                  >
                    {/* Upper Metrics Card Section */}
                    <div className="flex items-start justify-between border-b border-slate-100 pb-4 mb-4">
                      <div>
                        <span className="text-xs font-mono text-slate-400 block uppercase tracking-wider">Order ID</span>
                        <h3 className="text-sm font-bold text-slate-900">{order.id}</h3>
                        <p className="text-xs text-slate-500 mt-0.5">{order.date}</p>
                      </div>

                      {/* Status Badging Structure */}
                      <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${
                        isDelivered 
                          ? "bg-emerald-50 text-emerald-700 border border-emerald-200" 
                          : "bg-amber-50 text-amber-700 border border-amber-200"
                      }`}>
                        {isDelivered ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Clock className="w-3.5 h-3.5" />}
                        <span>{order.status}</span>
                      </div>
                    </div>

                    {/* Order Details Body */}
                    <div className="space-y-4 flex-1">
                      {/* Address Configuration */}
                      <div className="flex gap-3">
                        <div className="p-2 bg-slate-50 rounded-lg text-emerald-600 border border-slate-200 self-start">
                          <MapPin className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider">{order.shippingAddress.label}</p>
                          <p className="text-sm text-slate-800 mt-0.5 font-medium">
                            {order.shippingAddress.address}, {order.shippingAddress.city}
                          </p>
                          <p className="text-xs text-slate-500">{order.shippingAddress.state}, {order.shippingAddress.zip}</p>
                        </div>
                      </div>

                      {/* Item Previews From Assets */}
                      <div className="flex items-center gap-2 overflow-x-auto py-1 scrollbar-none">
                        {order.items.map((item, idx) => (
                          <div key={idx} className="relative flex-shrink-0 group">
                            <img 
                              src={item.image} 
                              alt={item.product.name} 
                              className="w-12 h-12 rounded-lg object-cover border border-slate-200 bg-slate-50"
                            />
                            <span className="absolute -top-1.5 -right-1.5 bg-emerald-600 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-white shadow-sm">
                              {item.quantity}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Bottom Breakdown Grid */}
                    <div className="flex items-center justify-between border-t border-slate-100 pt-4 mt-4">
                      <div className="flex items-center gap-2 text-slate-500">
                        <Package className="w-4 h-4 text-emerald-600" />
                        <span className="text-xs font-medium">
                          {totalItemCount} {totalItemCount > 1 ? "items" : "item"}
                        </span>
                      </div>
                      <div className="text-right">
                        <span className="text-[10px] uppercase text-slate-400 block tracking-wider font-medium">Total Earnings</span>
                        <span className="text-base font-bold text-emerald-600">${order.totalAmount.toFixed(2)}</span>
                      </div>
                    </div>

                  </div>
                );
              })
            ) : (
              <div className="col-span-full py-12 text-center bg-white rounded-xl border border-slate-200 shadow-sm">
                <Package className="w-12 h-12 mx-auto text-slate-300 mb-2" />
                <p className="text-sm text-slate-500 font-medium">No {activeTab} orders available right now.</p>
              </div>
            )}
          </div>

          {/* Sub-page Injection Area */}
          <div className="pt-4">
            <Outlet />
          </div>
        </div>
      </main>

    </div>
  );
};

export default DeliveryLayout;