import { StatItem, SpaceItem } from "@/interface";

export const customerStats: StatItem[] = [
  { label: "Active Rentals", value: "3", icon: "building" },
  { label: "Monthly Spend", value: "$2.1k", icon: "money" }, // or "usd"
  { label: "Saved Spaces", value: "12", icon: "magic" },    // "magic" is closest to sparkles
];

export const customerAnalytics: StatItem[] = [
  { label: "Orders", value: "24" },
  { label: "Bookings", value: "12" },
  { label: "Reviews", value: "8" },
];

export const quickActions: StatItem[] = [
  { label: "Browse Spaces", icon: "archive" }, // FontAwesome uses "archive" or "cube" for package
  { label: "My Rentals", icon: "building" },
  { label: "Payments", icon: "credit-card" },
];

export const featuredSpaces: SpaceItem[] = [
  {
    id: 1,
    name: "Premium Retail Shelf Space",
    type: "retail",
    location: "Westlands, Nairobi",
    price: "KSh 45,000 / month",
    rating: 4.9,
    traffic: "5k+ customers/day",
    image:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1080&q=80",
    badge: "Popular",
    size: "2 shelves",
    description:
      "High-visibility shelf space inside a busy mall in Westlands. Ideal for FMCG brands and impulse products.",
  },
  {
    id: 2,
    name: "Modern Office Space",
    type: "office",
    location: "Kilimani, Nairobi",
    price: "KSh 250,000 / month",
    rating: 4.8,
    traffic: "500 sq ft",
    image:
      "https://images.unsplash.com/photo-1718220216044-006f43e3a9b1?auto=format&fit=crop&w=1080&q=80",
    badge: "Featured",
    size: "500 sq ft",
    description:
      "Fully furnished private office in Kilimani with fast internet, meeting rooms and backup power.",
  },
  {
    id: 3,
    name: "Supermarket End Cap",
    type: "retail",
    location: "Roysambu, Nairobi",
    price: "KSh 60,000 / month",
    rating: 4.9,
    traffic: "8k+ customers/day",
    image:
      "https://images.unsplash.com/photo-1578916171728-46686eac8d58?auto=format&fit=crop&w=1080&q=80",
    badge: "Hot",
    size: "1 shelf + counter",
    description:
      "Prime end-cap position near checkout counters with heavy daily foot traffic.",
  },
  {
    id: 4,
    name: "Coworking Private Office",
    type: "office",
    location: "Upper Hill, Nairobi",
    price: "KSh 180,000 / month",
    rating: 4.8,
    traffic: "200 sq ft",
    image:
      "https://images.unsplash.com/photo-1527192491265-7e15c55b1ed2?auto=format&fit=crop&w=1080&q=80",
    badge: null,
    size: "1,200 sq ft",
    description:
      "Quiet private office inside a premium coworking hub in Upper Hill.",
  },
  {
    id: 5,
    name: "Boutique Display Space",
    type: "retail",
    location: "Karen, Nairobi",
    price: "KSh 32,000 / month",
    rating: 4.7,
    traffic: "2.5k+ customers/day",
    image:
      "https://images.unsplash.com/photo-1555421689-d68471e189f2?auto=format&fit=crop&w=1080&q=80",
    badge: "New",
    size: "End cap display",
    description:
      "Elegant boutique shelf space inside a high-end shopping complex in Karen.",
  },
  {
    id: 6,
    name: "Warehouse Storage Unit",
    type: "office",
    location: "Industrial Area, Nairobi",
    price: "KSh 120,000 / month",
    rating: 4.6,
    traffic: "1,200 sq ft",
    image:
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1080&q=80",
    badge: null,
    size: "200 sq ft",
    description:
      "Secure storage unit in the industrial area suitable for stock and logistics.",
  },
];



export const recentActivity = [
  {
    id: 1,
    title: "Space Booked",
    description: "Premium Retail Shelf Space",
    date: "2 hours ago",
    icon: "calendar",
    type: "booking",
  },
  {
    id: 2,
    title: "Order Received",
    description: "Order #12345 from John Doe",
    date: "5 hours ago",
    icon: "shopping-cart",
    type: "order",
  },
  {
    id: 3,
    title: "New Message",
    description: "Message from Office Owner regarding...",
    date: "1 day ago",
    icon: "message-square",
    type: "message",
  },
  {
    id: 4,
    title: "Payment Successful",
    description: "Payment for Monthly Rent",
    date: "2 days ago",
    icon: "credit-card",
    type: "payment",
  },
];

export const myBookings = [
  {
    id: 1,
    spaceName: "Premium Retail Shelf Space",
    location: "Westlands, Nairobi",
    date: "Oct 12, 2023",
    status: "Active",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1080&q=80",
    price: "KSh 45,000",
  },
  {
    id: 2,
    spaceName: "Modern Office Space",
    location: "Kilimani, Nairobi",
    date: "Sep 20, 2023",
    status: "Completed",
    image: "https://images.unsplash.com/photo-1718220216044-006f43e3a9b1?auto=format&fit=crop&w=1080&q=80",
    price: "KSh 250,000",
  }
];

export const myOrders = [
  {
    id: "ORD-2023-001",
    date: "Oct 15, 2023",
    items: 3,
    total: "KSh 12,500",
    status: "Delivered",
  },
  {
    id: "ORD-2023-002",
    date: "Oct 10, 2023",
    items: 1,
    total: "KSh 4,500",
    status: "Processing",
  }
];

export const paymentMethods = [
  {
    id: 1,
    type: "M-Pesa",
    details: "0712 *** *** 89",
    isDefault: true,
    icon: "smartphone",
  },
  {
    id: 2,
    type: "Visa",
    details: "**** **** **** 4567",
    isDefault: false,
    icon: "credit-card",
  }
];

export const notifications = [
  {
    id: 1,
    title: "Booking Confirmed",
    message: "Your booking for Premium Retail Shelf Space has been confirmed.",
    time: "2 hours ago",
    read: false,
  },
  {
    id: 2,
    title: "New Offer",
    message: "Get 20% off on your next booking!",
    time: "1 day ago",
    read: true,
  }
];
