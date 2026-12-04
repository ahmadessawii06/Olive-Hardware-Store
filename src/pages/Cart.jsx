import { useEffect, useState } from "react";
import CartPage from "./cart-design/CartPage";

const freeShippingThreshold = 1000;
const shippingFee = 24.99;
const taxRate = 0.1;

function readCart() {
  try {
    const items = JSON.parse(localStorage.getItem("cart"));
    if (Array.isArray(items)) {
      return items.map((item) => ({
        ...item,
        cartKey: item.cartKey ?? crypto.randomUUID(),
        quantity: item.quantity ?? 1,
      }));
    }
  } catch {
    // An unreadable saved cart cannot supply any lines.
  }
  return [];
}

export default function Cart() {
  const [cartItems, setCartItems] = useState(readCart);
  const [status, setStatus] = useState("");

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cartItems));
  }, [cartItems]);

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal > 0 && subtotal <= freeShippingThreshold ? shippingFee : 0;
  const tax = subtotal * taxRate;

  function updateQuantity(cartKey, quantity) {
    setCartItems((items) => items.map((item) => item.cartKey === cartKey
      ? { ...item, quantity: Math.max(1, Math.min(quantity, item.maxQuantity ?? Infinity)) }
      : item));
  }

  function removeItem(item) {
    setCartItems((items) => items.filter(({ cartKey }) => cartKey !== item.cartKey));
    setStatus(`Removed ${item.name}.`);
  }

  return (
    <CartPage
      items={cartItems}
      summary={{ subtotal, shipping, tax, total: subtotal + shipping + tax }}
      freeShippingThreshold={freeShippingThreshold}
      onQuantityChange={updateQuantity}
      onRemove={removeItem}
      status={status}
    />
  );
}
