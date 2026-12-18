type OrderStatus = "new" | "cooking" | "delivering" | "done" | "cancelled"

interface IMenuItem {
  readonly id: string;
  title: string;
  price: number;
  tags?: string[];
  label(): string;
}

const menu: IMenuItem[] = [
  {
    id: "m1",
    title: "Капучино",
    price: 250,
    tags: ["напиток", "кофе"],
    label() {
      return `${this.title} — ${this.price} ₽`;
    },
  },
  {
    id: "m2",
    title: "Круассан",
    price: 180,
    tags: ["выпечка"],
    label() {
      return `${this.title} — ${this.price} ₽`;
    },
  },
  {
    id: "m3",
    title: "Чизкейк",
    price: 320,
    label() {
      return `${this.title} — ${this.price} ₽`;
    },
  },
];

for (const item of menu) {
  console.log(item.label());
}

//

interface IOrderItem {
  menuItemId: string;
  title: string;
  price: number;
  quantity: number;
  comment?: string;
}

function itemTotal(item: IOrderItem): number {
  return item.price * item.quantity;
}

const cappuccinoItem: IOrderItem = {
  menuItemId: "m1",
  title: "Капучино",
  price: 250,
  quantity: 2,
};

console.log("Стоимость позиции:", itemTotal(cappuccinoItem));

//

interface ICustomer {
  name: string;
  phone: string;
}

interface IOrder {
  id: string;
  customer: ICustomer;
  items: IOrderItem[];
  status: OrderStatus;
  createdAt: string;
}

function orderTotal(order: IOrder): number {
  let total = 0;
  for (const item of order.items) {
    total += item.price * item.quantity;
  }
  return total;
}

const order: IOrder = {
  id: "o1",
  customer: { name: "Анна", phone: "+7 900 000-00-01" },
  items: [
    { menuItemId: "m1", title: "Капучино", price: 250, quantity: 2 },
    {
      menuItemId: "m3",
      title: "Чизкейк",
      price: 320,
      quantity: 1,
      comment: "без сахара",
    },
  ],
  status: "new",
  createdAt: "2026-11-24T10:00:00",
};

console.log("Сумма заказа:", orderTotal(order));

//

const {
  id: orderId,
  status: orderStatus,
  customer: { name: customerName },
} = order;

const firstItem = order.items[0];
const { title: firstItemTitle, comment: firstItemComment = "без комментария" } =
  firstItem;

console.log("Заказ:", orderId, "| статус:", orderStatus, "| клиент:", customerName);
console.log("Первая позиция:", firstItemTitle, "|", firstItemComment);

//

function canAfford(wallet: { balance: number }, price: number): boolean {
  return wallet.balance >= price;
}

const wallet = { balance: 500, currency: "RUB" };
console.log("Хватает денег:", canAfford(wallet, 300));

export {};