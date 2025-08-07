interface Product {
  readonly id: string;
  name: string;
  price: number;
}

interface OrderItem {
  product: Product;
  quantity: number;
}

interface Order {
  orderId: string;
  customerName: string;
  items: OrderItem[];
  note?: string;
}
function calculateOrderTotal(order: Order): number {
  let total = 0;
  for (const item of order.items) {
    total += item.product.price * item.quantity;
  }
  return total;
}
function printOrder(order: Order): void {
  console.log(`Đơn hàng: #${order.orderId}`);
  console.log(`Khách hàng: ${order.customerName}`);
  console.log("Sản phẩm:");

  for (const item of order.items) {
    const name = item.product.name;
    const price = item.product.price.toLocaleString("vi-VN");
    const total = (item.product.price * item.quantity).toLocaleString("vi-VN");
    console.log(`- ${name} × ${item.quantity} → ${total} VND`);
  }

  const total = calculateOrderTotal(order).toLocaleString("vi-VN");
  console.log(`Tổng cộng: ${total} VND`);

  if (order.note) {
    console.log(`Ghi chú: ${order.note}`);
  }
}
const aoSoMi: Product = { id: "P001", name: "Áo sơ mi", price: 250000 };
const quanTay: Product = { id: "P002", name: "Quần tây", price: 400000 };

const order: Order = {
  orderId: "ORD001",
  customerName: "Nguyễn Văn A",
  items: [
    { product: aoSoMi, quantity: 2 },
    { product: quanTay, quantity: 1 },
  ],
  note: "Giao sau 18h"
};

printOrder(order);
