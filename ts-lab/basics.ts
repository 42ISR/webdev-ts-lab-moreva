type OrderStatus = "new" | "cooking" | "delivering" | "done" | "cancelled"

function statusLabel(status: OrderStatus): string {
    switch (status) {
    case "new":
        return "Новый";
    case "cooking":
        return "Готовится";
    case "delivering":
        return "В доставке";
    case "done":
        return "Завершён";
    case "cancelled":
        return "Отменён";
    default: 
        return "Неизвестный статус";
}
}

function orderTotal(price: number, quantity: number, 
deliveryFee: number = 0): number {
    return price * quantity + deliveryFee;
}

console.log("С доставкой:", orderTotal(670, 2, 520)); 
console.log("Без доставки:", orderTotal(520, 2)); 

function isFinalStatus(status: OrderStatus): boolean {
    return status === "done" || status === "cancelled";
}


function parseQuantity(raw: unknown): number | null {
  if (typeof raw === "number") {
    if (Number.isInteger(raw) && raw > 0) {
      return raw;
    }
    return null;
  }

  if (typeof raw === "string") {
    const value = Number(raw);
    if (Number.isInteger(value) && value > 0) {
      return value;
    }
    return null;
  }

  return null;
}

type Discount = 0 | 5 | 10 | 15;

function applyDiscount(total: number, discount: Discount): number {
  return total - (total * discount) / 100;
}

const baseTotal = orderTotal(250, 2, 150); 
const discounts: Discount[] = [0, 10, 15];
for (const discount of discounts) {
  console.log(`Скидка ${discount}%:`, applyDiscount(baseTotal, discount));
}

export {};