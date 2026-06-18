const LS = {
  users: "rg_users",
  loggedIn: "rg_logged_in",
  currentAccount: "rg_current_account",
  currentUser: "rg_current_user",
  remember: "rg_remember_account",
};

const $ = (selector, root = document) => root.querySelector(selector);
let step = 1;

document.addEventListener("DOMContentLoaded", () => {
  seedUsers();
  const returnUrl = getReturnUrl();

  const remembered = localStorage.getItem(LS.remember);
  if (remembered) {
    $("#loginAccount").value = remembered;
    $("#rememberAccount").checked = true;
  }

  document.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-toggle]");
    if (btn) togglePassword(btn.dataset.toggle);
  });

  $("#forgotBtn")?.addEventListener("click", () => {
    alert("Demo 靜態版：忘記密碼流程僅顯示提示，不會寄送 Email。");
  });

  $("#loginForm")?.addEventListener("submit", (event) => {
    event.preventDefault();
    const msg = $("#loginMsg");
    setMsg(msg, "", "");

    const account = $("#loginAccount").value.trim().toLowerCase();
    const remember = $("#rememberAccount").checked;
    if (remember) localStorage.setItem(LS.remember, account);
    else localStorage.removeItem(LS.remember);

    if (!looksLikeEmailOrPhone(account)) {
      setMsg(msg, "請輸入正確的手機號碼或 Email。", "err");
      return;
    }

    if (step === 1) {
      $("#loginPasswordBlock").classList.remove("is-hidden");
      $("#loginPassword").focus();
      $("#loginSubmitBtn").textContent = "登入";
      step = 2;
      return;
    }

    const password = $("#loginPassword").value;
    if (!password || password.length < 8) {
      setMsg(msg, "請輸入密碼（至少 8 碼）。", "err");
      return;
    }

    const user = loadUsers().find((candidate) =>
      [candidate.account, candidate.email, candidate.phone]
        .filter(Boolean)
        .map((value) => String(value).toLowerCase())
        .includes(account)
    );

    if (!user || user.password !== password) {
      setMsg(msg, "帳號或密碼錯誤。", "err");
      return;
    }

    loginAs(user);
    setMsg(msg, "登入成功！正在返回…", "ok");
    setTimeout(() => location.href = returnUrl, 350);
  });
});

function seedUsers() {
  const existing = loadUsers();
  if (existing.length) return;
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
    email: user.email || user.account,
    phone: user.phone || "",
    address: user.address || "",
    build: user.build || "",
  };
  localStorage.setItem(LS.loggedIn, "1");
  localStorage.setItem(LS.currentAccount, currentUser.account);
  localStorage.setItem(LS.currentUser, JSON.stringify(currentUser));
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
