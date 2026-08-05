import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import { NavigationIcon } from "lucide-react";
import "leaflet/dist/leaflet.css";

import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

L.Marker.prototype.options.icon = L.icon({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

const deliveryIcon = L.divIcon({
  className: "custom-delivery-icon",
  html: `<div class="p-2 bg-app-green text-white rounded-full shadow-lg border-2 border-white animate-bounce">
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="3" width="15" height="13"></rect><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon><circle cx="5.5" cy="18.5" r="2.5"></circle><circle cx="18.5" cy="18.5" r="2.5"></circle></svg>
  </div>`,
  iconSize: [32, 32],
  iconAnchor: [16, 32],
});

const RecenterMap = ({ lat, lng }: { lat: number; lng: number }) => {
  const map = useMap();
  useEffect(() => {
    map.setView([lat, lng], map.getZoom());
  }, [lat, lng, map]);
  return null;
};

interface LiveMapProps {
  status: string;
}

const LiveMap = ({ status }: LiveMapProps) => {
  const [courierLoc, setCourierLoc] = useState({ lat: 6.4281, lng: 3.4219 });

  useEffect(() => {
    if (status !== "Out for Delivery") return;

    const interval = setInterval(() => {
      setCourierLoc((prev) => ({
        lat: prev.lat + (Math.random() - 0.5) * 0.001,
        lng: prev.lng + (Math.random() - 0.5) * 0.001,
      }));
    }, 4000);

    return () => clearInterval(interval);
  }, [status]);

  return (
    <div className="bg-white border border-gray-100 rounded-2xl p-4 shadow-sm overflow-hidden">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <NavigationIcon className="size-5 text-app-green animate-pulse" />
          <h3 className="font-semibold text-gray-800">Live Delivery Route Tracker</h3>
        </div>
        <span className="text-xs bg-gray-100 text-gray-600 px-2.5 py-1 rounded-md font-medium flex items-center gap-1">
          <span className={`size-1.5 rounded-full ${status === "Out for Delivery" ? "bg-emerald-500 animate-ping" : "bg-gray-400"}`} />
          {status === "Out for Delivery" ? "Live Tracking Active" : "Route Preview"}
        </span>
      </div>

      <div className="h-[350px] w-full rounded-xl overflow-hidden shadow-inner border border-gray-100 z-0 relative">
        <MapContainer
          center={[courierLoc.lat, courierLoc.lng]}
          zoom={15}
          scrollWheelZoom={false}
          className="h-full w-full"
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <Marker position={[courierLoc.lat, courierLoc.lng]} icon={deliveryIcon}>
            <Popup>
              <div className="text-xs font-semibold text-gray-700">
                Rider current tracking route status.
              </div>
            </Popup>
          </Marker>
          <RecenterMap lat={courierLoc.lat} lng={courierLoc.lng} />
        </MapContainer>
      </div>
    </div>
  );
};


export default LiveMap;