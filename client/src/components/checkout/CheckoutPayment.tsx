import { CreditCard, Wallet, Banknote, ChevronLeft, ArrowRight } from "lucide-react";

interface CheckoutPaymentProps {
  paymentMethod: string;
  setPaymentMethod: React.Dispatch<React.SetStateAction<string>>;
  setStep: React.Dispatch<React.SetStateAction<"address" | "payment" | "review">>;
}

const CheckoutPayment = ({ paymentMethod, setPaymentMethod, setStep }: CheckoutPaymentProps) => {
  
  // Dynamic internal configurations for our payment choices
  const paymentOptions = [
    {
      id: "card",
      title: "Credit / Debit Card",
      description: "Pay securely with Visa, Mastercard, or AMEX",
      icon: CreditCard,
    },
    {
      id: "paypal",
      title: "PayPal",
      description: "Log in to check out via your PayPal balance or connected banks",
      icon: Wallet,
    },
    {
      id: "cod",
      title: "Cash on Delivery (COD)",
      description: "Pay via physical cash or mobile POS upon drop-off",
      icon: Banknote,
    },
  ];

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        
        {/* Header Title section */}
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-app-green">Select Payment Method</h2>
          <p className="text-xs text-app-text-light mt-0.5">
            Choose how you would prefer to complete your transaction securely
          </p>
        </div>

        {/* Selection Stack */}
        <div className="space-y-3">
          {paymentOptions.map((option) => {
            const isSelected = paymentMethod === option.id;
            const Icon = option.icon;

            return (
              <label
                key={option.id}
                className={`flex items-start justify-between p-4 rounded-xl border-2 cursor-pointer transition-all ${
                  isSelected
                    ? "border-app-green bg-app-green-light/5 shadow-sm"
                    : "border-gray-100 hover:border-gray-200 bg-white"
                }`}
              >
                {/* Visual Indicator and details selection wrapper */}
                <div className="flex gap-4">
                  <div className={`p-2 rounded-lg ${isSelected ? "bg-app-green text-white" : "bg-slate-100 text-slate-500"}`}>
                    <Icon className="size-5" />
                  </div>
                  
                  <div>
                    <span className="block text-sm font-semibold text-slate-800">
                      {option.title}
                    </span>
                    <span className="block text-xs text-app-text-light mt-0.5 max-w-md">
                      {option.description}
                    </span>
                  </div>
                </div>

                {/* Built-in Custom Radio Input Circle */}
                <div className="flex items-center h-5">
                  <input
                    type="radio"
                    name="payment-method"
                    value={option.id}
                    checked={isSelected}
                    onChange={() => setPaymentMethod(option.id)}
                    className="size-4 text-app-green focus:ring-app-green border-gray-300 accent-app-green"
                  />
                </div>
              </label>
            );
          })}
        </div>
      </div>

      {/* Navigation Controls Wrapper */}
      <div className="flex items-center justify-between gap-4">
        {/* Step Backward Control */}
        <button
          onClick={() => setStep("address")}
          className="flex items-center gap-1.5 px-5 py-3 border border-gray-200 text-slate-600 hover:bg-slate-50 font-medium text-sm rounded-xl transition-all"
        >
          <ChevronLeft className="size-4" /> Back to Address
        </button>

        {/* Step Forward Control */}
        <button
          onClick={() => setStep("review")}
          disabled={!paymentMethod}
          className="flex items-center gap-1.5 px-8 py-3 bg-app-green hover:bg-opacity-95 text-white font-medium text-sm rounded-xl shadow-sm transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Review Order <ArrowRight className="size-4" />
        </button>
      </div>
    </div>
  );
};

export default CheckoutPayment;