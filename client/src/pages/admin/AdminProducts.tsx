import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { dummyProducts, categoriesData } from "../../assets/assets"; 
import { 
  LayoutDashboard, 
  PlusCircle, 
  ShoppingBag, 
  ClipboardList, 
  Truck,
  Edit2, 
  Trash2, 
  Layers, 
  Plus,
  Star,
  Search,
  Package,
  AlertTriangle
} from "lucide-react";

// Fixed Sidebar Component with strict path evaluations
const AdminSidebar = () => {
  // Navigation schema array — stripped out custom current logic 
  // to let React Router handle exact matching flawlessly.
  const navigationItems = [
    { name: 'Dashboard', path: '/admin', icon: LayoutDashboard, exact: true },
    { name: 'Add Product', path: '/admin/products/new', icon: PlusCircle, exact: true },
    { name: 'Products', path: '/admin/products', icon: ShoppingBag, exact: true }, 
    { name: 'Orders', path: '/admin/orders', icon: ClipboardList, exact: true },
    { name: 'Delivery Partners', path: '/admin/delivery-partners', icon: Truck, exact: true },
  ];

  return (
    <div className="w-64 h-screen bg-[#1B3022] text-white flex flex-col 
    fixed left-0 top-0 shadow-xl border-r border-emerald-900/30 z-20 mt-15 pb-15">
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
              // The 'end' prop ensures the link is ONLY active if the path matches exactly
              end={item.exact}
              className={({ isActive }) =>
                `flex items-center gap-4 px-4 py-3 rounded-lg transition-all duration-200 group ${
                  isActive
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

// Alternative Card Deck Grid Layout Component
const AdminProducts = () => {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  // Clean duplicate visible categories out of the raw asset lists
  const uniqueCategories = [
    { name: "All Categories", slug: "all" },
    ...categoriesData.filter((value, index, self) =>
      index === self.findIndex((t) => t.slug === value.slug)
    )
  ];

  // Filtering Logic Engine
  const filteredProducts = dummyProducts.filter(product => {
    const matchesCategory = selectedCategory === "all" || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          product._id.includes(searchQuery);
    return matchesCategory && matchesSearch;
  });

  // KPI Quick Analytics Summary Cards 
  const totalProductsCount = dummyProducts.length;
  const lowStockCount = dummyProducts.filter(p => p.stock <= 12).length;
  const organicCount = dummyProducts.filter(p => p.isOrganic).length;

  return (
    <div className="flex min-h-screen bg-slate-50 text-gray-800 antialiased">
      <AdminSidebar />

      {/* Content Canvas Layout */}
      <main className="flex-1 ml-64 p-8">
        
        {/* Modern Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between
         gap-6 mb-8 pb-6 border-b border-gray-200">
          <div>
            <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">Product Studio</h2>
            <p className="text-sm text-gray-500 mt-1">
              Visual grid pipeline module. Showcase, review metrics, and modify active inventory items.
            </p>
          </div>
          
          <button 
            onClick={() => navigate("/admin/products/new")}
            className="inline-flex items-center justify-center gap-2 bg-[#1B3022] hover:bg-emerald-800 text-white font-semibold px-5 py-3 rounded-xl shadow-md shadow-emerald-950/10 transition-all active:scale-95 duration-150 self-start lg:self-auto"
          >
            <Plus className="w-5 h-5" />
            <span className="text-sm">Create Product</span>
          </button>
        </div>

        {/* Dashboard Quick Counter Strips */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-8">
          <div className="bg-white p-5 rounded-xl border border-gray-200/80 shadow-sm flex items-center gap-4">
            <div className="p-3 rounded-lg bg-emerald-50 text-emerald-700"><Package className="w-6 h-6" /></div>
            <div>
              <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider">Total Items</p>
              <h4 className="text-xl font-bold text-gray-900">{totalProductsCount} Products</h4>
            </div>
          </div>
          <div className="bg-white p-5 rounded-xl border border-gray-200/80 shadow-sm flex items-center gap-4">
            <div className="p-3 rounded-lg bg-amber-50 text-amber-700"><AlertTriangle className="w-6 h-6" /></div>
            <div>
              <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider">Low Stock Warnings</p>
              <h4 className="text-xl font-bold text-gray-900">{lowStockCount} Units Flagged</h4>
            </div>
          </div>
          <div className="bg-white p-5 rounded-xl border border-gray-200/80 shadow-sm flex items-center gap-4">
            <div className="p-3 rounded-lg bg-blue-50 text-blue-700"><Layers className="w-6 h-6" /></div>
            <div>
              <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider">Organic Line</p>
              <h4 className="text-xl font-bold text-gray-900">{organicCount} Farm Verified</h4>
            </div>
          </div>
        </div>

        {/* Filters and Utilities Control Center Bar */}
        <div className="bg-white p-4 rounded-xl border border-gray-200/80 shadow-sm mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          {/* Active search pill wrapper */}
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input 
              type="text"
              placeholder="Search product inventory name or ID..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 text-sm bg-gray-50 border border-gray-200 rounded-lg outline-none focus:border-emerald-600 focus:bg-white transition-all"
            />
          </div>

          {/* Scannable Horizontally Scrolling Categories Active Bar Selector */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1 max-w-full lg:max-w-xl">
            {uniqueCategories.map((cat) => (
              <button
                key={cat.slug}
                onClick={() => setSelectedCategory(cat.slug)}
                className={`text-xs font-semibold px-3 py-2 rounded-lg whitespace-nowrap capitalize transition-all ${
                  selectedCategory === cat.slug
                    ? "bg-emerald-800 text-white shadow-sm"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200/70"
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Card Matrix Grid */}
        {filteredProducts.length === 0 ? (
          <div className="bg-white border rounded-xl p-16 text-center border-dashed border-gray-300">
            <Package className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <h3 className="text-base font-bold text-gray-700">No matching products found</h3>
            <p className="text-xs text-gray-400 mt-1">Try expanding your filter scope or verify search characters.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => {
              // Safe stock percentage math assuming base threshold max criteria is 30 units
              const stockPercentage = Math.min((product.stock / 30) * 100, 100);

              return (
                <div key={product._id} className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col group relative">
                  
                  {/* Badges Floating Overlay Wrapper */}
                  <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
                    {product.isOrganic && (
                      <span className="bg-emerald-600 text-white text-[10px] uppercase font-extrabold px-2 py-0.5 rounded-md tracking-wider shadow-sm flex items-center gap-0.5">
                        🍃 Organic
                      </span>
                    )}
                    {product.discount > 0 && (
                      <span className="bg-rose-600 text-white text-[10px] font-extrabold px-2 py-0.5 rounded-md tracking-wider shadow-sm">
                        -{product.discount}% OFF
                      </span>
                    )}
                  </div>

                  {/* Thumbnail Banner Block Frame */}
                  <div className="w-full h-44 bg-gray-50 border-b border-gray-100 overflow-hidden relative">
                    <img 
                      src={product.image} 
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>

                  {/* Body Metrics Card Block */}
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between text-xs text-gray-400 mb-1">
                        <span className="font-mono uppercase">ID: {product._id}</span>
                        <span className="bg-gray-100 text-gray-700 font-semibold px-2 py-0.5 rounded capitalize">{product.category}</span>
                      </div>
                      
                      <h3 className="font-bold text-gray-900 text-sm line-clamp-2 min-h-[40px] group-hover:text-emerald-900 transition-colors">
                        {product.name}
                      </h3>

                      {/* Ratings Engine Display */}
                      <div className="flex items-center gap-1 mt-2 text-xs">
                        <div className="flex items-center text-amber-500">
                          <Star className="w-3 h-3 fill-amber-500" />
                          <span className="ml-1 font-bold text-gray-800">{product.rating > 0 ? product.rating : "N/A"}</span>
                        </div>
                        <span className="text-gray-400">({product.reviewCount} reviews)</span>
                      </div>
                    </div>

                    {/* Footer Row Pricing & Dynamic Progress Monitor */}
                    <div className="mt-5 pt-4 border-t border-gray-100">
                      <div className="flex items-baseline justify-between mb-3">
                        <div className="flex items-baseline gap-1.5">
                          <span className="text-lg font-black text-gray-900">${product.price.toFixed(2)}</span>
                          {product.discount > 0 && (
                            <span className="text-xs text-gray-400 line-through">${product.originalPrice.toFixed(2)}</span>
                          )}
                        </div>
                        <span className="text-xs font-medium text-gray-400">per {product.unit}</span>
                      </div>

                      {/* Dynamic Inventory Progress Slider */}
                      <div className="space-y-1">
                        <div className="flex items-center justify-between text-xs font-semibold">
                          <span className={product.stock <= 12 ? "text-rose-600" : "text-gray-500"}>
                            {product.stock} units stock
                          </span>
                          <span className="text-gray-400 text-[10px]">{Math.round(stockPercentage)}% capacity</span>
                        </div>
                        <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                          <div 
                            className={`h-full rounded-full transition-all ${
                              product.stock <= 12 ? "bg-rose-500" : "bg-emerald-600"
                            }`}
                            style={{ width: `${stockPercentage}%` }}
                          />
                        </div>
                      </div>

                      {/* Administrative Quick Controls Panel Group */}
                      <div className="grid grid-cols-2 gap-2 mt-4 pt-1">
                        <button 
                          onClick={() => navigate(`/admin/products/${product._id}/edit`)}
                          className="flex items-center justify-center gap-1 text-xs font-medium py-2 rounded-lg bg-gray-50 hover:bg-emerald-50 text-gray-700 hover:text-emerald-800 border border-gray-200 hover:border-emerald-200 transition-colors"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                          <span>Edit</span>
                        </button>
                        <button 
                          className="flex items-center justify-center gap-1 text-xs font-medium py-2 rounded-lg bg-gray-50 hover:bg-rose-50 text-gray-700 hover:text-rose-700 border border-gray-200 hover:border-rose-200 transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Delete</span>
                        </button>
                      </div>

                    </div>
                  </div>

                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
};

export default AdminProducts;