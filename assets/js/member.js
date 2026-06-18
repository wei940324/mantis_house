const LS = {
  users: "rg_users",
  loggedIn: "rg_logged_in",
  currentAccount: "rg_current_account",
  currentUser: "rg_current_user",
};

const ORDER_KEY = "mantis_static_orders";
const REVIEW_KEY = "mantis_static_reviews";

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

document.addEventListener("DOMContentLoaded", () => {
  seedDemoData();
  if (!requireAuth()) return;

  bind();
  const user = getCurrentUser();
  renderMini(user);
  fillProfile(user);
  renderOrders();
  renderReviews();
});

function bind() {
  $$(".nav-btn").forEach((button) => {
    button.addEventListener("click", () => switchPanel(button.dataset.panel));
  });

  $("#profileForm")?.addEventListener("submit", (event) => {
    event.preventDefault();
    const msg = $("#profileMsg");
    const name = $("#name").value.trim();
    if (!name) {
      setMsg(msg, "姓名不可空白", "err");
      return;
    }

    const patch = {
      name,
      phone: $("#phone").value.trim(),
      email: $("#email").value.trim(),
      address: $("#address").value.trim(),
      build: $("#build").value.trim(),
    };
    const user = updateCurrentUser(patch);
    renderMini(user);
    setMsg(msg, "已儲存至 LocalStorage", "ok");
  });

  $("#resetBtn")?.addEventListener("click", () => {
    fillProfile(getCurrentUser());
    setMsg($("#profileMsg"), "已還原", "ok");
  });

  $("#reviewsList")?.addEventListener("click", (event) => {
    const button = event.target.closest("[data-delete-review]");
    if (!button) return;
    const id = Number(button.dataset.deleteReview);
    const reviews = loadReviews().filter((review) => review.id !== id);
    localStorage.setItem(REVIEW_KEY, JSON.stringify(reviews));
    renderReviews();
  });
}

function switchPanel(id) {
  $$(".nav-btn").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.panel === id);
  });
  $$(".panel").forEach((panel) => {
    panel.classList.toggle("is-hidden", panel.id !== id);
  });
}

function renderMini(user) {
  $("#miniName").textContent = user.name || "會員";
  $("#miniAccount").textContent = user.account || user.email || "";
}

function fillProfile(user) {
  $("#name").value = user.name || "";
  $("#account").value = user.account || user.email || "";
  $("#phone").value = user.phone || "";
  $("#email").value = user.email || "";
  $("#address").value = user.address || "";
  $("#build").value = user.build || "";
}

function renderOrders() {
  const body = $("#ordersBody");
  const empty = $("#ordersEmpty");
  const user = getCurrentUser();
  if (!body || !empty || !user) return;

  const orders = loadOrders()
    .filter((order) => Number(order.userId) === Number(user.id))
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  body.innerHTML = "";
  if (!orders.length) {
    empty.classList.remove("is-hidden");
    return;
  }

  empty.classList.add("is-hidden");
  orders.forEach((order) => {
    const total = order.items.reduce((sum, item) => sum + Number(item.price) * Number(item.quantity), 0);
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td><strong>#${order.id}</strong></td>
      <td>${new Date(order.createdAt).toLocaleString("zh-TW")}</td>
      <td>${escapeHtml(order.status || "Demo 已建立")}</td>
      <td class="right">${currency(total)}</td>
    `;
    body.appendChild(tr);
  });
}

function renderReviews() {
  const list = $("#reviewsList");
  const empty = $("#reviewsEmpty");
  const user = getCurrentUser();
  if (!list || !empty || !user) return;

  const reviews = loadReviews()
    .filter((review) => Number(review.userId) === Number(user.id))
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  list.innerHTML = "";
  if (!reviews.length) {
    empty.classList.remove("is-hidden");
    return;
  }

  empty.classList.add("is-hidden");
  list.innerHTML = reviews.map((review) => {
    const product = window.MantisData.getProductById(review.itemId, review.itemType);
    return `
      <article class="review">
        <div class="review-top">
          <div>
            <div class="review-title">${escapeHtml(product?.name || "商品")}</div>
            <div class="review-meta">
              <span>${"★".repeat(review.rating)}${"☆".repeat(5 - review.rating)}</span>
              <span>${new Date(review.createdAt).toLocaleString("zh-TW")}</span>
            </div>
          </div>
          <button class="btn" type="button" data-delete-review="${review.id}">刪除</button>
        </div>
        <div class="review-text">${escapeHtml(review.content)}</div>
      </article>
    `;
  }).join("");
}

function seedDemoData() {
  if (!localStorage.getItem(LS.users)) {
    localStorage.setItem(LS.users, JSON.stringify(window.MantisData.mockUsers));
  }
  if (!localStorage.getItem(ORDER_KEY)) {
    localStorage.setItem(ORDER_KEY, JSON.stringify(window.MantisData.mockOrders));
  }
  if (!localStorage.getItem(REVIEW_KEY)) {
    localStorage.setItem(REVIEW_KEY, JSON.stringify(window.MantisData.mockReviews));
  }
}

function requireAuth() {
  const loggedIn = localStorage.getItem(LS.loggedIn) === "1";
  const user = getCurrentUser();
  if (!loggedIn || !user?.id) {
    location.href = `login.html?returnUrl=${encodeURIComponent("member.html")}`;
    return false;
  }
  return true;
}

function getCurrentUser() {
  try {
    return JSON.parse(localStorage.getItem(LS.currentUser) || "null");
  } catch {
    return null;
  }
}

function updateCurrentUser(patch) {
  const current = { ...getCurrentUser(), ...patch };
  localStorage.setItem(LS.currentUser, JSON.stringify(current));
  localStorage.setItem(LS.currentAccount, current.account || current.email || "");

  const users = loadUsers();
  const index = users.findIndex((user) => Number(user.id) === Number(current.id));
  if (index >= 0) {
    users[index] = { ...users[index], ...patch };
    localStorage.setItem(LS.users, JSON.stringify(users));
  }
  return current;
}

function loadUsers() {
  try {
    return JSON.parse(localStorage.getItem(LS.users) || "[]");
  } catch {
    return [];
  }
}

function loadOrders() {
  try {
    return JSON.parse(localStorage.getItem(ORDER_KEY) || "[]");
  } catch {
    return [];
  }
}

function loadReviews() {
  try {
    return JSON.parse(localStorage.getItem(REVIEW_KEY) || "[]");
  } catch {
    return [];
  }
}

function setMsg(el, text, type) {
  if (!el) return;
  el.textContent = text || "";
  el.classList.remove("ok", "err");
  if (type) el.classList.add(type);
}

function currency(value) {
  return new Intl.NumberFormat("zh-TW", {
    style: "currency",
    currency: "TWD",
    maximumFractionDigits: 0,
  }).format(Number(value || 0));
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
