import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { dummyProducts } from "../../assets/assets"; 
import { 
  LayoutDashboard, 
  PlusCircle, 
  ShoppingBag, 
  ClipboardList, 
  Truck,
  Edit2, 
  Trash2, 
  Layers, 
  Plus 
} from "lucide-react";

// Inline Sidebar Component
const AdminSidebar = () => {
  const location = useLocation();

  // Exactly matching your specific structural schema array layout
  const navigationItems = [
    { name: 'Dashboard', path: '/admin', icon: LayoutDashboard, current: location.pathname === '/admin' },
    { name: 'Add Product', path: '/admin/products/new', icon: PlusCircle, current: location.pathname === '/admin/products/new' },
    { name: 'Products', path: '/admin/products/new', icon: ShoppingBag, current: location.pathname === '/admin/products' }, 
    { name: 'Orders', path: '/admin/orders', icon: ClipboardList, current: location.pathname === '/admin/orders' },
    { name: 'Delivery Partners', path: '/admin/delivery-partners', icon: Truck, current: location.pathname === '/admin/delivery-partners' },
  ];

  return (
    <div className="w-64 h-screen bg-[#1B3022] text-white flex 
    flex-col fixed left-0 top-0 shadow-xl border-r border-emerald-900/30 mt-15 pb-15">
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

// Main Products Dashboard Catalog Component
const AdminProducts = () => {
  const navigate = useNavigate();

  return (
    <div className="flex min-h-screen bg-gray-50 text-gray-800 antialiased">
      {/* Integrated Admin Sidebar panel layout wrapper */}
      <AdminSidebar />

      {/* Content Canvas Layout (Pushed right to clear room for the 64w Sidebar panel) */}
      <main className="flex-1 ml-64 p-8">
        
        {/* Dynamic Context Header Bar Component */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8 pb-5 border-b border-gray-200">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 tracking-tight">Active Product Catalog</h2>
            <p className="text-sm text-gray-500 mt-1">
              Browse, modify details, and manage inventory metrics for your available catalog.
            </p>
          </div>
          
          <button 
            onClick={() => navigate("/admin/products/new")}
            className="inline-flex items-center justify-center gap-2 bg-[#1B3022] hover:bg-emerald-800 text-white font-medium px-4 py-2.5 rounded-lg shadow-sm transition-colors active:scale-95 duration-150"
          >
            <Plus className="w-4 h-4" />
            <span className="text-sm">Create Product</span>
          </button>
        </div>

        {/* Data Catalog Element Grid Sheet */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200/80 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 text-gray-500 font-semibold text-xs uppercase tracking-wider border-b border-gray-200">
                  <th className="py-4 px-6">Product Details</th>
                  <th className="py-4 px-6">Category</th>
                  <th className="py-4 px-6">Price</th>
                  <th className="py-4 px-6">Stock Status</th>
                  <th className="py-4 px-6 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-sm font-normal">
                {dummyProducts.map((product) => (
                  <tr key={product._id} className="hover:bg-gray-50/50 transition-colors group">
                    {/* Item Identity Row Data block */}
                    <td className="py-4 px-6 flex items-center gap-4">
                      <div className="w-12 h-12 rounded-lg bg-gray-100 overflow-hidden 
                      flex items-center justify-center border border-gray-200/60 shadow-sm flex-shrink-0">
                        <img 
                          src={product.image} 
                          alt={product.name} 
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200" 
                        />
                      </div>
                      <div className="flex flex-col gap-0.5">
                        <span className="font-semibold text-gray-900 line-clamp-1">{product.name}</span>
                        <span className="text-xs text-gray-400 font-mono">ID: {product._id} · Unit: {product.unit}</span>
                      </div>
                    </td>

                    {/* Taxonomy Badge column */}
                    <td className="py-4 px-6">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md 
                      text-xs font-medium bg-gray-100 text-gray-700 capitalize">
                        <Layers className="w-3 h-3 text-gray-400" />
                        {product.category}
                      </span>
                    </td>

                    {/* Numeric Value Column block */}
                    <td className="py-4 px-6">
                      <div className="flex flex-col">
                        <span className="font-semibold text-gray-900">${product.price.toFixed(2)}</span>
                        {product.discount > 0 && (
                          <span className="text-xs text-emerald-600 font-medium">-{product.discount}% Off</span>
                        )}
                      </div>
                    </td>

                    {/* Inventory metrics monitor block */}
                    <td className="py-4 px-6">
                      <div className="flex flex-col gap-1">
                        <span className={`inline-flex items-center w-fit px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          product.stock > 5 ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'
                        }`}>
                          {product.stock} units left
                        </span>
                        {product.isOrganic && (
                          <span className="text-[11px] text-emerald-700 font-medium tracking-wide flex items-center gap-0.5">
                            🍃 Certified Organic
                          </span>
                        )}
                      </div>
                    </td>

                    {/* Command Triggers Panel */}
                    <td className="py-4 px-6 text-center">
                      <div className="flex items-center justify-center gap-3">
                        <button 
                          onClick={() => navigate(`/admin/products/${product._id}/edit`)}
                          className="p-1.5 rounded-md text-gray-500 hover:text-emerald-700 hover:bg-emerald-50 transition-colors"
                          title="Edit Details"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button 
                          className="p-1.5 rounded-md text-gray-500 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                          title="Delete Item"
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
    </div>
  );
};

export default AdminProducts;