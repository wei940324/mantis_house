const {
  clearCart,
  getCurrentUser,
  hydrateCartItem,
  loadCart,
  updateCartQuantity,
} = window.MantisCartService;
const { getProductsByType } = window.MantisData;

const ORDER_KEY = "mantis_static_orders";
const PLACEHOLDER = "../assets/images/placeholder-component.svg";
const promoCodes = {
  PC2026: 0.1,
  MANTIS500: 500,
  BUILD1000: 1000,
};

document.addEventListener("DOMContentLoaded", () => {
  renderCart(loadCart().map(hydrateCartItem));
  renderRecommendations();
  bindPromoCode();
  bindCheckout();
  bindQuantityControls();
});

function renderCart(items) {
  const list = byId("cartItems");
  const emptyBox = byId("emptyCartMessage");
  if (!list) return;

  if (!items.length) {
    list.innerHTML = "";
    if (emptyBox) emptyBox.style.display = "block";
    updateSummary(0, 0);
    return;
  }

  if (emptyBox) emptyBox.style.display = "none";

  let totalQty = 0;
  let subtotal = 0;

  list.innerHTML = items.map((item) => {
    const itemTotal = Number(item.price) * Number(item.quantity);
    totalQty += Number(item.quantity);
    subtotal += itemTotal;

    return `
      <div class="cart-item">
        <div class="item-checkbox"></div>
        <div class="item-image">
          <img src="${assetUrl(item.image)}" alt="${escapeHtml(item.name)}" onerror="this.onerror=null;this.src='${PLACEHOLDER}';">
        </div>
        <div class="item-details">
          <h3>${escapeHtml(item.name)}</h3>
          <div class="item-category">${item.item_type === "product" ? "周邊設備" : "核心零組件"}</div>
        </div>
        <div class="item-price">
          <div class="price">${money(item.price)}</div>
        </div>
        <div class="item-quantity">
          <button class="qty-btn qty-minus" data-id="${item.id}" data-type="${item.item_type}">−</button>
          <span class="qty-value">${item.quantity}</span>
          <button class="qty-btn qty-plus" data-id="${item.id}" data-type="${item.item_type}">＋</button>
        </div>
        <div class="item-subtotal">
          <div class="subtotal">${money(itemTotal)}</div>
          <button class="btn-remove" type="button" data-id="${item.id}" data-type="${item.item_type}">移除</button>
        </div>
      </div>
    `;
  }).join("");

  updateSummary(totalQty, subtotal);
}

function updateSummary(totalQty, subtotal) {
  setText("totalItems", totalQty);
  setText("totalPrice", money(subtotal));
  setText("subtotalPrice", money(subtotal));
  setText("finalTotal", money(subtotal));
  setText("selectedCount", totalQty);
  setText("totalDiscount", "- NT$ 0");
  setText("installmentFee", "NT$ 0");
  setText("monthly24", money(subtotal / 24));
  setText("monthly36", money(subtotal / 36));
}

function bindQuantityControls() {
  document.addEventListener("click", (event) => {
    const minus = event.target.closest(".qty-minus");
    const plus = event.target.closest(".qty-plus");
    const remove = event.target.closest(".btn-remove");
    if (!minus && !plus && !remove) return;

    const button = minus || plus || remove;
    const id = Number(button.dataset.id);
    const type = button.dataset.type;
    const currentItem = loadCart().find((item) => item.id === id && item.item_type === type);
    if (!currentItem) return;

    if (remove) {
      if (!confirm("確定要移除這個商品？")) return;
      renderCart(updateCartQuantity(id, type, 0).map(hydrateCartItem));
      return;
    }

    const nextQuantity = plus ? currentItem.quantity + 1 : currentItem.quantity - 1;
    renderCart(updateCartQuantity(id, type, nextQuantity).map(hydrateCartItem));
  });
}

function bindPromoCode() {
  const applyBtn = byId("applyPromo");
  const input = byId("promo-input");
  const message = byId("promoMessage");
  if (!applyBtn || !input || !message) return;

  applyBtn.addEventListener("click", () => {
    const code = input.value.trim().toUpperCase();
    if (!code) {
      showPromoMessage("請輸入優惠碼", "error");
      return;
    }
    if (!promoCodes[code]) {
      showPromoMessage("優惠碼無效或已過期", "error");
      return;
    }
    showPromoMessage(`優惠碼 ${code} 已套用，靜態版會在 Demo 結帳中顯示提示。`, "success");
  });
}

function bindCheckout() {
  byId("checkoutBtn")?.addEventListener("click", () => {
    const user = getCurrentUser();
    if (!user?.id) {
      alert("請先登入會員。");
      location.href = "login.html?returnUrl=cart.html";
      return;
    }

    const items = loadCart().map(hydrateCartItem);
    if (!items.length) {
      alert("購物車目前是空的。");
      return;
    }
    if (!confirm("確定要進行 Demo 結帳嗎？")) return;

    const orders = loadOrders();
    const order = {
      id: Date.now(),
      userId: user.id,
      status: "Demo 已建立",
      createdAt: new Date().toISOString(),
      items: items.map((item) => ({
        itemId: item.id,
        type: item.item_type,
        quantity: item.quantity,
        price: item.price,
      })),
    };
    orders.push(order);
    localStorage.setItem(ORDER_KEY, JSON.stringify(orders));
    clearCart();

    const overlay = byId("checkoutSuccessOverlay");
    if (overlay) {
      overlay.style.display = "flex";
      byId("checkoutSuccessBtn")?.addEventListener("click", () => {
        location.href = "member.html";
      }, { once: true });
    } else {
      alert(`結帳成功！訂單編號：${order.id}`);
      location.href = "member.html";
    }
  });
}

function renderRecommendations() {
  const host = byId("recommendations");
  if (!host) return;

  const picks = getProductsByType("product").slice(0, 4);
  host.innerHTML = picks.map((item) => `
    <a class="recommendation-card" href="shop2.html?id=${item.id}">
      <img src="${assetUrl(item.image)}" alt="${escapeHtml(item.name)}" onerror="this.onerror=null;this.src='${PLACEHOLDER}';">
      <strong>${escapeHtml(item.name)}</strong>
      <span>${money(item.price)}</span>
    </a>
  `).join("");
}

function loadOrders() {
  try {
    return JSON.parse(localStorage.getItem(ORDER_KEY) || "[]");
  } catch {
    return [];
  }
}

function showPromoMessage(text, type) {
  const message = byId("promoMessage");
  if (!message) return;
  message.textContent = text;
  message.className = `promo-message ${type}`;
  message.style.display = "block";
}

function assetUrl(src) {
  if (!src) return PLACEHOLDER;
  if (/^(https?:|data:)/.test(src)) return src;
  return `../assets/${String(src).split("/").map(encodeURIComponent).join("/")}`;
}

function money(value) {
  return `NT$ ${Number(value || 0).toLocaleString("zh-Hant-TW")}`;
}

function setText(id, value) {
  const el = byId(id);
  if (el) el.textContent = value;
}

function byId(id) {
  return document.getElementById(id);
}

function escapeHtml(value) {
  return String(value || "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  }[char]));
}
