const CATEGORY_LABELS = {
  all: "全部",
  cpu: "CPU",
  gpu: "GPU / 顯示卡",
  motherboard: "主機板",
  ram: "DDR5 RAM",
  ssd: "NVME SSD",
  psu: "電源供應器",
  case: "機殼",
  cooler: "散熱器",
  monitor: "螢幕",
  keyboard: "鍵盤",
  mouse: "滑鼠",
  headset: "耳機",
  accessory: "電競周邊",
};

const COMPONENT_CATEGORIES = [
  "cpu",
  "gpu",
  "motherboard",
  "ram",
  "ssd",
  "psu",
  "case",
  "cooler",
  "monitor",
];

const PERIPHERAL_CATEGORIES = [
  "keyboard",
  "mouse",
  "headset",
  "accessory",
];

const products = [
  item(1, "component", "Intel", "Intel Core i7-14700K", "cpu", 13900, 12, "img/Intel Core i7-14700K.jpg", "20 核心高效能處理器，適合遊戲、剪輯與多工。", { 核心: "8P + 12E", 腳位: "LGA1700", 功耗: "125W" }),
  item(2, "component", "Intel", "Intel Core i5-14600K", "cpu", 9900, 18, "img/Intel Core i5-14600K.jpg", "主流遊戲裝機常見選擇，兼顧效能與預算。", { 核心: "6P + 8E", 腳位: "LGA1700", 快取: "24MB" }),
  item(3, "component", "AMD", "AMD Ryzen 7 9700X", "cpu", 11500, 14, "img/AMD Ryzen 7 9700X.jpg", "AM5 平台 Ryzen 7 處理器，支援 DDR5 與高效率運算。", { 核心: "8C / 16T", 腳位: "AM5", 快取: "40MB" }),
  item(4, "component", "AMD", "AMD Ryzen 5 9600X", "cpu", 8490, 20, "img/AMD Ryzen 5 9600X.jpg", "適合中高階遊戲主機的 Ryzen 5 處理器。", { 核心: "6C / 12T", 腳位: "AM5", 功耗: "65W" }),

  item(5, "component", "NVIDIA", "NVIDIA GeForce RTX 5060 Ti 16GB", "gpu", 14990, 13, "img/NVIDIA GeForce RTX 5060 Ti 16GB.jpg", "16GB 顯存，適合 1080p 與 2K 遊戲。", { 顯存: "16GB GDDR7", 輸出: "HDMI / DisplayPort", 建議電源: "650W" }),
  item(6, "component", "NVIDIA", "NVIDIA GeForce RTX 5070 12GB", "gpu", 20990, 7, "img/NVIDIA GeForce RTX 5070 12GB.jpg", "RTX 5070 熱門顯示卡，適合 2K 遊戲、AI 加速與創作。", { 顯存: "12GB GDDR7", 輸出: "HDMI / DisplayPort", 建議電源: "750W" }),
  item(7, "component", "AMD", "AMD Radeon RX 9070 XT 16GB", "gpu", 23990, 6, "img/AMD Radeon RX 9070 XT 16GB.jpg", "高容量 Radeon 顯示卡，適合高解析度遊戲。", { 顯存: "16GB GDDR6", 介面: "PCIe 5.0", 建議電源: "750W" }),
  item(8, "component", "ASUS", "ASUS Dual GeForce RTX 5060 8GB", "gpu", 11990, 11, "img/ASUS Dual GeForce RTX 5060 8GB.jpg", "雙風扇設計，適合小型與主流遊戲主機。", { 顯存: "8GB GDDR7", 散熱: "雙風扇", 建議電源: "550W" }),

  item(9, "component", "ASUS", "ASUS ROG Strix B760-F Gaming WiFi", "motherboard", 6990, 10, "img/ASUS ROG Strix B760-F Gaming WiFi.jpg", "Intel LGA1700 ATX 主機板，內建 Wi-Fi 6E。", { 腳位: "LGA1700", 記憶體: "DDR5", 網路: "Wi-Fi 6E" }),
  item(10, "component", "MSI", "MSI MAG B650 Tomahawk WiFi", "motherboard", 6290, 11, "img/MSI MAG B650 Tomahawk WiFi.jpg", "AMD AM5 主機板，適合 Ryzen 平台裝機。", { 腳位: "AM5", 記憶體: "DDR5", 網路: "Wi-Fi 6E" }),
  item(11, "component", "Gigabyte", "Gigabyte B650 AORUS Elite AX", "motherboard", 5890, 9, "img/Gigabyte B650 AORUS Elite AX.jpg", "擴充性完整的 AM5 ATX 主機板。", { 腳位: "AM5", 規格: "ATX", 插槽: "M.2 x3" }),
  item(12, "component", "ASRock", "ASRock Z790 Steel Legend WiFi", "motherboard", 7990, 8, "img/ASRock Z790 Steel Legend WiFi.jpg", "Intel Z790 平台主機板，適合高階裝機。", { 腳位: "LGA1700", 晶片組: "Z790", 網路: "Wi-Fi 6E" }),

  item(13, "component", "Kingston", "Kingston Fury Beast DDR5 32GB", "ram", 3290, 24, "img/Kingston Fury Beast DDR5 32GB.jpg", "DDR5-6000 32GB 雙通道記憶體套裝。", { 容量: "32GB (16GBx2)", 頻率: "DDR5-6000", 支援: "XMP / EXPO" }),
  item(14, "component", "Corsair", "Corsair Vengeance DDR5 64GB", "ram", 15900, 9, "img/Corsair Vengeance DDR5 64GB.jpg", "64GB 大容量 DDR5 記憶體，適合創作、多工與工作站。", { 容量: "64GB (32GBx2)", 頻率: "DDR5-6000", 支援: "XMP / EXPO" }),
  item(15, "component", "G.Skill", "G.Skill Trident Z5 RGB DDR5 32GB", "ram", 4290, 16, "img/G.Skill Trident Z5 RGB DDR5 32GB.jpg", "RGB DDR5 記憶體，兼顧外觀與效能。", { 容量: "32GB", 頻率: "DDR5-6400", 燈效: "RGB" }),
  item(16, "component", "TeamGroup", "T-Force Delta RGB DDR5 32GB", "ram", 3590, 18, "img/T-Force Delta RGB DDR5 32GB.jpg", "RGB DDR5 主流裝機記憶體。", { 容量: "32GB", 頻率: "DDR5-6000", 燈效: "RGB" }),

  item(17, "component", "Samsung", "Samsung 990 Pro 1TB", "ssd", 3290, 20, "img/Samsung 990 Pro 1TB.jpg", "PCIe 4.0 NVMe SSD，適合作為系統碟。", { 容量: "1TB", 介面: "PCIe 4.0 x4", 讀取: "7450 MB/s" }),
  item(18, "component", "WD", "WD Black SN850X 2TB", "ssd", 5490, 16, "img/WD Black SN850X 2TB.jpg", "2TB 高速 SSD，適合遊戲庫與創作素材。", { 容量: "2TB", 介面: "PCIe 4.0 x4", 讀取: "7300 MB/s" }),
  item(19, "component", "Crucial", "Crucial T500 1TB", "ssd", 2790, 22, "img/Crucial T500 1TB.jpg", "高 CP 值 Gen4 SSD，適合升級系統碟。", { 容量: "1TB", 介面: "PCIe 4.0", 保固: "5 年" }),
  item(20, "component", "Kingston", "Kingston KC3000 2TB", "ssd", 4990, 13, "img/Kingston KC3000 2TB.jpg", "高速 NVMe SSD，適合大型遊戲與工作檔。", { 容量: "2TB", 介面: "PCIe 4.0", 讀取: "7000 MB/s" }),

  item(21, "component", "Corsair", "Corsair RM750e 750W Gold", "psu", 3990, 15, "img/Corsair RM750e 750W Gold.jpg", "80+ Gold 電源供應器，適合中高階顯卡。", { 瓦數: "750W", 認證: "80+ Gold", 模組化: "全模組" }),
  item(22, "component", "Seasonic", "Seasonic Focus GX850 850W Gold", "psu", 4990, 12, "img/Seasonic Focus GX850 850W Gold.jpg", "850W 金牌電源，提供高階平台穩定供電。", { 瓦數: "850W", 認證: "80+ Gold", 模組化: "全模組" }),
  item(23, "component", "MSI", "MSI MAG A750GL PCIE5", "psu", 3690, 14, "img/MSI MAG A750GL PCIE5.jpg", "支援 PCIe 5.0 與新款顯卡供電規格。", { 瓦數: "750W", 認證: "80+ Gold", 接頭: "PCIe 5.0" }),
  item(24, "component", "be quiet!", "be quiet! Pure Power 12 M 850W", "psu", 4690, 10, "img/be quiet! Pure Power 12 M 850W.jpg", "低噪音 850W 金牌電源供應器。", { 瓦數: "850W", 認證: "80+ Gold", 特色: "低噪音" }),

  item(25, "component", "NZXT", "NZXT H5 Flow", "case", 2990, 10, "img/NZXT H5 Flow.jpg", "高風流 ATX 中塔機殼，方便整線與升級。", { 規格: "ATX Mid Tower", 風流: "高風流", 側板: "透明側板" }),
  item(26, "component", "Lian Li", "Lian Li O11 Dynamic EVO", "case", 4590, 8, "img/Lian Li O11 Dynamic EVO.jpg", "展示型機殼，適合水冷與 RGB 主題配置。", { 規格: "ATX Mid Tower", 風流: "雙艙設計", 支援: "水冷" }),
  item(27, "component", "Fractal", "Fractal Design North", "case", 4990, 7, "img/Fractal Design North.jpg", "木質前面板設計，兼具質感與散熱。", { 規格: "ATX", 材質: "木質前面板", 前面板: "Mesh" }),
  item(28, "component", "Cooler Master", "Cooler Master NR200P", "case", 3290, 9, "img/Cooler Master NR200P.jpg", "Mini-ITX 小型機殼，適合精簡桌面配置。", { 規格: "Mini-ITX", 側板: "玻璃 / Mesh", 特色: "小型化" }),

  item(29, "component", "DeepCool", "DeepCool AK620 Digital", "cooler", 1890, 17, "img/DeepCool AK620 Digital.jpg", "雙塔風冷散熱器，搭配溫度顯示設計。", { 類型: "雙塔風冷", 風扇: "120mm x2", 特色: "數位顯示" }),
  item(30, "component", "ARCTIC", "ARCTIC Liquid Freezer III 360", "cooler", 4290, 7, "img/ARCTIC Liquid Freezer III 360.jpg", "360mm 一體式水冷，適合高階 CPU。", { 類型: "AIO 水冷", 冷排: "360mm", 風扇: "120mm x3" }),
  item(31, "component", "Noctua", "Noctua NH-D15 chromax.black", "cooler", 3690, 6, "img/Noctua NH-D15 chromax.black.jpg", "旗艦雙塔風冷，重視安靜與穩定。", { 類型: "雙塔風冷", 風扇: "140mm x2", 特色: "低噪音" }),
  item(32, "component", "Thermalright", "Thermalright Peerless Assassin 120 SE", "cooler", 1390, 19, "img/Thermalright Peerless Assassin 120 SE.jpg", "高 CP 值雙塔風冷散熱器。", { 類型: "雙塔風冷", 風扇: "120mm x2", 特色: "高 CP 值" }),

  item(33, "component", "ASUS", "ASUS TUF Gaming VG27AQ3A", "monitor", 7990, 9, "img/ASUS TUF Gaming VG27AQ3A.jpg", "27 吋 2K 高刷新率電競螢幕。", { 尺寸: "27 吋", 解析度: "2560x1440", 更新率: "180Hz" }),
  item(34, "component", "MSI", "MSI MAG 274QRF QD E2", "monitor", 8990, 6, "img/MSI MAG 274QRF QD E2.jpg", "量子點 2K 螢幕，兼顧色彩與遊戲。", { 尺寸: "27 吋", 解析度: "2560x1440", 更新率: "180Hz" }),
  item(35, "component", "AOC", "AOC 24G4 180Hz", "monitor", 4290, 15, "img/AOC 24G4 180Hz.jpg", "24 吋 180Hz 螢幕，適合 FPS 遊戲。", { 尺寸: "24 吋", 解析度: "1920x1080", 更新率: "180Hz" }),
  item(36, "component", "LG", "LG UltraGear 27GR93U", "monitor", 16900, 5, "img/LG UltraGear 27GR93U.jpg", "4K 144Hz 高階遊戲與創作螢幕。", { 尺寸: "27 吋", 解析度: "3840x2160", 更新率: "144Hz" }),

  item(201, "product", "Logitech", "Logitech G Pro X TKL Lightspeed", "keyboard", 4990, 18, "img2/Logitech G Pro X TKL Lightspeed.jpg", "無線 TKL 電競鍵盤，適合桌面與遊戲使用。", { 類型: "無線機械鍵盤", 連線: "Lightspeed / Bluetooth", 尺寸: "TKL" }),
  item(202, "product", "Razer", "Razer BlackWidow V4 X", "keyboard", 3690, 14, "img2/Razer BlackWidow V4 X.jpg", "機械式 RGB 鍵盤，適合遊戲與日常輸入。", { 類型: "機械鍵盤", 軸體: "Razer 軸", 燈效: "Chroma RGB" }),
  item(203, "product", "Keychron", "Keychron K8 Pro", "keyboard", 3290, 20, "img2/Keychron K8 Pro.jpg", "支援 VIA 的無線機械鍵盤。", { 類型: "機械鍵盤", 尺寸: "TKL", 連線: "藍牙 / USB-C" }),
  item(204, "product", "Ducky", "Ducky One 3 SF", "keyboard", 2990, 12, "img2/Ducky One 3 SF.jpg", "65% 小尺寸機械鍵盤，適合精簡桌面。", { 類型: "機械鍵盤", 尺寸: "65%", 特色: "熱插拔" }),

  item(205, "product", "Razer", "Razer DeathAdder V3", "mouse", 2190, 22, "img2/Razer DeathAdder V3.jpg", "輕量人體工學電競滑鼠。", { 類型: "電競滑鼠", 重量: "59g", 感應器: "Focus Pro 30K" }),
  item(206, "product", "Logitech", "Logitech G502 X", "mouse", 2490, 16, "img2/Logitech G502 X.jpg", "多按鍵電競滑鼠，適合 MOBA 與生產力。", { 類型: "電競滑鼠", 感應器: "HERO 25K", 按鍵: "13 個可編程" }),
  item(207, "product", "SteelSeries", "SteelSeries Aerox 5 Wireless", "mouse", 3990, 10, "img2/SteelSeries Aerox 5 Wireless.jpg", "輕量無線滑鼠，支援多種連線。", { 類型: "無線滑鼠", 連線: "2.4GHz / Bluetooth", 重量: "74g" }),
  item(208, "product", "ASUS", "ASUS ROG Harpe Ace Aim Lab", "mouse", 4490, 9, "img2/ASUS ROG Harpe Ace Aim Lab.jpg", "高階 FPS 無線滑鼠，追求低重量與精準。", { 類型: "無線滑鼠", 重量: "54g", 感應器: "36K" }),

  item(209, "product", "HyperX", "HyperX Cloud III", "headset", 3290, 15, "img2/HyperX Cloud III.jpg", "舒適電競耳機，適合長時間配戴。", { 類型: "電競耳機", 單體: "53mm", 連線: "3.5mm / USB" }),
  item(210, "product", "ASUS", "ASUS ROG Delta S Core", "headset", 2590, 12, "img2/ASUS ROG Delta S Core.jpg", "輕量電競耳機，支援多平台使用。", { 類型: "電競耳機", 單體: "50mm", 連線: "3.5mm" }),
  item(211, "product", "SteelSeries", "SteelSeries Arctis Nova 5 Wireless", "headset", 4990, 9, "img2/SteelSeries Arctis Nova 5 Wireless.jpg", "無線電競耳機，兼顧音質與續航。", { 類型: "無線耳機", 連線: "2.4GHz / Bluetooth", 續航: "最高 60 小時" }),
  item(212, "product", "Logitech", "Logitech G435 Lightspeed", "headset", 1990, 18, "img2/Logitech G435 Lightspeed.jpg", "輕量無線耳機，適合日常與遊戲。", { 類型: "無線耳機", 重量: "165g", 連線: "Lightspeed / Bluetooth" }),

  item(213, "product", "Elgato", "Elgato Stream Deck Neo", "accessory", 3490, 11, "img2/Elgato Stream Deck Neo.jpg", "直播快捷控制器，適合創作者工作流程。", { 類型: "直播控制器", 按鍵: "8 個 LCD", 用途: "直播 / 創作 / 快捷操作" }),
  item(214, "product", "SteelSeries", "SteelSeries QcK Prism XL", "accessory", 1790, 21, "img2/SteelSeries QcK Prism XL.jpg", "大型 RGB 滑鼠墊，提升桌面氛圍。", { 類型: "滑鼠墊", 尺寸: "XL", 燈效: "RGB" }),
  item(215, "product", "TP-Link", "TP-Link Archer TXE75E Wi-Fi 6E", "accessory", 1690, 19, "img2/TP-Link Archer TXE75E Wi-Fi 6E.jpg", "PCIe 無線網卡，支援 Wi-Fi 6E 與 Bluetooth。", { 類型: "無線網卡", 介面: "PCIe", 支援: "Wi-Fi 6E / Bluetooth 5.3" }),
  item(216, "product", "Elgato", "Elgato Wave Mic Arm LP", "accessory", 2990, 8, "img2/Elgato Wave Mic Arm LP.jpg", "低輪廓麥克風支架，適合直播與錄音桌面。", { 類型: "麥克風支架", 特色: "低輪廓", 用途: "直播 / 錄音" }),
];

const mockUsers = [
  { id: 1, name: "Demo One", account: "demo1@gmail.com", email: "demo1@gmail.com", password: "12345678", phone: "0912-345-678", address: "台北市中山區螳螂路 1 號", build: "Ryzen 7 + RTX 5070 + DDR5 64GB" },
  { id: 2, name: "Demo Two", account: "demo2@gmail.com", email: "demo2@gmail.com", password: "11223344", phone: "0922-334-455", address: "新北市板橋區裝機街 22 號", build: "Intel i7 + RTX 5060 Ti" },
];

const mockReviews = [
  review(1, 1, 6, "component", 5, "RTX 5070 跑 2K 遊戲很順，散熱也穩。", "2026-06-02T10:20:00"),
  review(2, 1, 17, "component", 5, "990 Pro 當系統碟載入速度很快。", "2026-06-02T11:30:00"),
  review(3, 2, 10, "component", 4, "B650 Tomahawk 擴充性不錯，Wi-Fi 很方便。", "2026-06-03T01:10:00"),
  review(4, 2, 201, "product", 5, "無線 TKL 鍵盤手感很好，桌面乾淨很多。", "2026-06-03T04:40:00"),
  review(5, 1, 14, "component", 5, "64GB 記憶體開剪輯軟體和瀏覽器都很夠用。", "2026-06-05T13:20:00"),
];

const mockOrders = [
  {
    id: 1001,
    userId: 1,
    status: "處理中",
    createdAt: "2026-06-02T14:05:00",
    items: [
      { itemId: 6, type: "component", quantity: 1, price: 20990 },
      { itemId: 14, type: "component", quantity: 1, price: 15900 },
    ],
  },
  {
    id: 1002,
    userId: 2,
    status: "已完成",
    createdAt: "2026-06-03T16:22:00",
    items: [
      { itemId: 3, type: "component", quantity: 1, price: 11500 },
      { itemId: 201, type: "product", quantity: 1, price: 4990 },
    ],
  },
];

function getProductsByType(type) {
  return products.filter((product) => product.type === type);
}

function getProductById(id, type = "") {
  const numericId = Number(id);
  return products.find((product) =>
    product.id === numericId && (!type || product.type === type)
  );
}

function normalizeCategory(value) {
  const key = String(value || "all").trim().toLowerCase();
  const aliases = {
    graphics: "gpu",
    memory: "ram",
    ram: "ram",
    power: "psu",
    cooling: "cooler",
    peripheral: "accessory",
    headphone: "headset",
  };
  return aliases[key] || key;
}

function item(id, type, brand, name, category, price, stock, image, description, specs) {
  return {
    id,
    type,
    brand,
    name,
    category,
    price,
    stock,
    image: cleanAssetPath(image),
    description,
    specs,
    status: stock > 0 ? "available" : "sold_out",
  };
}

function review(id, userId, itemId, itemType, rating, content, createdAt) {
  const user = mockUsers.find((candidate) => candidate.id === userId);
  return {
    id,
    userId,
    itemId,
    itemType,
    rating,
    content,
    createdAt,
    username: user?.name || "Demo User",
  };
}

function cleanAssetPath(image) {
  return String(image || "")
    .replace(/\\[rnt]/g, "")
    .replace(/[\r\n\t]/g, "")
    .replace(/\\/g, "/")
    .replace(/^(\.\.\/)+assets\//, "")
    .replace(/^assets\//, "")
    .replace(/^\/assets\//, "")
    .replace(/^\/+/, "")
    .trim();
}

window.MantisData = {
  CATEGORY_LABELS,
  COMPONENT_CATEGORIES,
  PERIPHERAL_CATEGORIES,
  products,
  mockUsers,
  mockReviews,
  mockOrders,
  getProductsByType,
  getProductById,
  normalizeCategory,
};
