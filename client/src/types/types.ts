// types.ts

export interface Product {
  id: string | number;
  name: string;
  description?: string; // Optional field
  price: number;
  imageUrl: string;
  rating: number;       // Useful for "Popular" filtering
  isAvailable: boolean;
  stock: number;
  category: string;
  image: string;
  discount: number;
  isOrganic: string;
  originalPrice: number;
  reviewCount: number;

}

export interface OrderItem {
  id: string;
  name: string;
  image: string; 
  price: number;
  quantity: number;
  product: Product;

}
export interface DeliveryPartner {
  name: string;
  phone: string;
  vehicleType: string;
  rating: number;
}
// The main Order interface
export interface Order {
  id: string;
  date: string;
  tax:number; 
  deliveryPartner?: DeliveryPartner | null;
 
  items: OrderItem[];
   createdAt: string;
  totalAmount: number;
  subtotal : number;
  deliveryFee: number;
status: 'Pending' | 'Processing' | 'Out for Delivery' | 'Delivered' | 'Cancelled';
  paymentMethod?: string;  

   total: number;
   order: any;
   shippingAddress: {
    label: string;
    address: string;
    city:string;
    zip: number;
    state: string
      
   }
   
}
export interface Address {
  _id: string; 
  label: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  isDefault: boolean;
}
export interface AddressCardProps {
  addr: Address;
  onEditHandler: (addr: Address) => void;
  setAddresses: React.Dispatch<React.SetStateAction<Address[]>>;
}