(function () {
  const LS = {
    loggedIn: "rg_logged_in",
    currentAccount: "rg_current_account",
    currentUser: "rg_current_user",
  };

  function getCurrentUser() {
    try {
      return JSON.parse(localStorage.getItem(LS.currentUser) || "null");
    } catch {
      return null;
    }
  }

  function getCartKey() {
    const loggedIn = localStorage.getItem(LS.loggedIn) === "1";
    const user = getCurrentUser();
    const account = user?.account || localStorage.getItem(LS.currentAccount);
    return loggedIn && account ? `mantis_static_cart_${account}` : "mantis_static_cart_guest";
  }

  function loadCart() {
    try {
      return JSON.parse(localStorage.getItem(getCartKey()) || "[]").map(normalizeCartItem);
    } catch {
      return [];
    }
  }

  function saveCart(cart) {
    localStorage.setItem(getCartKey(), JSON.stringify(cart.map(normalizeCartItem)));
  }

  function clearCart() {
    localStorage.removeItem(getCartKey());
  }

  function addToCart(product, quantity = 1) {
    const cart = loadCart();
    const type = product.type || product.item_type || "component";
    const existing = cart.find((item) => item.id === product.id && item.item_type === type);

    if (existing) {
      existing.quantity += Math.max(1, Number(quantity || 1));
    } else {
      cart.push(normalizeCartItem({
        id: product.id,
        item_id: product.id,
        item_type: type,
        name: product.name,
        category: product.category,
        price: product.price,
        quantity: Math.max(1, Number(quantity || 1)),
        image: product.image,
      }));
    }

    saveCart(cart);
    return cart;
  }

  function updateCartQuantity(id, itemType, quantity) {
    const nextQuantity = Number(quantity);
    const cart = loadCart()
      .map((item) => item.id === Number(id) && item.item_type === itemType
        ? { ...item, quantity: nextQuantity }
        : item)
      .filter((item) => item.quantity > 0);
    saveCart(cart);
    return cart;
  }

  function hydrateCartItem(item) {
    const product = window.MantisData?.getProductById(item.item_id || item.id, item.item_type);
    return normalizeCartItem({
      ...product,
      ...item,
      id: item.id || product?.id,
      item_id: item.item_id || product?.id,
      item_type: item.item_type || product?.type || "component",
      name: product?.name || item.name,
      category: product?.category || item.category,
      price: product?.price ?? item.price,
      image: product?.image || item.image,
    });
  }

  function normalizeCartItem(item) {
    const type = item.item_type || item.type || "component";
    const id = Number(item.item_id || item.id);
    return {
      id,
      item_id: id,
      item_type: type,
      name: item.name || "",
      category: item.category || "",
      price: Number(item.price || 0),
      quantity: Math.max(1, Number(item.quantity || item.qty || 1)),
      image: item.image || "",
    };
  }

  window.MantisCartService = {
    getCurrentUser,
    getCartKey,
    loadCart,
    saveCart,
    clearCart,
    addToCart,
    updateCartQuantity,
    hydrateCartItem,
  };
})();
