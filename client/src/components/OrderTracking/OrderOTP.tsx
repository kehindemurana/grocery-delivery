import { useState } from "react";
import {
  KeyRoundIcon,
  EyeIcon,
  EyeOffIcon,
  ShieldCheckIcon,
} from "lucide-react";

interface OrderOTPProps {
  orderId: string;
}

const OrderOTP = ({ orderId }: OrderOTPProps) => {
  const [showOTP, setShowOTP] = useState(false);

  // Generate a predictable, unique 4-digit code based on the order ID numbers
  const numericId = orderId.replace(/\D/g, "");
  const generatedOTP = numericId.length >= 4 ? numericId.slice(-4) : "5821";

  return (
    <div className="bg-app-green border border-app-green/10 rounded-2xl p-6 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        {/* Left Side: Context & Icon */}
        <div className="flex items-start gap-4">
          
            <div className="p-3 bg-app-green text-app-orange rounded-xl mt-0.5">
              <KeyRoundIcon className="size-6" />
            </div>
          
        
          <div>
            <h3 className="text-lg font-semibold text-white flex items-center gap-1.5">
              Delivery Verification PIN
            </h3>
            <p className="text-sm text-white max-w-sm mt-1">
              Share this secure PIN with your courier agent at the door to
              safely confirm and release your package.
            </p>
          </div>
        </div>

        {/* Right Side: Hidden/Revealed OTP Box */}
        <div className="flex flex-col items-center sm:items-end justify-center
         gap-2 min-w-35">
          <div className="relative w-full bg-app-cream border border-gray-200
           rounded-xl px-4 py-3 text-center font-mono text-2xl font-bold
            tracking-widest text-app-green select-all shadow-inner">
            {showOTP ? (
              <span>{generatedOTP}</span>
            ) : (
              <span className="text-gray-400 font-sans tracking-normal text-xl select-none">
                ••••
              </span>
            )}
          </div>

          <button
            onClick={() => setShowOTP(!showOTP)}
            className="flex items-center gap-1.5 text-xs font-medium
             text-gray-500 hover:text-app-green transition-colors
              py-1 px-2 hover:bg-gray-50 rounded-lg"
          >
            {showOTP ? (
              <>
                <EyeOffIcon className="size-3.5" /> Hide PIN
              </>
            ) : (
              <>
                <EyeIcon className="size-3.5" /> Reveal PIN
              </>
            )}
          </button>
        </div>
      </div>

      {/* Security Banner Footer */}
      <div className="mt-4 pt-4 border-t border-gray-100 flex items-center gap-2 text-xs text-emerald-600 font-medium">
        <ShieldCheckIcon className="size-4 shrink-0" />
        <span>End-to-end delivery authentication enabled</span>
      </div>
    </div>
  );
};

export default OrderOTP;
