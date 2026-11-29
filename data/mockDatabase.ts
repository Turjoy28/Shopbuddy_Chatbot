import { Order } from '@/types/order';

// Simple mock database
export const mockOrders: Order[] = [
  {
    orderId: 'ORD-8821',
    userId: 'USR-101',
    orderDate: '2026-11-26',
    estimatedDeliveryDate: '2026-11-30',
    orderDetails: {
      items: [
        { name: 'Sony WH-1000XM5 Wireless Headphones', quantity: 1, price: 349.99 },
        { name: 'Protective Travel Case', quantity: 1, price: 24.99 },
      ],
      totalAmount: 374.98,
      paymentMethod: 'Credit Card (Visa **** 4242)',
      paymentStatus: 'Paid',
    },
    shipping: {
      carrier: 'FedEx Express',
      trackingNumber: 'FDX-998241512',
      shippingMethod: 'Express 2-Day',
      status: 'In Transit',
      estimatedDelivery: 'Nov 30, 2026 by 4:00 PM',
      shippingAddress: {
        fullName: 'Sarah Jenkins',
        street: '742 Evergreen Terrace, Apt 4B',
        city: 'Springfield',
        state: 'OR',
        postalCode: '97477',
        country: 'United States',
      },
    },
  },
  {
    orderId: 'ORD-7714',
    userId: 'USR-101',
    orderDate: '2026-11-20',
    estimatedDeliveryDate: '2026-11-23',
    orderDetails: {
      items: [
        { name: 'Keychron Mechanical Keyboard', quantity: 1, price: 199.00 },
        { name: 'Felt Desk Mat (900x400mm)', quantity: 1, price: 35.00 },
      ],
      totalAmount: 234.00,
      paymentMethod: 'Apple Pay',
      paymentStatus: 'Paid',
    },
    shipping: {
      carrier: 'DHL Express',
      trackingNumber: 'DHL-331902881',
      shippingMethod: 'Standard Shipping',
      status: 'Delivered',
      estimatedDelivery: 'Nov 23, 2026 (Delivered)',
      shippingAddress: {
        fullName: 'Sarah Jenkins',
        street: '742 Evergreen Terrace, Apt 4B',
        city: 'Springfield',
        state: 'OR',
        postalCode: '97477',
        country: 'United States',
      },
    },
  },
  {
    orderId: 'ORD-6532',
    userId: 'USR-102',
    orderDate: '2026-11-27',
    estimatedDeliveryDate: '2026-11-29',
    orderDetails: {
      items: [
        { name: 'Ergonomic Desk Chair', quantity: 1, price: 450.00 },
      ],
      totalAmount: 450.00,
      paymentMethod: 'PayPal',
      paymentStatus: 'Paid',
    },
    shipping: {
      carrier: 'UPS Ground',
      trackingNumber: '1Z9999999999999999',
      shippingMethod: 'Standard Shipping',
      status: 'Out for Delivery',
      estimatedDelivery: 'Today by 5:00 PM',
      shippingAddress: {
        fullName: 'Michael Chen',
        street: '1200 Grand Ave, Suite 900',
        city: 'Seattle',
        state: 'WA',
        postalCode: '98101',
        country: 'United States',
      },
    },
  },
];

// Helper to find an order by its ID
export function findOrder(orderId: string): Order | undefined {
  const cleanId = orderId.trim().toUpperCase();
  return mockOrders.find(
    (order) =>
      order.orderId.toUpperCase() === cleanId ||
      order.orderId.replace(/[^0-9]/g, '') === cleanId.replace(/[^0-9]/g, '')
  );
}
