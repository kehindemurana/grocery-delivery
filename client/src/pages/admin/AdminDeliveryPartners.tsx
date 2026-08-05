import { useState } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { dummyDashboardOrdersData, assets } from "../../assets/assets"; 
import { 
  LayoutDashboard, 
  PlusCircle, 
  ShoppingBag, 
  ClipboardList, 
  Truck,
  Edit2, 
  Trash2, 
  Star,
  Phone,
  UserCheck,
  Plus,
  X
} from "lucide-react";

// Inline Sidebar Component matching your exact layout & tracking
const AdminSidebar = () => {
  const location = useLocation();

  const navigationItems = [
    { name: 'Dashboard', path: '/admin', icon: LayoutDashboard, current: location.pathname === '/admin' },
    { name: 'Add Product', path: '/admin/products/new', icon: PlusCircle, current: location.pathname === '/admin/products/new' },
    { name: 'Products', path: '/admin/products', icon: ShoppingBag, current: location.pathname === '/admin/products' }, 
    { name: 'Orders', path: '/admin/orders', icon: ClipboardList, current: location.pathname === '/admin/orders' },
    { name: 'Delivery Partners', path: '/admin/delivery-partners', icon: Truck, current: location.pathname === '/admin/delivery-partners' },
  ];

  return (
    <div className="w-64 h-screen bg-[#1B3022] text-white flex flex-col
      fixed left-0 top-0 shadow-xl border-r border-emerald-900/30 z-10 mt-15 pb-15">
      {/* Portal Branding Banner Header */}
      <div className="p-6 border-b border-emerald-800/60 flex flex-col gap-1">
        <h1 className="text-xl font-bold tracking-wide text-white">Admin Panel</h1>
       
      </div>

      {/* Primary Actions Navigation Link Items */}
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

      {/* Account Info Profile Block */}
      <div className="p-4 border-t border-emerald-800/60 flex items-center gap-3 bg-black/10">
        <div className="w-9 h-9 rounded-full bg-emerald-700 text-white flex
         items-center justify-center font-bold border border-emerald-500/30">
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

// Main Delivery Partners Dashboard Component
const AdminDeliveryPartner = () => {
  const navigate = useNavigate();
  
  // Modal State Management
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    vehicleType: "Bike",
    phone: "",
    rating: 5.0
  });

  // Dynamically derive initial state from dummy orders
  const [deliveryPartners, setDeliveryPartners] = useState(() => {
    const uniquePartnersMap = new Map();
    dummyDashboardOrdersData.forEach(order => {
      if (order.deliveryPartner && order.deliveryPartner.name) {
        uniquePartnersMap.set(order.deliveryPartner.name, {
          ...order.deliveryPartner,
          status: order.status === "Out for Delivery" ? "On Trip" : "Available",
          assignedOrderId: order.id
        });
      }
    });
    return Array.from(uniquePartnersMap.values());
  });

  // Handle dynamic form inputs
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === "rating" ? parseFloat(value) || 0 : value
    }));
  };

  // Process and prepend new partner into fleet sheet data
  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) return alert("Please fill in all fields.");

    const newPartner = {
      name: formData.name,
      vehicleType: formData.vehicleType,
      phone: formData.phone,
      rating: formData.rating,
      status: "Available",
      assignedOrderId: null
    };

    setDeliveryPartners(prev => [newPartner, ...prev]);
    setIsModalOpen(false); // Close Modal
    setFormData({ name: "", vehicleType: "Bike", phone: "", rating: 5.0 }); // Reset state
  };

  return (
    <div className="flex min-h-screen bg-gray-50 text-gray-800 antialiased">
      {/* Integrated Admin Sidebar panel layout wrapper */}
      <AdminSidebar />

      {/* Content Canvas Layout */}
      <main className="flex-1 ml-64 p-8">
        
        {/* Dynamic Context Header Bar Component */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8 pb-5 border-b border-gray-200">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 tracking-tight">Delivery Fleets & Logistics</h2>
            <p className="text-sm text-gray-500 mt-1">
              Manage on-field distribution, track carrier performance ratings, and assign transit operations.
            </p>
          </div>
          
          <button 
            onClick={() => setIsModalOpen(true)}
            className="inline-flex items-center justify-center gap-2 bg-[#1B3022] hover:bg-emerald-800 text-white font-medium px-4 py-2.5 rounded-lg shadow-sm transition-all active:scale-95 duration-150"
          >
            <Plus className="w-4 h-4" />
            <span className="text-sm">Add Partner</span>
          </button>
        </div>

        {/* Fleet Metrics Summary Grid Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
          <div className="bg-white p-5 rounded-xl border border-gray-200/80 shadow-sm flex items-center gap-4">
            <div className="p-3 bg-emerald-50 rounded-lg text-emerald-700">
              <Truck className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs text-gray-400 font-medium uppercase tracking-wider">Total Fleet Carriers</p>
              <h3 className="text-2xl font-bold text-gray-900">{deliveryPartners.length}</h3>
            </div>
          </div>
          <div className="bg-white p-5 rounded-xl border border-gray-200/80 shadow-sm flex items-center gap-4">
            <div className="p-3 bg-amber-50 rounded-lg text-amber-700">
              <UserCheck className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs text-gray-400 font-medium uppercase tracking-wider">Active On-Route</p>
              <h3 className="text-2xl font-bold text-gray-900">
                {deliveryPartners.filter(p => p.status === "On Trip").length}
              </h3>
            </div>
          </div>
          <div className="bg-white p-5 rounded-xl border border-gray-200/80 shadow-sm flex items-center gap-4">
            <div className="p-3 bg-indigo-50 rounded-lg text-indigo-700">
              <Star className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs text-gray-400 font-medium uppercase tracking-wider">Average Dispatch Rating</p>
              <h3 className="text-2xl font-bold text-gray-900">4.85 ★</h3>
            </div>
          </div>
        </div>

        {/* Data Courier Fleet Grid Sheet */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200/80 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 text-gray-500 font-semibold text-xs uppercase tracking-wider border-b border-gray-200">
                  <th className="py-4 px-6">Courier Identity</th>
                  <th className="py-4 px-6">Transit Vehicle Details</th>
                  <th className="py-4 px-6">Contact Number</th>
                  <th className="py-4 px-6">Satisfaction Score</th>
                  <th className="py-4 px-6">Duty Status</th>
                  <th className="py-4 px-6 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-sm font-normal">
                {deliveryPartners.map((partner, index) => (
                  <tr key={index} className="hover:bg-gray-50/50 transition-colors group">
                    {/* Item Identity Row Data block */}
                    <td className="py-4 px-6 flex items-center gap-4">
                      <div className="w-11 h-11 rounded-full bg-emerald-50 text-emerald-800 overflow-hidden flex items-center justify-center border border-emerald-100 shadow-sm flex-shrink-0 font-bold text-sm">
                        {partner.name ? partner.name.split(' ').map(n => n[0]).join('') : 'P'}
                      </div>
                      <div className="flex flex-col gap-0.5">
                        <span className="font-semibold text-gray-900">{partner.name}</span>
                        <span className="text-xs text-gray-400">ID: FC-PARTNER-0{index + 1}</span>
                      </div>
                    </td>

                    {/* Vehicle configuration details */}
                    <td className="py-4 px-6">
                      <span className="text-gray-700 font-medium">{partner.vehicleType}</span>
                    </td>

                    {/* Contact details */}
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-2 text-gray-600">
                        <Phone className="w-3.5 h-3.5 text-gray-400" />
                        <span className="font-mono text-xs">{partner.phone}</span>
                      </div>
                    </td>

                    {/* Rating and review scoring columns */}
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                        <span className="font-semibold text-gray-900">{(partner.rating || 0).toFixed(1)}</span>
                      </div>
                    </td>

                    {/* Operational Duty States badge */}
                    <td className="py-4 px-6">
                      <div className="flex flex-col gap-0.5">
                        <span className={`inline-flex items-center w-fit px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          partner.status === 'Available' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'
                        }`}>
                          {partner.status}
                        </span>
                        {partner.status === "On Trip" && (
                          <span className="text-[11px] text-gray-400 font-mono">
                            {partner.assignedOrderId}
                          </span>
                        )}
                      </div>
                    </td>

                    {/* Operational Actions Trigger Controls */}
                    <td className="py-4 px-6 text-center">
                      <div className="flex items-center justify-center gap-3">
                        <button 
                          onClick={() => navigate(`/admin/delivery-partners/edit/${index}`)}
                          className="p-1.5 rounded-md text-gray-500 hover:text-emerald-700 hover:bg-emerald-50 transition-colors"
                          title="Edit Operational Metrics"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button 
                          className="p-1.5 rounded-md text-gray-500 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                          title="Offboard Logistics Partner"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      {/* Add Partner Form Modal Interface Backdrop */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm transition-opacity duration-300">
          <div className="bg-white w-full max-w-md rounded-xl shadow-xl border border-gray-100 overflow-hidden transform scale-100 transition-all duration-300">
            
            {/* Modal Header Section */}
            <div className="flex items-center justify-between px-6 py-4 bg-gray-50 border-b border-gray-100">
              <div>
                <h3 className="text-lg font-bold text-gray-900">Register Delivery Partner</h3>
                <p className="text-xs text-gray-400">Onboard a new distribution asset</p>
              </div>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="p-1.5 rounded-md text-gray-400 hover:text-gray-600 hover:bg-gray-200/50 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body Form Elements */}
            <form onSubmit={handleFormSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">
                  Courier Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  placeholder="e.g. John Doe"
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 transition-all"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">
                    Vehicle Type
                  </label>
                  <select
                    name="vehicleType"
                    value={formData.vehicleType}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm bg-white focus:outline-none focus:border-emerald-600 transition-all"
                  >
                    <option value="Bike">Bike</option>
                    <option value="Scooter">Scooter</option>
                    <option value="Mini-Truck">Mini-Truck</option>
                    <option value="Van">Van</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">
                    Initial Rating
                  </label>
                  <input
                    type="number"
                    name="rating"
                    step="0.1"
                    min="1.0"
                    max="5.0"
                    value={formData.rating}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-emerald-600 transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">
                  Contact Number
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  required
                  placeholder="+1 (555) 000-0000"
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm font-mono focus:outline-none focus:border-emerald-600 transition-all"
                />
              </div>

              {/* Action Trigger Row */}
              <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 text-sm font-medium text-gray-500 hover:text-gray-700 bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-lg transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-sm font-medium text-white bg-[#1B3022] hover:bg-emerald-800 rounded-lg shadow-sm transition-colors"
                >
                  Save Partner
                </button>
              </div>
            </form>

          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDeliveryPartner;