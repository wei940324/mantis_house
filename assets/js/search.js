const PAGE_INDEX = [
  ["首頁 | 螳螂屋", "index.html", "頁面", "首頁 螳螂屋 電腦 零組件 pc 組裝 平台", "瀏覽熱門 CPU、顯示卡、記憶體與 SSD 優惠。"],
  ["關於我們 | 螳螂屋", "about.html", "頁面", "關於我們 螳螂屋 裝機 服務 客服 平台", "專注電腦零組件、電競周邊與組裝建議的電商平台。"],
  ["最新消息", "news.html", "頁面", "最新消息 活動 到貨 優惠 公告", "查看 RTX 顯示卡、DDR5 記憶體、SSD 與套裝優惠公告。"],
  ["零組件總覽", "shop.html", "商品", "零組件總覽 cpu 主機板 顯示卡 記憶體 ssd 電源 機殼 散熱器 螢幕", "瀏覽螳螂屋核心電腦零組件商品。"],
  ["周邊設備", "shop2.html", "商品", "周邊設備 鍵盤 滑鼠 耳機 電競周邊", "瀏覽鍵盤、滑鼠、耳機與電競周邊。"],
  ["會員登入", "login.html", "會員", "會員 登入 demo", "會員登入頁面。"],
  ["會員註冊", "register.html", "會員", "會員 註冊 demo", "會員註冊頁面。"],
  ["會員中心", "member.html", "會員", "會員 中心 訂單 評論", "查看會員資料、歷史訂單與評論紀錄。"],
  ["購物車", "cart.html", "購物", "購物車 結帳 訂單", "查看已加入購物車的零組件與周邊商品。"],
  ["CPU｜分類導覽", "cpu.html", "分類", "cpu intel amd core ryzen 處理器", "處理器是電腦運算核心。"],
  ["顯示卡｜分類導覽", "gpu.html", "分類", "顯示卡 gpu rtx rx nvidia amd", "顯示卡影響遊戲幀率、AI 加速與創作輸出。"],
  ["記憶體｜分類導覽", "memory.html", "分類", "記憶體 memory ram ddr5 32gb 64gb", "DDR5 記憶體影響多工、創作與遊戲載入體驗。"],
  ["SSD｜分類導覽", "ssd.html", "分類", "ssd nvme pcie samsung wd 儲存", "NVMe SSD 適合作為系統碟、遊戲庫與創作素材。"],
  ["周邊設備｜分類導覽", "peripherals.html", "分類", "鍵盤 滑鼠 耳機 電競周邊 peripheral", "打造完整桌面與遊戲體驗。"],
].map(([title, url, category, keywords, excerpt]) => ({ title, url, category, keywords, excerpt }));

document.addEventListener("DOMContentLoaded", () => {
  const params = new URLSearchParams(location.search);
  const qRaw = params.get("q") || "";
  const q = normalize(qRaw);

  const input = document.getElementById("searchInput");
  const list = document.getElementById("resultList");
  const meta = document.getElementById("resultMeta");
  if (input) input.value = qRaw;
  if (!list || !meta) return;

  if (!q) {
    meta.textContent = "請輸入關鍵字搜尋（可搜尋品牌、商品、頁面內容）";
    list.innerHTML = "";
    return;
  }

  const data = [...PAGE_INDEX, ...productIndex()];
  const results = data
    .map((item) => ({ ...item, _score: scoreItem(item, q) }))
    .filter((item) => item._score > 0)
    .sort((a, b) => b._score - a._score || a.title.localeCompare(b.title));

  meta.textContent = `關鍵字「${qRaw}」找到 ${results.length} 筆結果`;

  if (!results.length) {
    list.innerHTML = `<div class="no-result">找不到相關內容，換個關鍵字試試看。</div>`;
    return;
  }

  list.innerHTML = results.map((item) => `
    <a class="result-card" href="${escapeHtml(item.url)}">
      <div class="result-top">
        <div class="result-title">${highlight(item.title, q)}</div>
        <div class="result-tag">${escapeHtml(item.category || "內容")}</div>
      </div>
      <div class="result-excerpt">${highlight(item.excerpt || "", q)}</div>
      <div class="result-url">${escapeHtml(item.url)}</div>
    </a>
  `).join("");
});

function productIndex() {
  return window.MantisData.products.map((product) => ({
    title: product.name,
    url: product.type === "product"
      ? `shop2.html?category=${product.category}&id=${product.id}`
      : `shop.html?category=${product.category}&id=${product.id}`,
    category: window.MantisData.CATEGORY_LABELS[product.category] || "商品",
    keywords: `${product.brand} ${product.name} ${product.category} ${Object.values(product.specs || {}).join(" ")}`,
    excerpt: `${product.description} 參考價 ${money(product.price)}，庫存 ${product.stock} 件。`,
  }));
}

function scoreItem(item, q) {
  const title = normalize(item.title);
  const keywords = normalize(item.keywords);
  const excerpt = normalize(item.excerpt);
  let score = 0;
  if (title.includes(q)) score += 5;
  if (keywords.includes(q)) score += 3;
  if (excerpt.includes(q)) score += 1;
  return score;
}

function normalize(value) {
  return String(value || "").toLowerCase().trim();
}

function highlight(text, q) {
  if (!q) return escapeHtml(text);
  const re = new RegExp(`(${q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`, "ig");
  return escapeHtml(text).replace(re, "<mark>$1</mark>");
}

function money(value) {
  return `NT$ ${Number(value || 0).toLocaleString("zh-Hant-TW")}`;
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
