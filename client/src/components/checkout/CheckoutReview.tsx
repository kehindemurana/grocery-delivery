import { MapPin, ShoppingBag, CreditCard, ArrowLeft, CheckCircle } from "lucide-react";

// Address TypeScript Interface matching your schema
interface Address {
  _id: string;
  label: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  isDefault: boolean | string;
  lat: number;
  long: number;
}

// Cart Item Interface (adjust fields if yours differ slightly)
interface CartItem {
  _id: string;
  name: string;
  price: number;
  quantity: number;
  image?: string;
}

interface CheckoutReviewProps {
  address: Address;
  items: CartItem[];
  handlePlaceOrder: () => Promise<void> | void; // Adjusted to capture your real handler
  setStep: React.Dispatch<React.SetStateAction<"address" | "payment" | "review">>;
  paymentMethod: string;
  currency?: string;
}

const CheckoutReview = ({
  address,
  items,
  handlePlaceOrder,
  setStep,
  paymentMethod,
  currency = "$"
}: CheckoutReviewProps) => {
  return (
    <div className="space-y-6">
      
      {/* 1. Review Header */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <h2 className="text-lg font-semibold text-app-green mb-1">Review Your Order</h2>
        <p className="text-xs text-app-text-light">
          Please double-check your shipping details and items before finalizing your purchase.
        </p>

        <hr className="my-5 border-gray-100" />

        <div className="grid sm:grid-cols-2 gap-6">
          {/* Shipping Address Summary Snapshot */}
          <div className="space-y-2">
            <div className="flex items-center gap-1.5 text-sm font-semibold text-slate-800">
              <MapPin className="size-4 text-app-green" />
              <span>Shipping Address</span>
            </div>
            <div className="text-xs text-slate-600 bg-slate-50 p-3 rounded-xl space-y-0.5">
              <p className="font-medium text-slate-800">{address.label}</p>
              <p>{address.address}</p>
              <p>{address.city}, {address.state} {address.zip}</p>
            </div>
          </div>

          {/* Payment Method Summary Snapshot */}
          <div className="space-y-2">
            <div className="flex items-center gap-1.5 text-sm font-semibold text-slate-800">
              <CreditCard className="size-4 text-app-green" />
              <span>Payment Details</span>
            </div>
            <div className="text-xs text-slate-600 bg-slate-50 p-3 rounded-xl flex flex-col justify-center min-h-[74px]">
              <p className="font-medium text-slate-800 capitalize">
                {paymentMethod === "cod" ? "Cash on Delivery" : `${paymentMethod} Card`}
              </p>
              <p className="text-app-text-light mt-0.5">Transaction processed securely.</p>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Items Review List */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <div className="flex items-center gap-2 mb-4">
          <ShoppingBag className="size-4 text-app-green" />
          <h3 className="text-sm font-semibold text-slate-800">
            Your Cart Items ({items.reduce((acc, item) => acc + item.quantity, 0)})
          </h3>
        </div>

        <div className="divide-y divide-gray-100 max-h-60 overflow-y-auto pr-2 custom-scrollbar">
         {items.map((item) => {
  // 1. Resolve variables cleanly to support both flat products and nested order products
  const imageSrc = item.image || item.product?.image || item.product?.imageUrl;
  const productName = item.name || item.product?.name || "Unknown Product";
  const productPrice = item.price !== undefined ? item.price : (item.product?.price || 0);

  return (
    <div key={item._id || item.product?.id} className="flex items-center justify-between py-3 first:pt-0 last:pb-0">
      <div className="flex items-center gap-3">
        {imageSrc ? (
          <img 
            src={imageSrc} 
            alt={productName} 
            className="size-12 rounded-xl object-cover bg-gray-50 border border-gray-100" 
          />
        ) : (
          <div className="size-12 rounded-xl bg-slate-100 flex items-center justify-center text-slate-400 font-medium text-xs">
            Img
          </div>
        )}
        <div>
          {/* 2. Use the dynamically resolved variable */}
          <h4 className="text-xs font-semibold text-slate-800 line-clamp-1">{productName}</h4>
          <p className="text-[11px] text-app-text-light mt-0.5">
            {/* 3. Use the dynamically resolved variable */}
            Qty: {item.quantity} &times; {currency}{productPrice.toFixed(2)}
          </p>
        </div>
      </div>
      <span className="text-xs font-semibold text-slate-800">
        {/* 4. Use the dynamically resolved variable for item total */}
        {currency}{(productPrice * item.quantity).toFixed(2)}
      </span>
    </div>
  );
})}
        </div>
      </div>

      {/* 3. Navigation Buttons */}
      <div className="flex items-center justify-between gap-4">
        <button
          onClick={() => setStep("payment")}
          className="flex items-center gap-1.5 px-5 py-3 border border-gray-200 text-slate-600 hover:bg-slate-50 font-medium text-sm rounded-xl transition-all"
        >
          <ArrowLeft className="size-4" /> Back to Payment
        </button>

        <button
          onClick={handlePlaceOrder}
          className="w-full sm:w-auto flex items-center justify-center gap-1.5 px-10 py-3 bg-app-green hover:bg-opacity-95 text-white font-semibold text-sm rounded-xl shadow-sm transition-all"
        >
          <CheckCircle className="size-4" /> Complete Order
        </button>
      </div>
    </div>
  );
};

export default CheckoutReview;