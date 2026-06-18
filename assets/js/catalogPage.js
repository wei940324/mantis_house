(function () {
  const PLACEHOLDER = "../assets/images/placeholder-component.svg";
  const REVIEW_KEY = "mantis_static_reviews";

  function initCatalogPage(options) {
    const state = {
      itemType: options.itemType,
      page: options.page,
      categories: options.itemType === "product"
        ? window.MantisData.PERIPHERAL_CATEGORIES
        : window.MantisData.COMPONENT_CATEGORIES,
      products: window.MantisData.getProductsByType(options.itemType),
      activeCategory: "all",
      sort: "default",
      current: null,
      picked: 0,
    };

    document.addEventListener("DOMContentLoaded", () => {
      window.MantisHeader?.initSiteHeader();
      ensureSortControl(state);
      bindFilters(state);
      bindGrid(state);
      bindModal(state);
      bindReviews(state);
      bindAddToCartButton(state);
      applyInitialUrlState(state);
    });
  }

  function bindFilters(state) {
    document.querySelectorAll(".brand-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        setActiveCategory(state, window.MantisData.normalizeCategory(btn.dataset.category || "all"), true);
      });
    });
  }

  function bindGrid(state) {
    const grid = document.getElementById("grid");
    if (!grid) return;

    grid.addEventListener("click", (event) => {
      const card = event.target.closest(".card");
      if (!card) return;

      const id = Number(card.dataset.id);
      const product = state.products.find((item) => item.id === id);
      if (!product) return;

      if (event.target.closest(".js-add-cart")) {
        event.stopPropagation();
        addProductToCart(product, state.page);
        return;
      }

      openProduct(state, id);
    });
  }

  function bindModal(state) {
    byId("closeBtn")?.addEventListener("click", closeModal);
    byId("overlay")?.addEventListener("click", (event) => {
      if (event.target === byId("overlay")) closeModal();
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && byId("overlay")?.classList.contains("show")) closeModal();
    });
  }

  function bindReviews(state) {
    byId("sendReview")?.addEventListener("click", () => {
      if (!state.current) return;
      const text = byId("reviewText")?.value.trim() || "";
      if (state.picked < 1 || text.length < 2) {
        setHint("請選擇星等，並輸入至少 2 個字的評論。");
        return;
      }

      const user = window.MantisCartService.getCurrentUser();
      if (!user?.id) {
        alert("請先登入會員後再評論。");
        location.href = `login.html?returnUrl=${encodeURIComponent(state.page)}`;
        return;
      }

      const reviews = loadReviews();
      reviews.push({
        id: Date.now(),
        userId: user.id,
        username: user.name || user.account || "Demo User",
        itemId: state.current.id,
        itemType: state.current.type,
        rating: state.picked,
        content: text,
        createdAt: new Date().toISOString(),
      });
      saveReviews(reviews);

      state.picked = 0;
      byId("reviewText").value = "";
      setHint("評論已送出。");
      renderStars(state);
      renderReviews(state);
    });
  }

  function bindAddToCartButton(state) {
    byId("addToCartBtn")?.addEventListener("click", () => {
      if (state.current) addProductToCart(state.current, state.page);
    });
  }

  function applyInitialUrlState(state) {
    const params = new URLSearchParams(location.search);
    setActiveCategory(state, window.MantisData.normalizeCategory(params.get("category") || "all"), false);

    const id = Number(params.get("id"));
    if (id && state.products.some((item) => item.id === id)) {
      openProduct(state, id);
    }
  }

  function setActiveCategory(state, category, updateUrl) {
    state.activeCategory = category === "all" || state.categories.includes(category) ? category : "all";
    document.querySelectorAll(".brand-btn").forEach((btn) => {
      btn.classList.toggle("active", window.MantisData.normalizeCategory(btn.dataset.category) === state.activeCategory);
    });
    if (state.activeCategory === "all") {
      document.querySelector('.brand-btn[data-category="all"]')?.classList.add("active");
    }
    renderActiveCategory(state);

    if (updateUrl) {
      const url = state.activeCategory === "all"
        ? state.page
        : `${state.page}?category=${state.activeCategory}`;
      history.replaceState(null, "", url);
    }
  }

  function renderActiveCategory(state) {
    let list = state.activeCategory === "all"
      ? [...state.products]
      : state.products.filter((product) => product.category === state.activeCategory);

    list = sortProducts(list, state.sort);
    renderGrid(list);
  }

  function renderGrid(list) {
    const grid = byId("grid");
    if (!grid) return;

    if (!list.length) {
      grid.innerHTML = `<div class="empty">目前沒有符合條件的商品。</div>`;
      return;
    }

    grid.innerHTML = list.map((product) => `
      <article class="card" data-id="${product.id}">
        <div class="thumb">
          <img src="${assetUrl(product.image)}" alt="${escapeHtml(product.name)}" onerror="this.onerror=null;this.src='${PLACEHOLDER}';" />
        </div>
        <div class="body">
          <h3 class="name">${escapeHtml(product.name)}</h3>
          <div class="category-chip">${escapeHtml(labelFor(product.category))}</div>
          <p class="spec-summary">${escapeHtml(product.description || specsSummary(product.specs))}</p>
          <div class="meta">
            <div class="price">${money(product.price)}</div>
            <div class="stock">${product.stock > 0 ? `庫存：${product.stock}` : `<span class="soldout">售完</span>`}</div>
          </div>
          <div class="card-actions">
            <button class="card-btn js-detail" type="button">查看詳情</button>
            <button class="card-btn primary js-add-cart" type="button" ${product.stock <= 0 ? "disabled" : ""}>加入購物車</button>
          </div>
        </div>
      </article>
    `).join("");
  }

  function openProduct(state, id) {
    state.current = state.products.find((product) => product.id === id);
    if (!state.current) return;

    byId("pName").textContent = state.current.name;
    byId("pPrice").textContent = money(state.current.price);
    byId("pStock").textContent = state.current.stock > 0 ? `庫存：${state.current.stock}` : "售完";
    byId("pImg").src = assetUrl(state.current.image);
    byId("pImg").alt = state.current.name;
    byId("pImg").onerror = () => {
      byId("pImg").onerror = null;
      byId("pImg").src = PLACEHOLDER;
    };

    byId("specTable").innerHTML = Object.entries(state.current.specs || {})
      .map(([key, value]) => `<tr><td>${escapeHtml(key)}</td><td>${escapeHtml(value)}</td></tr>`)
      .join("");

    state.picked = 0;
    byId("reviewText").value = "";
    setHint("");
    byId("addToCartBtn").disabled = state.current.stock <= 0;
    renderStars(state);
    renderReviews(state);

    byId("overlay").classList.add("show");
    byId("overlay").setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
  }

  function closeModal() {
    byId("overlay")?.classList.remove("show");
    byId("overlay")?.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
  }

  function addProductToCart(product, page) {
    const user = window.MantisCartService.getCurrentUser();
    if (!user?.id) {
      alert("請先登入會員後再加入購物車。");
      location.href = `login.html?returnUrl=${encodeURIComponent(page)}`;
      return;
    }
    if (product.stock <= 0) {
      alert("商品目前售完。");
      return;
    }

    window.MantisCartService.addToCart(product);
    window.MantisHeader?.updateCartBadge();
    alert("已加入購物車。");
  }

  function renderStars(state) {
    const box = byId("stars");
    if (!box) return;
    box.innerHTML = "";
    for (let i = 1; i <= 5; i += 1) {
      const star = document.createElement("span");
      star.textContent = i <= state.picked ? "★" : "☆";
      star.addEventListener("click", () => {
        state.picked = i;
        renderStars(state);
      });
      box.appendChild(star);
    }
  }

  function renderReviews(state) {
    const list = byId("reviewList");
    const avgBox = byId("avgRating");
    if (!state.current || !list || !avgBox) return;

    const reviews = loadReviews()
      .filter((review) => review.itemId === state.current.id && review.itemType === state.current.type)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    if (!reviews.length) {
      avgBox.textContent = "目前沒有評論";
      list.innerHTML = `<div class="empty">尚無評論，登入後可以留下第一則心得。</div>`;
      return;
    }

    const avg = reviews.reduce((sum, review) => sum + Number(review.rating), 0) / reviews.length;
    avgBox.textContent = `平均 ${avg.toFixed(1)} / 5（${reviews.length} 則）`;
    list.innerHTML = reviews.map((review) => `
      <div class="review">
        <div class="review-head">
          <strong>${escapeHtml(review.username || "會員")}</strong>
          <span>${new Date(review.createdAt).toLocaleString("zh-TW")}</span>
        </div>
        <div class="rstars">${"★".repeat(review.rating)}${"☆".repeat(5 - review.rating)}</div>
        <div class="rtext">${escapeHtml(review.content)}</div>
      </div>
    `).join("");
  }

  function ensureSortControl(state) {
    const host = document.querySelector(".brand-filter");
    if (!host || document.getElementById("sortSelect")) return;

    const box = document.createElement("div");
    box.className = "sort-control";
    box.style.marginTop = "14px";
    box.innerHTML = `
      <label for="sortSelect" style="font-weight:700;margin-right:8px;">排序</label>
      <select id="sortSelect" style="background:#071121;color:#fff;border:1px solid rgba(30,144,255,.45);border-radius:8px;padding:8px 10px;">
        <option value="default">預設排序</option>
        <option value="price-asc">價格低到高</option>
        <option value="price-desc">價格高到低</option>
        <option value="stock-desc">庫存多到少</option>
        <option value="name-asc">名稱 A-Z</option>
      </select>
    `;
    host.appendChild(box);

    box.querySelector("select").addEventListener("change", (event) => {
      state.sort = event.target.value;
      renderActiveCategory(state);
    });
  }

  function sortProducts(list, sort) {
    const sorted = [...list];
    if (sort === "price-asc") sorted.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") sorted.sort((a, b) => b.price - a.price);
    if (sort === "stock-desc") sorted.sort((a, b) => b.stock - a.stock);
    if (sort === "name-asc") sorted.sort((a, b) => a.name.localeCompare(b.name));
    return sorted;
  }

  function loadReviews() {
    try {
      return JSON.parse(localStorage.getItem(REVIEW_KEY) || "null") || window.MantisData.mockReviews;
    } catch {
      return window.MantisData.mockReviews;
    }
  }

  function saveReviews(reviews) {
    localStorage.setItem(REVIEW_KEY, JSON.stringify(reviews));
  }

  function specsSummary(specs) {
    return Object.entries(specs || {}).slice(0, 3).map(([key, value]) => `${key}：${value}`).join(" / ");
  }

  function labelFor(category) {
    return window.MantisData.CATEGORY_LABELS[category] || "商品";
  }

  function assetUrl(src) {
    if (!src) return PLACEHOLDER;
    if (/^(https?:|data:)/.test(src)) return src;
    return `../assets/${String(src).split("/").map(encodeURIComponent).join("/")}`;
  }

  function money(value) {
    return `NT$ ${Number(value || 0).toLocaleString("zh-Hant-TW")}`;
  }

  function byId(id) {
    return document.getElementById(id);
  }

  function setHint(message) {
    const hint = byId("hint");
    if (hint) hint.textContent = message;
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

  window.MantisCatalog = { initCatalogPage };
})();
