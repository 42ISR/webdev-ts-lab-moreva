type OrderStatus = "new" | "cooking" | "delivering" | "done" | "cancelled"

interface ICustomer {
  name: string
  phone: string
}

interface IOrderItem {
  menuItemId: string
  title: string
  price: number
  quantity: number
  comment?: string
}

interface IOrder {
  id: string
  customer: ICustomer
  items: IOrderItem[]
  status: OrderStatus
  createdAt: string
}

const orders: IOrder[] = [
  {
    id: "o1",
    customer: { name: "Анна", phone: "+7 900 000-00-01" },
    items: [{ menuItemId: "m1", title: "Капучино", price: 250, quantity: 2 }],
    status: "new",
    createdAt: "2026-11-24T10:00:00",
  },
  {
    id: "o2",
    customer: { name: "Иван", phone: "+7 900 000-00-02" },
    items: [{ menuItemId: "m2", title: "Круассан", price: 180, quantity: 1 }],
    status: "delivering",
    createdAt: "2026-11-24T10:15:00",
  },
  {
    id: "o3",
    customer: { name: "Мария", phone: "+7 900 000-00-03" },
    items: [{ menuItemId: "m3", title: "Чизкейк", price: 320, quantity: 1 }],
    status: "done",
    createdAt: "2026-11-24T09:40:00",
  },
  {
    id: "o4",
    customer: { name: "Пётр", phone: "+7 900 000-00-04" },
    items: [{ menuItemId: "m2", title: "Круассан", price: 180, quantity: 3 }],
    status: "new",
    createdAt: "2026-11-24T10:20:00",
  },
]

function filterByStatus(list: IOrder[], status: OrderStatus): IOrder[] {
  return list.filter((order) => order.status === status);
}

console.log(
  "Заказы со статусом new:",
  filterByStatus(orders, "new").map((order) => order.id),
);

// ??

function findOrder(list: IOrder[], id: string): IOrder | undefined {
  return list.find((order) => order.id === id);
}

const foundOrder = findOrder(orders, "o3");
if (foundOrder !== undefined) {
  console.log("Найден заказ:", foundOrder.id);
} else {
  console.log("Заказ не найден");
}

const missingOrder = findOrder(orders, "o99");
if (missingOrder !== undefined) {
  console.log("Найден заказ:", missingOrder.id);
} else {
  console.log("Заказ не найден");
}

//

function countByStatus(list: IOrder[]): Record<OrderStatus, number> {
  const counts: Record<OrderStatus, number> = {
    new: 0,
    cooking: 0,
    delivering: 0,
    done: 0,
    cancelled: 0,
  };

  for (const order of list) {
    counts[order.status] += 1;
  }

  return counts;
}

console.log("Количество по статусам:", countByStatus(orders));

//

type Delivery =
  | { kind: "pickup" }
  | { kind: "courier"; address: string; fee: number };

function deliveryCost(delivery: Delivery): number {
  if (delivery.kind === "pickup") {
    return 0;
  }
  return delivery.fee;
}

//

function deliveryLabel(delivery: Delivery): string {
  if (delivery.kind === "pickup") {
    return "Самовывоз";
  }
  return `Курьер: ${delivery.address}`;
}

const pickup: Delivery = { kind: "pickup" };
const courier: Delivery = { kind: "courier", address: "ул. Ленина, 5", fee: 150 };

for (const delivery of [pickup, courier]) {
  console.log(deliveryLabel(delivery), "| стоимость:", deliveryCost(delivery));
}

export {}; 