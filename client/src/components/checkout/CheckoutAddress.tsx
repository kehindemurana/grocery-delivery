import { MapPin, Plus, CheckCircle2, ArrowRight } from "lucide-react";

// Address TypeScript Interface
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

// User TypeScript Interface
interface User {
  addresses?: Address[];
}

// Updated Props Interface to include setStep
interface CheckoutAddressProps {
  address: Address;
  setAddress: React.Dispatch<React.SetStateAction<Address>>;
  user: User | null;
  setStep: React.Dispatch<React.SetStateAction<"address" | "payment" | "review" | any>>;
}

const CheckoutAddress = ({ address, setAddress, user, setStep }: CheckoutAddressProps) => {
  // Dynamically pull from the user prop, fallback to empty array if undefined
  const availableAddresses: Address[] = user?.addresses || [];

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-lg font-semibold text-app-green">Select Delivery Address</h2>
            <p className="text-xs text-app-text-light mt-0.5">Choose where you want your order delivered</p>
          </div>
          
          {/* Add New Address Button */}
          <button className="flex items-center gap-1 text-xs font-semibold text-app-green border border-app-green/20 hover:bg-app-green/5 px-3 py-1.5 rounded-xl transition-all">
            <Plus className="size-3.5" /> New Address
          </button>
        </div>

        {/* Address Selection Cards Grid */}
        {availableAddresses.length === 0 ? (
          <div className="text-center py-8 text-sm text-app-text-light">
            No addresses found. Click "New Address" to add one.
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 gap-4">
            {availableAddresses.map((addr) => {
              const isSelected = address?._id === addr._id;

              return (
                <div
                  key={addr._id}
                  onClick={() => setAddress(addr)}
                  className={`relative p-4 rounded-xl border-2 cursor-pointer transition-all flex flex-col justify-between ${
                    isSelected
                      ? "border-app-green bg-app-green-light/5 shadow-sm"
                      : "border-gray-100 hover:border-gray-200 bg-white"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="flex items-center gap-1.5 text-sm font-semibold text-slate-800">
                        <MapPin className={`size-4 ${isSelected ? "text-app-green" : "text-app-text-light"}`} />
                        {addr.label}
                      </span>
                      
                      {isSelected && (
                        <CheckCircle2 className="size-4 text-app-green fill-app-green/10" />
                      )}
                    </div>
                    
                    <p className="text-xs text-slate-600 line-clamp-2 mb-1">
                      {addr.address}
                    </p>
                    <p className="text-xs text-app-text-light">
                      {addr.city}, {addr.state} {addr.zip}
                    </p>
                  </div>

                  {/* Optional default address badge */}
                  {addr.isDefault && (
                    <div className="mt-3 pt-2 border-t border-gray-50 flex">
                      <span className="text-[10px] bg-slate-100 text-slate-600 font-medium px-2 py-0.5 rounded-md">
                        Default
                      </span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Navigation Call to Action Footer */}
      <div className="flex justify-end">
        <button
          onClick={() => setStep("payment")}
          disabled={!address?._id}
          className="w-full sm:w-auto flex items-center justify-center gap-1.5 px-8 py-3 bg-app-green hover:bg-opacity-95 text-white font-medium text-sm rounded-xl shadow-sm transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Proceed to Payment <ArrowRight className="size-4" />
        </button>
      </div>
    </div>
  );
};

export default CheckoutAddress;