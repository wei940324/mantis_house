(function () {
  function updateCartBadge() {
    const badge = document.getElementById("cartBadge");
    if (!badge) return;

    const totalQty = window.MantisCartService.loadCart()
      .reduce((sum, item) => sum + Number(item.quantity || 0), 0);
    badge.textContent = totalQty;
    badge.style.display = totalQty > 0 ? "inline-block" : "none";
  }

  function initSiteHeader() {
    updateCartBadge();
    renderMemberMenu();
  }

  function renderMemberMenu() {
    const menus = document.querySelectorAll(".member-menu");
    if (!menus.length) return;

    const loggedIn = localStorage.getItem("rg_logged_in") === "1";
    const user = window.MantisCartService.getCurrentUser();
    const returnUrl = encodeURIComponent(currentReturnUrl());

    menus.forEach((menu) => {
      if (loggedIn && user) {
        menu.innerHTML = `
          <li><span class="member-greeting">Hi, ${escapeHtml(user.name || user.account || "會員")}</span></li>
          <li><a href="member.html">會員中心</a></li>
          <li><button class="member-logout" type="button">登出</button></li>
        `;
      } else {
        menu.innerHTML = `
          <li><a href="login.html?returnUrl=${returnUrl}">會員登入</a></li>
          <li><a href="register.html?returnUrl=${returnUrl}">會員註冊</a></li>
          <li><a href="member.html">會員中心</a></li>
        `;
      }
    });

    document.querySelectorAll(".member-logout").forEach((button) => {
      button.addEventListener("click", () => {
        localStorage.setItem("rg_logged_in", "0");
        localStorage.removeItem("rg_current_account");
        localStorage.removeItem("rg_current_user");
        window.location.href = "index.html";
      });
    });
  }

  function currentReturnUrl() {
    return `${location.pathname.split("/").pop() || "index.html"}${location.search}${location.hash}`;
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

  window.MantisHeader = {
    updateCartBadge,
    initSiteHeader,
    initHeaderBadge: initSiteHeader,
  };
})();
