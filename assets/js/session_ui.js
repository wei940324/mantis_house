// js/session-ui.js
const LS = {
  users: "rg_users",
  loggedIn: "rg_logged_in",
  currentAccount: "rg_current_account"
};

function isLoggedIn(){
  return localStorage.getItem(LS.loggedIn) === "1";
}
function currentAccount(){
  return localStorage.getItem(LS.currentAccount) || "";
}
function loadUsers(){
  try{ return JSON.parse(localStorage.getItem(LS.users) || "[]"); }
  catch{ return []; }
}
function getUser(){
  const users = loadUsers();
  return users.find(u => u.account === currentAccount()) || null;
}

function currentReturnUrl(){
  const file = location.pathname.split("/").pop() || "index.html";
  return file + location.search + location.hash;
}

// 小工具：讓我們不管 id 放在 <li> 或 <a> 都能拿到 <a>
function findAnchorById(id){
  const el = document.getElementById(id);
  if(!el) return null;
  if(el.tagName === "A") return el;
  return el.querySelector("a");
}

// 小工具：支援 hidden 控制（id 可能是 li 或 a）
function setHidden(id, hidden){
  const el = document.getElementById(id);
  if(el) el.hidden = hidden;
}

(function init(){
  // 等 DOM 完整後再做，避免抓不到元素
  if(document.readyState === "loading"){
    document.addEventListener("DOMContentLoaded", init);
    return;
  }

  const navHello  = document.getElementById("navHello");

  // 這些 id 通常在 <li> 上
  const navLoginEl    = document.getElementById("navLogin");
  const navRegisterEl = document.getElementById("navRegister");
  const navMemberEl   = document.getElementById("navMember");
  const navLogoutEl   = document.getElementById("navLogout");

  // 如果頁面根本沒有會員選單，就不要做事
  if(!navLoginEl && !navRegisterEl && !navMemberEl && !navLogoutEl){
    return;
  }

  const ret = encodeURIComponent(currentReturnUrl());

  // 自動補 returnUrl（抓到真正的 <a>）
  const loginA = findAnchorById("navLogin");
  const regA   = findAnchorById("navRegister");
  if(loginA) loginA.href = `login.html?returnUrl=${ret}`;
  if(regA)   regA.href   = `register.html?returnUrl=${ret}`;

  // 判斷是否登入
  const logged = isLoggedIn() && !!currentAccount();
  const user = logged ? getUser() : null;

  // 未登入顯示登入/註冊；已登入顯示會員中心/登出
  setHidden("navLogin", logged);
  setHidden("navRegister", logged);
  setHidden("navMember", !logged);
  setHidden("navLogout", !logged);

  // 顯示問候文字（如果你有放 navHello）
  if(navHello){
    navHello.textContent = logged ? `嗨，${user?.name || user?.account || ""}` : "";
  }

  // 登出要綁在 button 上（不是綁在 li）
  if(navLogoutEl){
    const btn = navLogoutEl.querySelector("button");
    if(btn && !btn.dataset.bound){
      btn.dataset.bound = "1";
      btn.addEventListener("click", () => {
        localStorage.setItem(LS.loggedIn, "0");
        localStorage.removeItem(LS.currentAccount);
        location.reload();
      });
    }
  }
})();

