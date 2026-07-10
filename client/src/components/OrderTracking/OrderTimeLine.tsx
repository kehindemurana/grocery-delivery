import { CheckCircle2Icon, CircleIcon, PackageIcon, TruckIcon, MapPinIcon, CheckSquareIcon } from "lucide-react";

interface OrderTimelineProps {
  currentStatus: string;
}

const OrderTimeline = ({ currentStatus }: OrderTimelineProps) => {
  // Define the chronological steps of your delivery pipeline
  const steps = [
    { label: "Order Placed", statusKey: "Processing", desc: "We have received your order.", icon: PackageIcon },
    { label: "Shipped", statusKey: "Shipped", desc: "Your items are on the way to our hub.", icon: TruckIcon },
    { label: "Out for Delivery", statusKey: "Out for Delivery", desc: "Our courier is bringing your package.", icon: MapPinIcon },
    { label: "Delivered", statusKey: "Delivered", desc: "Package handed over successfully.", icon: CheckSquareIcon },
  ];

  // Helper logic to find out how far along the order is
  const currentStepIndex = steps.findIndex((step) => step.statusKey === currentStatus);
  
  // Handlers for styling if an order is cancelled
  const isCancelled = currentStatus === "Cancelled";

  return (
    <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm">
      <h3 className="font-semibold text-gray-800 mb-6 flex items-center gap-2">
        <CheckCircle2Icon className="size-5 text-app-green" />
        Delivery Progress Timeline
      </h3>

      {isCancelled ? (
        <div className="p-4 bg-red-50 border border-red-100 rounded-xl
         text-red-700 text-sm font-medium">
          This order has been cancelled and tracking progress is unavailable.
        </div>
      ) : (
        <div className="relative pl-6 space-y-8 before:absolute before:left-2.75
         before:top-2 before:bottom-2 before:w-0.5 before:bg-gray-100">
          {steps.map((step, index) => {
            const isCompleted = index < currentStepIndex;
            const isActive = index === currentStepIndex;
            const StepIcon = step.icon;

            return (
              <div key={step.statusKey} className="relative flex items-start gap-4 group">
                
                {/* Visual Connector / Timeline Node Indicator */}
                <div 
                  className={`absolute -left-5.25 mt-3 z-10 size-4 
                    rounded-full flex items-center justify-center 
                    transition-all duration-300
                    ${isCompleted ? "bg-app-green scale-110" : ""}
                    ${isActive ? "bg-app-orange ring-4 ring-app-orange/20 animate-pulse scale-125" : ""}
                    ${!isCompleted && !isActive ? "bg-gray-200 border-2 border-white" : ""}
                  `}
                >
                  {isCompleted && <div className="size-1.5 bg-white rounded-full" />}
                  {isActive && <div className="size-2 bg-white rounded-full" />}
                </div>

                {/* Progress bar fill layer hack using absolute overlays */}
                {index < steps.length - 1 && index < currentStepIndex && (
                  <div className="absolute left-[-15px] top-[22px] w-[2px]
                  h-[calc(100%+16px)] bg-app-green z-0" />
                )}

                {/* Icon Badge */}
                <div 
                  className={`p-2.5 rounded-xl border transition-colors shrink-0
                    ${isActive ? "bg-app-orange/10 border-yellow-orange text-app-orange" : ""}
                    ${isCompleted ? "bg-app-green/5 border-app-green/20 text-app-green" : ""}
                    ${!isCompleted && !isActive ? "bg-gray-50 border-gray-100 text-gray-400" : ""}
                  `}
                >
                  <StepIcon className="size-5" />
                </div>

                {/* Step Metadata Texts */}
                <div className="flex flex-col pt-0.5">
                  <span 
                    className={`text-sm font-semibold transition-colors
                      ${isActive ? "text-app-orange text-base" : ""}
                      ${isCompleted ? "text-app-green" : "text-gray-500"}
                    `}
                  >
                    {step.label}
                  </span>
                  <p className={`text-xs mt-0.5 ${isActive ? "text-gray-700 font-medium" : "text-gray-400"}`}>
                    {step.desc}
                  </p>
                </div>

              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default OrderTimeline;