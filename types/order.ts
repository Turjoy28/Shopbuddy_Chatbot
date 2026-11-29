export interface ShippingAddress {
  fullName: string;
  street: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
}

export interface ShippingDetails {
  carrier: string;
  trackingNumber: string;
  shippingMethod: string;
  status: 'Processing' | 'Shipped' | 'In Transit' | 'Out for Delivery' | 'Delivered';
  estimatedDelivery: string;
  shippingAddress: ShippingAddress;
}

export interface OrderItem {
  name: string;
  quantity: number;
  price: number;
}

export interface OrderDetails {
  items: OrderItem[];
  totalAmount: number;
  paymentMethod: string;
  paymentStatus: string;
}

export interface Order {
  orderId: string;
  userId: string;
  orderDate: string;
  estimatedDeliveryDate: string;
  orderDetails: OrderDetails;
  shipping: ShippingDetails;
}
