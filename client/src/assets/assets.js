// Import the raw image file from its folder
import hero_image1 from '../assets/hero_image1.jpg'; // or .jpg, .webp
import { BadgeCheckIcon, Clock11Icon, LeafIcon, TruckIcon } from 'lucide-react';
import { MdFacebook } from "react-icons/md";
import { FaTwitter, FaInstagram } from "react-icons/fa6";
import { LuMapPinCheckInside } from "react-icons/lu";
import { FaPhoneAlt } from "react-icons/fa";
import { IoMdMailOpen } from "react-icons/io";
import bread from '../assets/bread.jpg';
import dairy from '../assets/dairy.jpg';
import fruits from '../assets/fruits.jpg';
import indomie from '../assets/indomie.jpg';
import seasoning from '../assets/seasoning.jpg';
import wheat from '../assets/wheat.jpg';
import drinks from '../assets/drinks.jpg';
import barley from '../assets/barley.jpg';
import rice from '../assets/rice.jpg';
import curry from '../assets/curry.jpg';
import milk from '../assets/milk.jpg';
import peak from '../assets/peak.jpg';
import cream from '../assets/cream.jpg';
import makeUp from '../assets/make-up.jpg'; 
import vaseline from '../assets/vaseline.jpg'; 
import spices2 from '../assets/spices2.jpg'; 
import blackPepper from '../assets/black-pepper.jpg'; 
import delivery_truck2 from '../assets/delivery_truck2.jpg';
import tomatoes from '../assets/tomatoes.jpg';

// Export an object holding your image references
export const assets = {
  hero_image1, 
  delivery_truck2,
  bread,
  dairy,
  fruits,
  indomie,
  seasoning,
  wheat,
  drinks,
  barley,
  rice,
  curry,
  milk,
  peak,
  cream,
  makeUp,
  vaseline,
  spices2,
  blackPepper,
  tomatoes,
  description: "Fresh organic groceries delivered from local farms to your doorstep. Quality you can trust, convenience you deserve.",
  appPromoBannerData: {
    title: "Get Fresh groceries in minutes",
    description: "Download the instacart app today to get exclusive app-only deals, track your delivery in real-time, and order fresh essentials with just a single tap."
  }
};

export const heroSectionData = [
  {
    icon: TruckIcon,
    title: 'Free Delivery',
    description: 'Orders over $20'
  },
  {
    icon: LeafIcon,
    title: '100% Organic',
    description: 'Certified products'
  },
  {
    icon: Clock11Icon,
    title: 'Same Day', // Fixed typo from 'Some Day'
    description: 'Express Delivery'
  },
  {
    icon: BadgeCheckIcon,
    title: 'Secure Pay',
    description: 'Safe Checkout'
  },
];

export const categoriesData = [
  { name: 'Bread & Bakery', slug: 'bread', image: bread },
  { name: 'Dairy & Eggs', slug: 'dairy', image: dairy },
  { name: 'Fruits & Vegetables', slug: 'fruits', image: fruits },
  { name: 'Fruits & Vegetables', slug: 'fruits', image: tomatoes },
  { name: 'Noodles & Pasta', slug: 'indomie', image: indomie },
  { name: 'Seasonings & Spices', slug: 'seasoning', image: seasoning },
  { name: 'Cosmetics', slug: 'vaseline', image: vaseline }, // Linked proper placeholder
  { name: 'Cosmetics', slug: 'cream', image: cream },
  { name: 'Cosmetics', slug: 'make-up', image: makeUp },
   { name: 'Seasonings & Spices', slug: 'spices2', image: spices2 },

];

export const dummyProducts = [
  { 
    _id: '1', 
    name: 'Fresh Whole Wheat Bread - 450g', 
    price: 3.59, 
    originalPrice: 3.99,
    unit: 'loaf',
    image: bread, 
    category: 'bread',
    discount: 10,
    rating: 4.5,
    reviewCount: 24,
    stock: 15,
    isOrganic: false
  },
  { 
    _id: '2', 
    name: 'Organic Whole Milk - 946g', 
    price: 4.49, 
    originalPrice: 4.49,
    unit: 'gal',
    image: dairy, 
    category: 'dairy',
    discount: 0, 
    rating: 4.8,
    reviewCount: 42,
    stock: 15,
    isOrganic: true
  },
  { 
    _id: '3', 
    name: 'Fresh Organic Strawberries - 400g', 
    price: 5.09, 
    originalPrice: 5.99,
    unit: 'box',
    image: fruits, 
    category: 'fruits',
    discount: 15,
    rating: 4.7,
    reviewCount: 18,
    stock: 15,
    isOrganic: true
  },
  { 
    _id: '4', 
    name: 'Instant Chicken Noodles Pack - 350g', 
    price: 4.74, 
    originalPrice: 4.99,
    unit: 'pkt',
    image: indomie, 
    category: 'indomie',
    discount: 5,
    rating: 4.2,
    reviewCount: 50,
    stock: 15,
    isOrganic: false
  },
 { 
    _id: '5', 
    name: 'spices2 - 150g', 
    price: 2.49, 
    originalPrice: 2.49,
    unit: 'bottle',
    image: spices2, 
    category: 'seasoning',
    discount: 0,
    rating: 4.0,
    reviewCount: 12,
    stock: 15,
    isOrganic: false
  },
  { 
    _id: '6', 
    name: 'Energy Fruit Drinks - 330g', 
    price: 3.99, 
    originalPrice: 4.99,
    unit: 'can',
    image: drinks, 
    category: 'beverage',
    discount: 20,
    rating: 4.6,
    reviewCount: 29,
    stock: 15,
    isOrganic: false
  },
  { 
    _id: '7', 
    name: 'Organic Barley Grain - 1000g', 
    price: 2.09, 
    originalPrice: 2.09,
    unit: 'kg',
    image: barley, 
    category: 'grains',
    discount: 0,
    rating: 0, 
    reviewCount: 0,
    stock: 15,
    isOrganic: true
  },
  { 
    _id: '8', 
    name: 'Premium Wheat Flour - 1000g', 
    price: 3.51, 
    originalPrice: 3.99,
    unit: 'bag',
    image: wheat, 
    category: 'grains',
    discount: 12,
    rating: 4.4,
    reviewCount: 31,
    stock: 15,
    isOrganic: false
  },
  { 
    _id: '9', 
    name: 'Basmati Extra Long Rice - 1000g', 
    price: 2.76, 
    originalPrice: 3.00,
    unit: 'kg',
    image: rice, 
    category: 'grains',
    discount: 8,
    rating: 4.9,
    reviewCount: 65,
    stock: 15,
    isOrganic: false
  },
  { 
    _id: '10', 
    name: 'Peak Evaporated Milk - 170g', 
    price: 3.49, 
    originalPrice: 3.49,
    unit: 'dz',
    image: peak, 
    category: 'dairy',
    discount: 0,
    rating: 4.7,
    reviewCount: 88,
    stock: 15,
    isOrganic: false
  },
 { 
    _id: '11', 
    name: 'Curry Powder Spice - 100g', 
    price: 1.49, 
    originalPrice: 1.49,
    unit: 'bottle',
    image: curry, 
    category: 'seasoning',
    discount: 0,
    rating: 4.0,
    reviewCount: 12,
    stock: 15,
    isOrganic: false
  },
  { 
    _id: '12', 
    name: 'Full Cream Powdered Milk - 400g', 
    price: 3.59, 
    originalPrice: 3.99,
    unit: 'loaf',  
    image: milk, 
    category: 'dairy',
    discount: 10,
    rating: 4.5,
    reviewCount: 24,
    stock: 15,
    isOrganic: false
  },
  { 
    _id: '13', 
    name: 'Vaseline - 250g', 
    price: 3.59, 
    originalPrice: 3.99,
    unit: 'jar', 
    image: vaseline, // Replaced empty string with an asset
    category: 'cosmetics',
    discount: 10,
    rating: 4.5,
    reviewCount: 24,
    stock: 15,
    isOrganic: false
  },
  { 
    _id: '14', 
    name: 'makeUp - 50g', 
    price: 3.09, 
    originalPrice: 3.19,
    unit: 'piece', 
    image: makeUp, 
    category: 'cosmetics',
    discount: 10,
    rating: 4.5,
    reviewCount: 24,
    stock: 15,
    isOrganic: false
  },
  { 
    _id: '15',
    name: 'cream - 250g', 
    price: 3.59, 
    originalPrice: 3.99,
    unit: 'tub', 
    image: cream, 
    category: 'cosmetics',
    discount: 10,
    rating: 4.5,
    reviewCount: 24,
    stock: 15,
    isOrganic: false
  },
  { 
    _id: '16', 
    name: 'Garlic Powder Premium - 120g', 
    price: 2.99, 
    originalPrice: 2.99,
    unit: 'bottle',
    image: seasoning, 
    category: 'seasoning',
    discount: 0,
    rating: 4.6,
    reviewCount: 19,
    stock: 15,
    isOrganic: true
  },
  
  { 
    _id: '17', 
    name: 'Black Pepper Ground - 80g', 
    price: 3.19, 
    originalPrice: 3.49,
    unit: 'bottle',
    image: blackPepper, 
    category: 'fruits',
    discount: 10,
    rating: 4.8,
    reviewCount: 34,
    stock: 12,
    isOrganic: false
  },
   { 
    _id: '18', 
    name: 'tomatoes - 10g', 
    price: 1.19, 
    originalPrice: 0.49,
    unit: 'bottle',
    image: tomatoes, 
    category: 'seasoning',
    discount: 10,
    rating: 4.8,
    reviewCount: 34,
    stock: 12,
    isOrganic: true
  }
];

export const footerData = {
  brand: {
    name: "FreshCart",
    description: "Your favorite local grocery delivery service bringing farm-fresh goods right to your digital doorstep.",
    socials: [
      { icon: MdFacebook, href: "https://facebook.com" },   
      { icon: FaTwitter, href: "https://twitter.com" },    
      { icon: FaInstagram, href: "https://instagram.com" }
    ]
  },
  sections: [
    {
      title: "Company",
      links: [
        { label: "About Us", path: "/about" },
        { label: "Careers", path: "/careers" },
        { label: "Blog", path: "/blog" },
        { label: "Press", path: "/press" }
      ]
    },
    {
      title: "Support",
      links: [
        { label: "Help Center", path: "/help" },
        { label: "Contact Us", path: "/contact" },
        { label: "Returns & Refunds", path: "/returns" },
        { label: "Delivery Areas", path: "/locations" }
      ]
    },
    {
      title: "Business",
      links: [
        { label: "Become a Shopper", path: "/shopper" },
        { label: "FreshCart for Business", path: "/business" },
        { label: "Sell on FreshCart", path: "/merchant" }
      ]
    }
  ],
  contact: [
    { icon: LuMapPinCheckInside, text: "123 Grocery Lane, Fresh City" },
    { icon: FaPhoneAlt, text: "+1 (555) 019-2834" },
    { icon: IoMdMailOpen, text: "support@freshcart.com" }
  ],
  bottom: {
    copyright: `© ${new Date().getFullYear()} FreshCart Inc. All rights reserved.`,
    legal: [
      { label: "Privacy Policy", path: "/privacy" },
      { label: "Terms of Service", path: "/terms" }
    ],
  },
};

export const dummyReviewsData = [
  {
    productId: "1", 
    reviews: [
      {
        id: "r1",
        userName: "David A.",
        rating: 5,
        date: "2026-06-10",
        comment: "Super soft and always fresh. Perfect for my morning toast!"
      },
      {
        id: "r2",
        userName: "Blessing O.",
        rating: 4,
        date: "2026-06-02",
        comment: "Great quality, but usually sells out too quickly on weekends."
      }
    ]
  },
  {
    productId: "2", 
    reviews: [
      {
        id: "r3",
        userName: "Sarah C.",
        rating: 5,
        date: "2026-06-15",
        comment: "The taste is amazing. You can really tell it's organic and farm-fresh."
      }
    ]
  },
  {
    productId: "3", 
    reviews: [
      {
        id: "r4",
        userName: "Chidi N.",
        rating: 5,
        date: "2026-06-18",
        comment: "Extremely sweet and non-bruised. Will definitely reorder these!"
      },
      {
        id: "r5",
        userName: "Grace E.",
        rating: 4,
        date: "2026-06-11",
        comment: "Very fresh, though the package size was slightly smaller than expected."
      }
    ]
  }
];
// FIXED: Cleaned data array structure with all fields intact 
export const dummyDashboardOrdersData = [
  {
    id: "ORD-92834",
    date: "2026-06-18",
    createdAt: "2026-06-18T10:30:00.000Z",
    status: "Delivered", 
    subtotal: 9.67, 
    deliveryFee: 2.50, 
    tax: 0.48, 
    totalAmount: 12.65, 
    total: 12.65, 
    shippingAddress: {
      label: "Home Office",
      address: "14 Kingsway Road",
      city: "Ikoyi",
      state: "Lagos",
      zip: "101233"
    },
    paymentMethod: "Credit Card",
    deliveryPartner: {
      name: "Chinedu Okafor",
      phone: "+234 803 111 2233",
      vehicleType: "E-Bike (FC-082)",
      rating: 4.9
    },
    items: [
      {
        image: bread, 
        product: {
          id: "1",
          name: "Fresh Whole Wheat Bread - 450g",
          price: 3.59,
          imageUrl: bread,
          rating: 4.5,
          isAvailable: true,
          stock: 15,
          category: "bread",
          image: bread,
          discount: 10,
          isOrganic: "false",
          originalPrice: 3.99,
          reviewCount: 24
        },
        quantity: 2,
        subtotal: 7.18 
      },
      {
        image: spices2, 
        product: {
          id: "5",
          name: "spices2 - 150g",
          price: 2.49,
          imageUrl: spices2,
          rating: 4.0,
          isAvailable: true,
          stock: 15,
          category: "seasoning",
          image: spices2,
          discount: 0,
          isOrganic: "false",
          originalPrice: 2.49,
          reviewCount: 12
        },
        quantity: 1,
        subtotal: 2.49 
      }
    ]
  },
  {
    id: "ORD-77412",
    date: "2026-06-19",
    createdAt: "2026-06-19T14:15:00.000Z", 
    status: "Out for Delivery", 
    subtotal: 14.57, 
    deliveryFee: 2.50, 
    tax: 0.73, 
    totalAmount: 17.80, 
    total: 17.80, 
    shippingAddress: {
      label: "Home Office",
      address: "14 Kingsway Road",
      city: "Ikoyi",
      state: "Lagos",
      zip: "101233"
    },
    paymentMethod: "Digital Wallet",
    deliveryPartner: {
      name: "John Doe",
      phone: "555-1234",
      vehicleType: "E-Bike",
      rating: 4.8,
    },
    items: [
      {
        image: fruits, 
        product: {
          id: "3",
          name: "Fresh Organic Strawberries - 400g",
          price: 5.09,
          imageUrl: fruits,
          rating: 4.7,
          isAvailable: true,
          stock: 15,
          category: "fruits",
          image: fruits,
          discount: 15,
          isOrganic: "true",
          originalPrice: 5.99,
          reviewCount: 18
        },
        quantity: 1,
        subtotal: 5.09 
      },
      {
        image: indomie, 
        product: {
          id: "4",
          name: "Instant Chicken Noodles Pack - 350g",
          price: 4.74,
          imageUrl: indomie,
          rating: 4.2,
          isAvailable: true,
          stock: 15,
          category: "indomie",
          image: indomie,
          discount: 5,
          isOrganic: "false",
          originalPrice: 4.99,
          reviewCount: 50
        },
        quantity: 2,
        subtotal: 9.48 
      }
    ]
  },
  {
    id: "ORD-11029",
    date: "2026-06-12",
    createdAt: "2026-06-12T09:00:00.000Z",
    status: "Placed", 
    subtotal: 22.45, 
    deliveryFee: 0.00, 
    tax: 1.12, 
    totalAmount: 23.57, 
    total: 23.57,
    shippingAddress: {
      label: "Home Office",
      address: "14 Kingsway Road",
      city: "Ikoyi",
      state: "Lagos",
      zip: "101233"
    },
    paymentMethod: "Cash on Delivery",
    deliveryPartner: null, 
    items: [
      {
        image: dairy, 
        product: {
          id: "2",
          name: "Organic Whole Milk - 946g",
          price: 4.49,
          imageUrl: dairy,
          rating: 4.8,
          isAvailable: true,
          stock: 15,
          category: "dairy",
          image: dairy,
          discount: 0,
          isOrganic: "true",
          originalPrice: 4.49,
          reviewCount: 42
        },
        quantity: 5,
        subtotal: 22.45 
      }
    ]
  }
];

export const dummyAddressData = [
  {
    _id: "addr_01",
    label: "Home Office",
    address: "14 Kingsway Road",
    city: "Ikoyi",
    state: "Lagos",
    zip: "101233",
    isDefault: true
  },
  {
    _id: "addr_02",
    label: "Apartment",
    address: "42 Banana Island Road",
    city: "Ikoyi",
    state: "Lagos",
    zip: "101223",
    isDefault: false
  },
  {
    _id: "addr_03",
    label: " Lekki Warehouse",
    address: "8A Admiralty Way",
    city: "Lekki Phase 1",
    state: "Lagos",
    zip: "105102",
    isDefault: false
  }
];