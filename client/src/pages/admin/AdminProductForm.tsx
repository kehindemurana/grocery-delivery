import React, { useState, useEffect } from "react";
import { useParams, useNavigate, Link, NavLink } from "react-router-dom";
import { toast } from "react-hot-toast";
import { 
  ArrowLeft, 
  Upload, 
  Loader2,
  LayoutDashboard, 
  PlusCircle, 
  ShoppingBag, 
  ClipboardList, 
  Truck
} from "lucide-react";
import { categoriesData, dummyProducts } from "../../assets/assets"; // Adjust path based on your file tree

// Fixed Sidebar Component with strict path evaluations
const AdminSidebar = () => {
  const navigationItems = [
    { name: 'Dashboard', path: '/admin', icon: LayoutDashboard, exact: true },
    { name: 'Add Product', path: '/admin/products/new', icon: PlusCircle, exact: true },
    { name: 'Products', path: '/admin/products', icon: ShoppingBag, exact: true }, 
    { name: 'Orders', path: '/admin/orders', icon: ClipboardList, exact: true },
    { name: 'Delivery Partners', path: '/admin/delivery-partners', icon: Truck, exact: true },
  ];

  return (
    <div className="w-64 h-screen bg-[#1B3022] text-white 
    flex flex-col fixed left-0 top-0 shadow-xl border-r border-emerald-900/30
     z-20 mt-15 pb-15">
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

const AdminProductForm = () => {
  const { id } = useParams(); // Retrieves ID if route is /admin/products/:id/edit
  const navigate = useNavigate();
  const isEditMode = Boolean(id);

  // Form State matching the schema inside dummyProducts
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    originalPrice: "",
    unit: "piece",
    category: "",
    discount: 0,
    stock: 15,
    isOrganic: false,
    image: null,
  });

  const [imagePreview, setImagePreview] = useState(null);
  const [loading, setLoading] = useState(false);

  // Extract unique categories from categoriesData for the select dropdown
  const uniqueCategories = Array.from(
    new Set(categoriesData.map((cat) => cat.slug))
  ).map((slug) => {
    return categoriesData.find((cat) => cat.slug === slug);
  });

  // Load existing product data if we are in Edit Mode
  useEffect(() => {
    if (isEditMode) {
      const productToEdit = dummyProducts.find((p) => p._id === id);
      
      if (productToEdit) {
        setFormData({
          name: productToEdit.name,
          price: productToEdit.price,
          originalPrice: productToEdit.originalPrice,
          unit: productToEdit.unit,
          category: productToEdit.category,
          discount: productToEdit.discount,
          stock: productToEdit.stock,
          isOrganic: productToEdit.isOrganic,
          image: productToEdit.image, 
        });
        setImagePreview(productToEdit.image);
      } else {
        toast.error("Product not found");
        navigate("/admin/products/new"); 
      }
    }
  }, [id, isEditMode, navigate]);

  // Handle standard input changes
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  // Handle local image file uploading preview
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData((prev) => ({ ...prev, image: file }));
      setImagePreview(URL.createObjectURL(file));
    }
  };

  // Form Submit Execution
  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    // Form Validation checking
    if (!formData.name || !formData.price || !formData.category) {
      toast.error("Please fill in all required fields.");
      setLoading(false);
      return;
    }

    // Format fields correctly to match dataset structures
    const submissionData = {
      ...formData,
      _id: isEditMode ? id : Math.random().toString(36).substr(2, 9),
      price: parseFloat(formData.price),
      originalPrice: formData.originalPrice ? parseFloat(formData.originalPrice) : parseFloat(formData.price),
      discount: parseInt(formData.discount) || 0,
      stock: parseInt(formData.stock) || 0,
      rating: isEditMode ? dummyProducts.find(p => p._id === id)?.rating || 0 : 0,
      reviewCount: isEditMode ? dummyProducts.find(p => p._id === id)?.reviewCount || 0 : 0,
    };

    // Simulate API Network Request delay
    setTimeout(() => {
      console.log("Submitted Product Payload Data:", submissionData);
      setLoading(false);
      
      toast.success(
        isEditMode ? "Product updated successfully!" : "Product created successfully!"
      );
      
      // Navigate back to Admin Dashboard/Product List index
      navigate("/admin");
    }, 1200);
  };

  return (
    <div className="flex min-h-screen bg-slate-50 text-gray-800 antialiased">
      <AdminSidebar />

      {/* Content Canvas Layout with explicit Left Margin to respect fixed Sidebar space */}
      <main className="flex-1 ml-64 p-8">
        <div className="max-w-4xl mx-auto p-8 bg-white rounded-2xl border border-gray-200/80 shadow-sm">
          
          {/* Form Header */}
          <div className="flex items-center justify-between mb-8 pb-4 border-b border-gray-100">
            <div className="flex items-center gap-3">
              <Link
                to="/admin"
                className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-600"
              >
                <ArrowLeft size={20} />
              </Link>
              <div>
                <h1 className="text-2xl font-bold text-gray-900 tracking-tight">
                  {isEditMode ? "Modify Existing Product" : "Add New Stock Inventory"}
                </h1>
                <p className="text-sm text-gray-500 mt-0.5">
                  {isEditMode ? "Update details for this product catalog profile." : "Fill details to launch fresh product assets into layout listings."}
                </p>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              {/* Left Column: Image Management Panel */}
              <div className="md:col-span-1 space-y-4">
                <label className="block text-sm font-semibold text-gray-700">Product Banner Image</label>
                <div className="border-2 border-dashed border-gray-200 rounded-xl p-4 text-center hover:border-emerald-700 transition-colors relative group flex flex-col items-center justify-center min-h-[260px] bg-gray-50/50">
                  {imagePreview ? (
                    <div className="w-full h-full relative aspect-square rounded-lg overflow-hidden">
                      <img
                        src={imagePreview}
                        alt="Preview"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <label className="cursor-pointer bg-white text-gray-800 px-3 py-1.5 rounded-md text-sm font-medium shadow-sm hover:bg-gray-50">
                          Change Image
                          <input type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
                        </label>
                      </div>
                    </div>
                  ) : (
                    <label className="cursor-pointer flex flex-col items-center justify-center space-y-2 w-full h-full py-12">
                      <div className="p-3 bg-white rounded-full text-gray-400 group-hover:text-emerald-800 group-hover:shadow-sm border border-gray-100 transition-all">
                        <Upload size={24} />
                      </div>
                      <span className="text-sm text-gray-600 font-medium">Upload asset image</span>
                      <span className="text-xs text-gray-400">PNG, JPG or WEBP up to 2MB</span>
                      <input type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
                    </label>
                  )}
                </div>
              </div>

              {/* Right Column: Meta Form Core Information Inputs */}
              <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                {/* Product Name */}
                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Product Title / Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g., Organic Honey Crisp Apples - 500g"
                    className="w-full px-3 py-2 text-sm bg-gray-50/50 border border-gray-200 rounded-lg outline-none focus:border-emerald-600 focus:bg-white transition-all"
                    required
                  />
                </div>

                {/* Category Dropdown Selection mapped from assets.tsx */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Store Department Category *</label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    className="w-full px-3 py-2 text-sm bg-gray-50/50 border border-gray-200 rounded-lg outline-none focus:border-emerald-600 focus:bg-white transition-all capitalize"
                    required
                  >
                    <option value="">Select Department</option>
                    {uniqueCategories.map((cat) => (
                      <option key={cat.slug} value={cat.slug}>
                        {cat.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Measurement Unit */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Sale Unit Metric *</label>
                  <select
                    name="unit"
                    value={formData.unit}
                    onChange={handleChange}
                    className="w-full px-3 py-2 text-sm bg-gray-50/50 border border-gray-200 rounded-lg outline-none focus:border-emerald-600 focus:bg-white transition-all"
                  >
                    <option value="loaf">Loaf</option>
                    <option value="gal">Gallon (gal)</option>
                    <option value="box">Box Pack</option>
                    <option value="pkt">Packet (pkt)</option>
                    <option value="bottle">Bottle</option>
                    <option value="can">Can</option>
                    <option value="kg">Kilogram (kg)</option>
                    <option value="bag">Bag</option>
                    <option value="dz">Dozen (dz)</option>
                    <option value="jar">Jar</option>
                    <option value="piece">Piece</option>
                    <option value="tub">Tub</option>
                  </select>
                </div>

                {/* Active Shelf Price */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Current Retail Price ($) *</label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    name="price"
                    value={formData.price}
                    onChange={handleChange}
                    placeholder="0.00"
                    className="w-full px-3 py-2 text-sm bg-gray-50/50 border border-gray-200 rounded-lg outline-none focus:border-emerald-600 focus:bg-white transition-all"
                    required
                  />
                </div>

                {/* Original Standard Base Price */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Original Price ($) <span className="text-gray-400 font-normal text-xs">(Before markdown)</span></label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    name="originalPrice"
                    value={formData.originalPrice}
                    onChange={handleChange}
                    placeholder="0.00"
                    className="w-full px-3 py-2 text-sm bg-gray-50/50 border border-gray-200 rounded-lg outline-none focus:border-emerald-600 focus:bg-white transition-all"
                  />
                </div>

                {/* Current Discount Percent */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Markdown Discount (%)</label>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    name="discount"
                    value={formData.discount}
                    onChange={handleChange}
                    className="w-full px-3 py-2 text-sm bg-gray-50/50 border border-gray-200 rounded-lg outline-none focus:border-emerald-600 focus:bg-white transition-all"
                  />
                </div>

                {/* Total Stock Volume */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Warehouse Stock Units</label>
                  <input
                    type="number"
                    min="0"
                    name="stock"
                    value={formData.stock}
                    onChange={handleChange}
                    className="w-full px-3 py-2 text-sm bg-gray-50/50 border border-gray-200 rounded-lg outline-none focus:border-emerald-600 focus:bg-white transition-all"
                  />
                </div>

                {/* Organic Attribute Flag Checkbox */}
                <div className="sm:col-span-2 flex items-center h-10 mt-2">
                  <label className="relative flex items-center cursor-pointer select-none">
                    <input
                      type="checkbox"
                      name="isOrganic"
                      checked={formData.isOrganic}
                      onChange={handleChange}
                      className="w-4 h-4 accent-emerald-800 text-white border-gray-300 rounded focus:ring-emerald-700"
                    />
                    <span className="ml-2.5 text-sm font-medium text-gray-700">
                      Tag as 100% Certified Farm Organic Product
                    </span>
                  </label>
                </div>

              </div>
            </div>

            {/* Action Panel Buttons Layout Footer */}
            <div className="flex items-center justify-end gap-3 pt-6 border-t border-gray-100">
              <button
                type="button"
                onClick={() => navigate("/admin")}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 focus:outline-none"
                disabled={loading}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex items-center gap-2 px-5 py-2 text-sm font-medium text-white bg-[#1B3022] hover:bg-emerald-800 rounded-lg focus:outline-none disabled:opacity-70 transition-colors shadow-sm"
                disabled={loading}
              >
                {loading && <Loader2 className="animate-spin" size={16} />}
                {isEditMode ? "Save Catalog Update" : "Publish to FreshCart Store"}
              </button>
            </div>
          </form>

        </div>
      </main>
    </div>
  );
};

export default AdminProductForm;