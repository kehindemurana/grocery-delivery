import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import type { Order } from "../types/types";
import { dummyDashboardOrdersData } from "../assets/assets";
import Loading from "../components/Loading";
import { ArrowLeftIcon, MapPinIcon, PhoneIcon } from "lucide-react";
import OrderOTP from "../components/OrderTracking/OrderOTP";
import LiveMap from "../components/OrderTracking/LiveMap"; // Clean default import
import OrderTimeline from "../components/OrderTracking/OrderTimeLine";

const currency = import.meta.env.VITE_CURRENCY_SYMBOL || "$";
const OrderTracking = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const foundOrder = dummyDashboardOrdersData.find(
      (o) => o.id.toUpperCase() === id?.toUpperCase(),
    );
    setOrder(foundOrder || null);
    setLoading(false);
  }, [id, navigate]);

  if (loading) return <Loading />;
  if (!order) return null;

  const statusStyles: Record<string, string> = {
    Delivered: "bg-green-100 text-green-700",
    Cancelled: "bg-red-100 text-red-700",
  };

  const currentBadgeColor =
    statusStyles[order.status] || "bg-app-orange/10 text-app-orange";

  return (
    <div className="min-h-screen mb-20 bg-app-cream">
      <div className="min-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <button
          onClick={() => navigate("/orders")}
          className="flex items-center gap-2 text-sm text-shadow-app-text-light hover:text-app-green mb-6 transition-colors"
        >
          <ArrowLeftIcon className="size-4" /> Back to Orders
        </button>

        {/* Order ID, Date, Status */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-semibold text-app-green">
              Order #{order.id.slice(-8).toUpperCase()}
            </h1>
            <p>
              placed on{" "}
              {new Date(order.createdAt).toLocaleDateString("en-us", {
                month: "long",
                day: "numeric",
                year: "numeric",
              })}
            </p>
          </div>
          <span
            className={`px-4 text-sm font-semibold rounded-full ${currentBadgeColor}`}
          >
            {order.status}
          </span>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left side - Timeline + Map Area */}
          <div className="lg:col-span-2 space-y-6">
            <OrderOTP orderId={order.id} />
            <LiveMap status={order.status} />
            <OrderTimeline currentStatus={order.status} />

            {/* Delivery person */}
            {order.deliveryPartner && order.status !== "Cancelled" && (
              <div className="bg-white rounded-2xl p-5 flex items-center justify-between shadow-sm">
                <div className="flex items-center gap-2">
                  <div className="size-11 rounded-full bg-app-green flex items-center justify-center">
                    <span className="text-white font-semibold text-sm">
                      {order.deliveryPartner.name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-app-green">
                      {order.deliveryPartner.name}
                    </p>
                    <p className="text-xs text-app-text-light capitalize">
                      {order.deliveryPartner.vehicleType} • Delivery Partner
                    </p>
                  </div>
                </div>

                <a
                  href={`tel:${order.deliveryPartner.phone}`}
                  className="p-2.5 bg-app-cream rounded-xl
       hover:bg-app-cream-dark transition-colors"
                  title="Call Delivery Partner"
                >
                  <PhoneIcon className="size-4 text-app-green" />
                </a>
              </div>
            )}
          </div>

          {/* Right side - Order details */}
          <div className="space-y-5">
            <div className="bg-white rounded-2xl p-5">
              <h3 className="text-sm font-semibold text-app-green mb-3 flex items-center gap-2">
                <MapPinIcon className="size-4" /> Delivery Address
              </h3>
              <p className="">
                {order.shippingAddress.label}
                <br />
                {order?.shippingAddress.address}
                <br />
                {order?.shippingAddress.city},{order?.shippingAddress.state},
                {order?.shippingAddress.zip}
              </p>
            </div>
            {/*items*/}
            <div className="bg-white rounded-2xl p-5">
              <h3>Items ({order?.items.length})</h3>
              <div className="space-y-3">
                {order.items.map((item, i) => {
                  return (
                    <div key={i} className="flex items-center gap-3">
                      <img
                        src={item.image}
                        alt={item.name || "Product image"}
                        className="size-10 rounded-lg object-cover"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-app-green">
                          {item.product.name}
                        </p>
                        <p className="text-xs text-app-text-light">
                          {item.quantity}
                        </p>
                      </div>
                      <span className="text-sm font-semibold">
                        {currency}
                        {(item.product.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  );
                })}{" "}
              </div>
              <div
                className="mt-4 pt-3 border-t border-app-border
               space-y-1.5 text-sm"
              >
                <div className="flex justify-between">
                  <span className="">Subtotal</span>
                  <span className="">
                    {currency}
                    {order.subtotal.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-app-text-light">Delivery</span>
                  <span>
                    {order.deliveryFee === 0 ? "Free" : `${currency}`}
                    {order.deliveryFee.toFixed(2)}`
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-app-text-light">Tax</span>
                  <span>
                    {" "}
                    {currency}
                    {order.tax.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between pt-2 border-t border-app-border font-semibold text-app-green">
                  <span>Total</span>
                  <span>
                    {" "}
                    {currency}
                    {order.total.toFixed(2)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderTracking;
