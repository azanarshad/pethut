
const CART_UPDATED_EVENT = "pethut-cart-updated";

// Common API request function
const cartRequest = async (url, options = {}) => {
  const response = await fetch(url, {
    ...options,
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  });

  const result = await response.json().catch(() => ({}));

  if (!response.ok) {
    const error = new Error(
      result.message ||
        result.error ||
        "Something went wrong. Please try again."
    );

    error.status = response.status;
    throw error;
  }

  return result;
};

// Notify other components about cart changes
const notifyCartUpdate = (items) => {
  if (typeof window === "undefined") return;

  window.dispatchEvent(
    new CustomEvent(CART_UPDATED_EVENT, {
      detail: items,
    })
  );
};

// Get cart from MongoDB
export const getCart = async () => {
  const result = await cartRequest("/api/cart");

  return Array.isArray(result.cart) ? result.cart : [];
};

// Add product to cart
export const addCartItem = async (product) => {
  const productId = String(
    product.productId ||
      product.id ||
      product._id ||
      ""
  );

  if (!productId) {
    throw new Error("Product ID is required.");
  }

  const result = await cartRequest("/api/cart", {
    method: "POST",
    body: JSON.stringify({
      productId,
      qty: Math.max(
        1,
        Number(product.qty || product.quantity || 1)
      ),
      size: product.size || "",
      flavour: product.flavour || "",
      plan: product.plan || "once",
      hutPassChoice: product.hutPassChoice || "",
    }),
  });

  const items = Array.isArray(result.cart)
    ? result.cart
    : [];

  notifyCartUpdate(items);

  return items;
};

// Update cart item quantity
export const updateCartQuantity = async (
  cartItemId,
  qty
) => {
  if (!cartItemId) {
    throw new Error("Cart item ID is required.");
  }

  const quantity = Number(qty);

  if (
    !Number.isInteger(quantity) ||
    quantity < 1 ||
    quantity > 99
  ) {
    throw new Error("Quantity must be between 1 and 99.");
  }

  const result = await cartRequest(
    `/api/cart/${cartItemId}`,
    {
      method: "PATCH",
      body: JSON.stringify({
        qty: quantity,
      }),
    }
  );

  const items = Array.isArray(result.cart)
    ? result.cart
    : [];

  notifyCartUpdate(items);

  return items;
};

// Remove cart item
export const removeCartItem = async (cartItemId) => {
  if (!cartItemId) {
    throw new Error("Cart item ID is required.");
  }

  const result = await cartRequest(
    `/api/cart/${cartItemId}`,
    {
      method: "DELETE",
    }
  );

  const items = Array.isArray(result.cart)
    ? result.cart
    : [];

  notifyCartUpdate(items);

  return items;
};

// Clear entire cart
export const clearCart = async () => {
  const result = await cartRequest("/api/cart/clear", {
    method: "DELETE",
  });

  const items = Array.isArray(result.cart)
    ? result.cart
    : [];

  notifyCartUpdate(items);

  return items;
};
