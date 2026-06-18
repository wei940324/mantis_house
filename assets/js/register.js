const LS = {
  users: "rg_users",
  loggedIn: "rg_logged_in",
  currentAccount: "rg_current_account",
  currentUser: "rg_current_user",
  remember: "rg_remember_account",
};

const $ = (selector, root = document) => root.querySelector(selector);

document.addEventListener("DOMContentLoaded", () => {
  seedUsers();

  document.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-toggle]");
    if (btn) togglePassword(btn.dataset.toggle);
  });

  ["input", "change", "blur"].forEach((eventName) => {
    $("#regAccount")?.addEventListener(eventName, syncRegisterBtn);
    $("#regPassword")?.addEventListener(eventName, syncRegisterBtn);
    $("#regPassword2")?.addEventListener(eventName, syncRegisterBtn);
    $("#agree")?.addEventListener(eventName, syncRegisterBtn);
  });

  $("#registerForm")?.addEventListener("submit", (event) => {
    event.preventDefault();
    const msg = $("#registerMsg");
    setMsg(msg, "", "");

    const account = $("#regAccount").value.trim().toLowerCase();
    const password = $("#regPassword").value;
    const password2 = $("#regPassword2").value;
    const agree = $("#agree").checked;

    if (!looksLikeEmailOrPhone(account)) {
      setMsg(msg, "請輸入正確的手機號碼或 Email。", "err");
      return;
    }
    if (password.length < 8) {
      setMsg(msg, "密碼至少 8 碼。", "err");
      return;
    }
    if (password !== password2) {
      setMsg(msg, "兩次輸入的密碼不一致。", "err");
      return;
    }
    if (!agree) {
      setMsg(msg, "請勾選同意條款。", "err");
      return;
    }

    const users = loadUsers();
    if (users.some((user) => String(user.account || user.email).toLowerCase() === account)) {
      setMsg(msg, "此帳號已註冊。", "err");
      return;
    }

    const user = {
      id: Date.now(),
      name: "新會員",
      account,
      email: account.includes("@") ? account : "",
      phone: account.startsWith("09") ? account : "",
      password,
      address: "",
      build: "",
    };
    users.push(user);
    localStorage.setItem(LS.users, JSON.stringify(users));
    loginAs(user);

    setMsg(msg, "註冊成功！正在返回…", "ok");
    setTimeout(() => location.href = getReturnUrl(), 400);
  });

  syncRegisterBtn();
});

function syncRegisterBtn() {
  const account = $("#regAccount")?.value.trim() || "";
  const password = $("#regPassword")?.value || "";
  const password2 = $("#regPassword2")?.value || "";
  const agree = $("#agree")?.checked || false;
  const ok = looksLikeEmailOrPhone(account) && password.length >= 8 && password === password2 && agree;
  const btn = $("#registerBtn");
  if (!btn) return;
  btn.disabled = !ok;
  btn.classList.toggle("btn-primary", ok);
  btn.classList.toggle("btn-disabled", !ok);
}

function seedUsers() {
  if (loadUsers().length) return;
  localStorage.setItem(LS.users, JSON.stringify(window.MantisData.mockUsers));
}

function loadUsers() {
  try {
    return JSON.parse(localStorage.getItem(LS.users) || "[]");
  } catch {
    return [];
  }
}

function loginAs(user) {
  const currentUser = {
    id: user.id,
    account: user.account || user.email,
    name: user.name || user.account,
    email: user.email || "",
    phone: user.phone || "",
    address: user.address || "",
    build: user.build || "",
  };
  localStorage.setItem(LS.loggedIn, "1");
  localStorage.setItem(LS.currentAccount, currentUser.account);
  localStorage.setItem(LS.currentUser, JSON.stringify(currentUser));
  localStorage.setItem(LS.remember, currentUser.account);
}

function looksLikeEmailOrPhone(value) {
  const text = String(value || "").trim();
  return /.+@.+\..+/.test(text) || /^09\d{2}-?\d{3}-?\d{3}$/.test(text);
}

function togglePassword(inputId) {
  const input = document.getElementById(inputId);
  if (input) input.type = input.type === "password" ? "text" : "password";
}

function getReturnUrl() {
  const params = new URLSearchParams(location.search);
  const raw = params.get("returnUrl") || params.get("return") || "";
  return sanitizeReturnUrl(raw) || "index.html";
}

function sanitizeReturnUrl(url) {
  const value = String(url || "").trim();
  if (!value || value.includes("://") || value.startsWith("//")) return "";
  if (value.toLowerCase().startsWith("javascript:")) return "";
  return value;
}

function setMsg(el, text, type) {
  if (!el) return;
  el.textContent = text || "";
  el.classList.remove("ok", "err");
  if (type) el.classList.add(type);
}
