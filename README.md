# 螳螂屋純前端靜態版

這個資料夾是依照原專案 `mantis-house` 的頁面、assets、CSS、JS 命名邏輯整理出的純前端版本。靜態版不需要 Node.js、Express、MySQL，也不會呼叫任何後端 API。

## 如何開啟

直接用瀏覽器開啟：

```text
static-site/pages/index.html
```

也可以在 `static-site` 資料夾啟動任一靜態伺服器，例如：

```cmd
cd static-site
python -m http.server 8080
```

然後開啟：

```text
http://localhost:8080/pages/index.html
```

## 使用技術

- HTML
- CSS
- JavaScript
- LocalStorage
- 原專案既有圖片與樣式資源

## Mock Data 說明

以下原本需要後端或資料庫的功能，在靜態版都改成前端 Mock Data：

- 商品資料：`assets/js/products.js`
- 商品列表、分類篩選、排序、商品詳細彈窗：`assets/js/catalogPage.js`
- 登入、註冊：`assets/js/login.js`、`assets/js/register.js`
- 購物車、數量調整、Demo 結帳：`assets/js/cartService.js`、`assets/js/cart.js`
- 會員資料、歷史訂單、評論紀錄：`assets/js/member.js`
- 站內搜尋：`assets/js/search.js`

Demo 帳號：

```text
demo1@gmail.com / 12345678
demo2@gmail.com / 11223344
```

## 資料夾結構

```text
static-site/
  pages/              # 原專案主要 HTML 頁面
  assets/
    css/              # 原專案樣式
    images/           # 共用圖片
    img/              # 零組件商品圖片
    img2/             # 周邊商品圖片
    js/               # 靜態版互動邏輯與 Mock Data
  README.md
```

## 靜態化調整

- 移除商品、會員、購物車、評論、訂單對後端 API 的依賴。
- 商品資料由 `products.js` 的 JavaScript array 提供。
- 登入與註冊只做前端驗證，成功後寫入 LocalStorage。
- 購物車與結帳資料只存在瀏覽器 LocalStorage。
- 表單送出只顯示 Demo 成功提示，不會寫入資料庫或寄送資料。
