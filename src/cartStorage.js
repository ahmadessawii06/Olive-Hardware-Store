export function addItemToCart(item, category) {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.push({
    ...item,
    quantity: 1,
    cartKey: `${category}-${item.id}-${Math.random()}`,
  });
  localStorage.setItem("cart", JSON.stringify(cart));
}
