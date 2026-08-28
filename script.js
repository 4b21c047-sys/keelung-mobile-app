const screens = [...document.querySelectorAll(".app-screen")];
const tabs = [...document.querySelectorAll("[data-tab]")];
const toast = document.querySelector(".toast");
const sheet = document.querySelector(".quick-sheet");
const phoneShell = document.querySelector(".phone-shell");
const searchForm = document.querySelector(".search-card");
const listingCount = document.querySelector("[data-listing-count]");
const profileDrawer = document.querySelector(".profile-drawer");
const drawerBackdrop = document.querySelector(".drawer-backdrop");
const currentTime = document.querySelector("[data-current-time]");
const originalText = new WeakMap();
const originalPlaceholders = new WeakMap();
const originalToasts = new WeakMap();
let currentLocale = "en";
let toastTimer;
let previousMainScreen = "homes";

const translations = {
  "zh-TW": {
    "Find a Space": "尋找空間", "Nearby Spaces": "附近空間", "3 listings": "3 個空間", Search: "搜尋",
    "Turn vacant houses behind the colorful village into stages for creators.": "讓彩色屋後方的閒置空間，成為創作者的舞台。",
    "Keelung Community House": "基隆社區之家", "No. 27 Processing Studio": "27 號加工工作室", "Clock Keeper's House": "守時人之家",
    "Exhibition-ready": "適合展覽", "Sea view": "海景", "Workshop-ready": "適合工作坊", Workbenches: "附工作台", "Residency-ready": "適合駐村", Loft: "閣樓",
    Spaces: "空間", Connect: "合作", Progress: "進度", Map: "地圖", "Connect with Artists": "與藝術家連結", "Progress & Outcomes": "進度與成果",
    "Propose a collaboration": "提出合作邀請", "Spaces Available for Shared Use": "可共同使用的空間", "Preparation progress": "準備進度",
    Home: "首頁", "My Bookings": "我的預約", "My Messages": "我的訊息", "Change Language": "更改語言", Logout: "登出", Hello: "你好",
    "Back to listings": "返回列表", Area: "面積", "Available hours": "可使用時間", Layout: "格局", Amenities: "設備", "Space Preview": "空間預覽",
    "Main space": "主要空間", "Entrance / Loading": "入口／裝卸區", "Utility area": "盥洗區", "Rental fee": "租金", "Book this space": "預約此空間",
    "September 2026 Availability": "2026 年 9 月空房狀況", Available: "可預約", Booked: "已預約", Dates: "日期", Venue: "地點",
    "About the Exhibition": "展覽介紹", "About the Event": "活動介紹", Highlights: "亮點", Organizer: "主辦單位", Location: "地點",
    "Aki Ceramics": "Aki 陶藝", Ceramics: "陶藝", "Harbor Light Studio": "港灣之光工作室", "Sound art": "聲音藝術", "Ohara Paper": "Ohara 紙藝", "Paper and bookbinding": "紙藝與裝幀",
    "My Messages": "我的訊息", All: "全部", Unread: "未讀", Replied: "已回覆", "My Bookings": "我的預約", Upcoming: "即將到來", Past: "過去", Cancelled: "已取消",
    "Change language": "更改語言", Cancel: "取消", English: "英文", Japanese: "日文", Spanish: "西班牙文", French: "法文",
    "New Update": "新增動態", Title: "標題", Update: "內容", Publish: "發布", "Create Draft": "建立草稿", "App Version 1.0.0": "App 版本 1.0.0"
  },
  "zh-CN": {
    "Find a Space": "寻找空间", "Nearby Spaces": "附近空间", "3 listings": "3 个空间", Search: "搜索", Spaces: "空间", Connect: "合作", Progress: "进度", Map: "地图",
    "Connect with Artists": "与艺术家联系", "Progress & Outcomes": "进度与成果", Home: "首页", "My Bookings": "我的预订", "My Messages": "我的消息", "Change Language": "更改语言", Logout: "退出登录",
    "Back to listings": "返回列表", Area: "面积", "Available hours": "可用时间", Layout: "布局", Amenities: "设施", "Space Preview": "空间预览", "Rental fee": "租金", "Book this space": "预订此空间",
    "September 2026 Availability": "2026 年 9 月空房情况", Available: "可预订", Booked: "已预订", Dates: "日期", Venue: "地点", Highlights: "亮点", Organizer: "主办方", Location: "地点",
    All: "全部", Unread: "未读", Replied: "已回复", Upcoming: "即将到来", Past: "过去", Cancelled: "已取消", Cancel: "取消", Search: "搜索", Publish: "发布"
  },
  ja: {
    "Find a Space": "空き家を探す", "Nearby Spaces": "近くの空き家", "3 listings": "3件", Search: "検索", Spaces: "空き家", Connect: "コラボ", Progress: "進捗", Map: "地図",
    "Connect with Artists": "作家とつながる", "Progress & Outcomes": "進捗・成果", Home: "ホーム", "My Bookings": "予約一覧", "My Messages": "メッセージ", "Change Language": "言語を変更", Logout: "ログアウト",
    "Back to listings": "一覧へ戻る", Area: "広さ", "Available hours": "利用可能時間", Layout: "間取り", Amenities: "設備", "Space Preview": "間取りプレビュー", "Rental fee": "利用料", "Book this space": "この空き家を予約する",
    "September 2026 Availability": "2026年9月の空き状況", Available: "空き", Booked: "予約済み", Dates: "期間", Venue: "会場", Highlights: "見どころ", Organizer: "主催", Location: "所在地",
    All: "すべて", Unread: "未読", Replied: "返信済み", Upcoming: "今後", Past: "過去", Cancelled: "キャンセル", Cancel: "キャンセル", Publish: "投稿する"
  },
  es: {
    "Find a Space": "Buscar un espacio", "Nearby Spaces": "Espacios cercanos", "3 listings": "3 espacios", Search: "Buscar", Spaces: "Espacios", Connect: "Conectar", Progress: "Progreso", Map: "Mapa",
    "Connect with Artists": "Conecta con artistas", "Progress & Outcomes": "Progreso y resultados", Home: "Inicio", "My Bookings": "Mis reservas", "My Messages": "Mis mensajes", "Change Language": "Cambiar idioma", Logout: "Cerrar sesión",
    "Back to listings": "Volver a la lista", Area: "Área", "Available hours": "Horario disponible", Layout: "Distribución", Amenities: "Servicios", "Space Preview": "Vista del espacio", "Rental fee": "Tarifa", "Book this space": "Reservar este espacio",
    "September 2026 Availability": "Disponibilidad en septiembre de 2026", Available: "Disponible", Booked: "Reservado", Dates: "Fechas", Venue: "Lugar", Highlights: "Destacados", Organizer: "Organizador", Location: "Ubicación",
    All: "Todos", Unread: "No leídos", Replied: "Respondidos", Upcoming: "Próximas", Past: "Pasadas", Cancelled: "Canceladas", Cancel: "Cancelar", Publish: "Publicar"
  },
  fr: {
    "Find a Space": "Trouver un espace", "Nearby Spaces": "Espaces à proximité", "3 listings": "3 espaces", Search: "Rechercher", Spaces: "Espaces", Connect: "Collaborer", Progress: "Progrès", Map: "Carte",
    "Connect with Artists": "Rencontrer des artistes", "Progress & Outcomes": "Progrès et résultats", Home: "Accueil", "My Bookings": "Mes réservations", "My Messages": "Mes messages", "Change Language": "Changer de langue", Logout: "Déconnexion",
    "Back to listings": "Retour à la liste", Area: "Surface", "Available hours": "Horaires disponibles", Layout: "Disposition", Amenities: "Équipements", "Space Preview": "Aperçu de l’espace", "Rental fee": "Tarif", "Book this space": "Réserver cet espace",
    "September 2026 Availability": "Disponibilités en septembre 2026", Available: "Disponible", Booked: "Réservé", Dates: "Dates", Venue: "Lieu", Highlights: "Points forts", Organizer: "Organisateur", Location: "Localisation",
    All: "Tous", Unread: "Non lus", Replied: "Répondus", Upcoming: "À venir", Past: "Passées", Cancelled: "Annulées", Cancel: "Annuler", Publish: "Publier"
  }
};

Object.assign(translations["zh-TW"], {
  "Traditional Chinese (Taiwan)": "繁體中文（台灣）", "Traditional Chinese (Hong Kong)": "繁體中文（香港）", "Traditional Chinese (Macau)": "繁體中文（澳門）", "Simplified Chinese": "簡體中文",
  "English (UK)": "英文（英國）", "English (Australia)": "英文（澳洲）", "English (India)": "英文（印度）", "Spanish (Latin America)": "西班牙文（拉丁美洲）",
  "Exhibition space, loft, quiet...": "展覽空間、閣樓、安靜……", "A former fishing-gear warehouse behind Zhengbin Harbor's colorful houses.": "位於正濱漁港彩色屋後方，由舊漁具倉庫改造而成。",
  "A vacant house with workbenches, ideal for small projects and workshops.": "附有工作台的閒置空間，適合小型創作與工作坊。", "A quiet loft space designed for artists working on longer residencies.": "附閣樓的安靜空間，適合長期駐村創作。",
  "A converted fishing-gear warehouse with high ceilings, ideal for exhibitions.": "由漁具倉庫改造，挑高空間非常適合舉辦展覽。", "Formerly a fishing-net processing shed, with its original wooden workbenches still in place.": "過去是漁網加工小屋，原有木製工作台仍完整保留。",
  "Once home to the family who maintained the clock that marked the fishing schedule.": "這裡曾是管理漁業作息時鐘之家族的住所。", "Once used to repair fishing nets, this was a gathering place for fishers until the 1970s.": "這裡曾用於修補漁網，直到 1970 年代都是漁民聚會的場所。",
  "Power outlets": "電源插座", Lighting: "照明", Water: "供水", Restroom: "洗手間", "Air conditioning": "空調", "Ground floor": "一樓", courtyard: "庭院", Ceiling: "天花板高度", workbenches: "工作台",
  "Open · Joint exhibition partner": "開放合作・聯合展覽夥伴", "Open · Workshop co-host": "開放合作・工作坊共同主辦", "Open · Material sharing": "開放合作・材料共享",
  "About the Event": "活動介紹", "About the Exhibition": "展覽介紹", "Unique Ceramic Works": "獨特陶藝作品", "Artist Interaction": "藝術家交流", "Limited Merchandise": "限量商品",
  "Immersive Sound Installations": "沉浸式聲音裝置", "Hands-on Workshop": "實作工作坊", "Live Performances": "現場演出", "Handmade Paper Demonstration": "手工紙示範", "Bookbinding Workshop": "裝幀工作坊", "Material Sharing": "材料共享",
  "Aki Ceramics presents a series of ceramic works that explore the relationship between human, memory, and everyday objects. Through playful figures and delicate glazes, the exhibition invites audiences to rediscover warmth in daily life.": "Aki Ceramics 以一系列陶藝作品探索人、記憶與日常物件之間的關係。透過充滿趣味的人物造型與細膩釉色，邀請觀眾重新發現生活中的溫度。",
  "Harbor Light Studio explores the relationship between sound, space, and the harbor. Through installations and live performances, the event invites audiences to listen, feel, and connect.": "Harbor Light Studio 探索聲音、空間與港口之間的關係，透過裝置與現場演出，邀請觀眾聆聽、感受並建立連結。",
  "Ohara Paper invites artists and makers to explore the beauty of handmade paper and bookbinding. Through demonstrations and hands-on activities, participants will learn, create, and share materials.": "Ohara Paper 邀請藝術家與創作者探索手工紙和裝幀之美，透過示範與實作活動，一起學習、創作並分享材料。",
  "Experience Aki's signature figures and ceramic art.": "體驗 Aki 具代表性的人物造型與陶藝作品。", "Meet the artist and join guided tours on weekends.": "與藝術家交流，並參加週末導覽。", "Exclusive exhibition merchandise available.": "現場提供展覽限定商品。",
  "Experience spatial sound art inspired by the harbor.": "體驗受港口啟發的空間聲音藝術。", "Join the workshop and create your own sound piece.": "參加工作坊，創作自己的聲音作品。", "Enjoy live sound performances by local artists.": "欣賞在地藝術家的聲音現場演出。",
  "See the traditional process of handmade paper making.": "觀看傳統手工造紙流程。", "Learn simple binding techniques and make your own notebook.": "學習基礎裝幀技巧並製作自己的筆記本。", "Bring and share your paper or binding materials with others.": "帶來紙材或裝幀材料與其他人分享。",
  "Community & Culture Center": "社區與文化中心", "Art & Culture Space": "藝術與文化空間", "Joint exhibition partner": "聯合展覽夥伴", "Workshop co-host": "工作坊共同主辦", "Material sharing": "材料共享",
  "Preparing the Between the Tides Exhibition": "籌備《潮汐之間》展覽", "Harbor-Clay Glaze Tests": "港灣陶土釉色測試", "The fishing-net hanging installation prototype is complete. We are adjusting the lighting for opening day.": "漁網懸掛裝置原型已完成，正在為開幕日調整燈光。",
  "The fishing-net hanging installation prototype is complete. Lighting is being adjusted for the September 4 opening.": "漁網懸掛裝置原型已完成，正為 9 月 4 日開幕調整燈光。", "Twelve glaze samples mixed with local sand have been fired. Residents also lent us vintage tea bowls.": "已燒製十二種混合在地沙土的釉色樣本，居民也借出了老茶碗。",
  "Share exhibition preparations, community moments, and production notes.": "分享展覽籌備、社區交流與創作筆記。", "2 bookings · Shared use available": "2 筆預約・可洽談共同使用", "1 booking · Shared use available": "1 筆預約・可洽談共同使用",
  "Thank you for your message.": "感謝您的訊息。", "We will get back to you soon.": "我們會盡快回覆。", "Your booking has been confirmed!": "您的預約已確認！", "Check-in details attached.": "已附上入住資訊。",
  "How can we help you": "我們可以如何協助您", "with your upcoming stay?": "準備即將到來的住宿？", "Special event this weekend!": "本週末有特別活動！", "Don't miss out!": "千萬別錯過！", "Here is the information you": "以下是您所需要的資訊", requested: "。", "Important notice about public": "關於大眾運輸時刻的重要通知", "transportation schedule.": "。",
  "Data from: Keelung City Government": "資料來源：基隆市政府", "Start": "開始", "Save": "儲存", "All spaces shown": "已顯示所有空間", "Booking request sent": "預約請求已送出", "Post saved": "貼文已儲存", "Draft created": "草稿已建立"
});

translations["zh-CN"] = { ...translations["zh-TW"], ...translations["zh-CN"] };

const languageLocales = {
  "Traditional Chinese (Taiwan)": "zh-TW", "Traditional Chinese (Hong Kong)": "zh-TW", "Traditional Chinese (Macau)": "zh-TW",
  "Simplified Chinese": "zh-CN", Japanese: "ja", Spanish: "es", "Spanish (Latin America)": "es", French: "fr"
};

function applyLanguage(locale) {
  const dictionary = translations[locale] || {};
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let node;
  while ((node = walker.nextNode())) {
    if (!originalText.has(node)) originalText.set(node, node.nodeValue);
    const source = originalText.get(node);
    const trimmed = source.trim();
    if (!trimmed) continue;
    const translated = dictionary[trimmed] || trimmed;
    node.nodeValue = source.replace(trimmed, translated);
  }
  document.querySelectorAll("input[placeholder]").forEach((input) => {
    if (!originalPlaceholders.has(input)) originalPlaceholders.set(input, input.placeholder);
    const source = originalPlaceholders.get(input);
    input.placeholder = dictionary[source] || source;
  });
  document.querySelectorAll("[data-toast]").forEach((element) => {
    if (!originalToasts.has(element)) originalToasts.set(element, element.dataset.toast);
    const source = originalToasts.get(element);
    element.dataset.toast = dictionary[source] || source;
  });
  currentLocale = locale;
  document.documentElement.lang = locale;
  localStorage.setItem("app-locale", locale);
}

function updateStatusTime() {
  currentTime.textContent = new Intl.DateTimeFormat("en", {
    hour: "numeric",
    minute: "2-digit",
    hour12: false,
  }).format(new Date());
}

updateStatusTime();
setInterval(updateStatusTime, 30000);

function showScreen(name) {
  if (!name.endsWith("-detail")) {
    previousMainScreen = name;
  }

  phoneShell.classList.remove("studio-expanded");
  phoneShell.classList.toggle("language-mode", name === "language");
  phoneShell.classList.toggle("messages-mode", name === "messages");
  phoneShell.classList.toggle("bookings-mode", name === "bookings");
  phoneShell.classList.toggle("map-mode", name === "map");
  phoneShell.classList.toggle("artist-detail-mode", name === "aki-detail" || name === "harbor-detail" || name === "ohara-detail");

  screens.forEach((screen) => {
    screen.classList.toggle("active", screen.dataset.screen === name);
    if (screen.dataset.screen === name) {
      screen.scrollTop = 0;
    }
  });

  tabs.forEach((tab) => {
    tab.classList.toggle("active", tab.dataset.tab === name);
  });
}

function showToast(message) {
  clearTimeout(toastTimer);
  toast.textContent = translations[currentLocale]?.[message] || message;
  toast.classList.add("show");
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2100);
}

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    if (tab.dataset.tab === "map") {
      history.replaceState(null, "", "#map");
    } else {
      history.replaceState(null, "", window.location.pathname);
    }
    showScreen(tab.dataset.tab);
  });
});

function setMenuOpen(isOpen) {
  profileDrawer.classList.toggle("open", isOpen);
  drawerBackdrop.classList.toggle("open", isOpen);
  profileDrawer.setAttribute("aria-hidden", String(!isOpen));
}

document.querySelector("[data-open-menu]").addEventListener("click", () => setMenuOpen(true));
document.querySelectorAll("[data-close-menu]").forEach((button) => {
  button.addEventListener("click", () => setMenuOpen(false));
});
document.querySelector("[data-drawer-home]").addEventListener("click", () => {
  history.replaceState(null, "", window.location.pathname);
  showScreen("homes");
  setMenuOpen(false);
});

document.querySelector("[data-open-language]").addEventListener("click", () => {
  setMenuOpen(false);
  showScreen("language");
});

document.querySelector("[data-open-messages]").addEventListener("click", () => {
  setMenuOpen(false);
  showScreen("messages");
});

document.querySelector("[data-open-bookings]").addEventListener("click", () => {
  setMenuOpen(false);
  showScreen("bookings");
});

document.querySelector("[data-bookings-back]").addEventListener("click", () => showScreen("homes"));

document.querySelectorAll("[data-booking-filter]").forEach((filter) => {
  filter.addEventListener("click", () => {
    document.querySelectorAll("[data-booking-filter]").forEach((tab) => tab.classList.remove("active"));
    filter.classList.add("active");
    document.querySelectorAll("[data-booking-state]").forEach((booking) => {
      booking.hidden = booking.dataset.bookingState !== filter.dataset.bookingFilter;
    });
  });
});

document.querySelector("[data-messages-back]").addEventListener("click", () => showScreen("homes"));

document.querySelectorAll("[data-message-filter]").forEach((filter) => {
  filter.addEventListener("click", () => {
    document.querySelectorAll("[data-message-filter]").forEach((tab) => tab.classList.remove("active"));
    filter.classList.add("active");
    document.querySelectorAll("[data-message-state]").forEach((message) => {
      message.hidden = filter.dataset.messageFilter !== "all" && message.dataset.messageState !== filter.dataset.messageFilter;
    });
  });
});

document.querySelector("[data-language-cancel]").addEventListener("click", () => showScreen("homes"));

document.querySelectorAll("[data-language]").forEach((language) => {
  language.addEventListener("click", () => {
    document.querySelectorAll("[data-language]").forEach((option) => {
      option.classList.remove("selected");
      option.querySelector("b").textContent = "";
    });
    language.classList.add("selected");
    language.querySelector("b").textContent = "✓";
    const locale = languageLocales[language.dataset.language] || "en";
    applyLanguage(locale);
    showToast(`${language.dataset.language} selected`);
    setTimeout(() => showScreen("homes"), 450);
  });
});

document.querySelector("[data-language-search]").addEventListener("input", (event) => {
  const query = event.target.value.trim().toLowerCase();
  document.querySelectorAll("[data-language]").forEach((language) => {
    language.hidden = !language.textContent.toLowerCase().includes(query);
  });
});

document.querySelectorAll("[data-open-detail='community']").forEach((card) => {
  card.addEventListener("click", () => showScreen("community-detail"));
  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      showScreen("community-detail");
    }
  });
});

document.querySelectorAll("[data-open-detail='studio']").forEach((card) => {
  card.addEventListener("click", (event) => {
    event.preventDefault();
    history.pushState(null, "", "#studio-detail");
    showScreen("studio-detail");
  });
  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      window.location.hash = "studio-detail";
      showScreen("studio-detail");
    }
  });
});

document.querySelectorAll("[data-open-detail='watch']").forEach((card) => {
  card.addEventListener("click", (event) => {
    event.preventDefault();
    history.pushState(null, "", "#watch-detail");
    showScreen("watch-detail");
  });
  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      history.pushState(null, "", "#watch-detail");
      showScreen("watch-detail");
    }
  });
});

document.querySelectorAll("[data-open-artist='aki']").forEach((card) => {
  card.addEventListener("click", (event) => {
    if (event.target.closest("button")) return;
    showScreen("aki-detail");
  });
  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      showScreen("aki-detail");
    }
  });
});

document.querySelectorAll("[data-open-artist='harbor']").forEach((card) => {
  card.addEventListener("click", (event) => {
    if (event.target.closest("button")) return;
    showScreen("harbor-detail");
  });
  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      showScreen("harbor-detail");
    }
  });
});

document.querySelectorAll("[data-open-artist='ohara']").forEach((card) => {
  card.addEventListener("click", (event) => {
    if (event.target.closest("button")) return;
    showScreen("ohara-detail");
  });
  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      showScreen("ohara-detail");
    }
  });
});

document.querySelectorAll("[data-artist-back]").forEach((button) => {
  button.addEventListener("click", () => showScreen("collab"));
});

document.querySelectorAll("[data-back-home]").forEach((button) => {
  button.addEventListener("click", () => {
    history.replaceState(null, "", window.location.pathname);
    showScreen(previousMainScreen || "homes");
  });
});

document.querySelectorAll("[data-toast]").forEach((button) => {
  button.addEventListener("click", () => showToast(button.dataset.toast));
});

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const query = new FormData(searchForm).get("space-search").trim().toLowerCase();
  const cards = [...document.querySelectorAll("[data-screen='homes'] .house-card")];
  let visibleCount = 0;

  cards.forEach((card) => {
    const matches = !query || card.textContent.toLowerCase().includes(query);
    card.hidden = !matches;
    if (matches) visibleCount += 1;
  });

  listingCount.textContent = `${visibleCount} ${visibleCount === 1 ? "listing" : "listings"}`;
  showToast(query ? `${visibleCount} spaces found for “${query}”` : "All spaces shown");
});

document.querySelectorAll(".calendar-grid").forEach((calendar) => {
  calendar.querySelectorAll("button").forEach((day) => {
    day.type = "button";
    day.setAttribute("aria-pressed", "false");
    day.addEventListener("click", () => {
      if (day.classList.contains("busy-day")) {
        showToast(`September ${day.textContent} is already booked`);
        return;
      }

      if (day.classList.contains("selected-day")) {
        day.classList.remove("selected-day");
        day.setAttribute("aria-pressed", "false");
        showToast(`September ${day.textContent} deselected`);
        return;
      }

      calendar.querySelectorAll("button.selected-day").forEach((selected) => {
        selected.classList.remove("selected-day");
        selected.setAttribute("aria-pressed", "false");
      });
      day.classList.add("selected-day");
      day.setAttribute("aria-pressed", "true");
      showToast(`September ${day.textContent} selected`);
    });
  });
});

document.querySelectorAll("form:not(.search-card)").forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    showToast("Post saved");
  });
});

document.querySelector("[data-open-sheet]").addEventListener("click", () => {
  if (typeof sheet.showModal === "function") {
    sheet.showModal();
  } else {
    showToast("Creating a new post");
  }
});

sheet.addEventListener("close", () => {
  if (sheet.returnValue === "close") {
    showToast("Draft created");
  }
});

if (window.location.hash === "#studio-detail") {
  showScreen("studio-detail");
} else if (window.location.hash === "#watch-detail") {
  showScreen("watch-detail");
} else if (window.location.hash === "#map") {
  showScreen("map");
}

const savedLocale = localStorage.getItem("app-locale") || "en";
applyLanguage(savedLocale);

window.addEventListener("hashchange", () => {
  const detailScreens = {
    "#studio-detail": "studio-detail",
    "#watch-detail": "watch-detail",
    "#map": "map",
  };
  showScreen(detailScreens[window.location.hash] || "homes");
});
