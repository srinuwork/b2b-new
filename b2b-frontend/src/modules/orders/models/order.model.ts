export interface OrderItem {
  productName: string;
  price: number;
  quantity: number;
}

export interface Order {
  customerName: string;
  email: string;
  phone: string;
  address: string;

  totalAmount: number;

  items: OrderItem[];

  status?: string;
}