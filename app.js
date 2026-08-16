const DEFAULTS = {
  siteTitle: "YOUR NAME",
  heroEyebrow: "CREATIVE VIDEO PORTFOLIO",
  heroTitle: "Creative Video\nPortfolio",
  heroDescription: "영상 편집 작업을 한곳에서 보여주는 포트폴리오입니다.",
  longformTitle: "Longform",
  longformDescription: "영상 아래에 제목과 설명을 입력할 수 있습니다.",
  shortsTitle: "Shorts",
  shortsDescription: "세로형 영상도 한 줄에 4개씩 크게 보여줍니다.",
  scenesTitle: "Scenes",
  scenesDescription: "촬영했던 장면을 계속 추가할 수 있습니다.",
  reviewsTitle: "Reviews",
  reviewsDescription: "후기글을 아래에 계속 추가할 수 있습니다.",
  footerText: "© Creative Video Portfolio",
  heroImage: ""
};

const defaultData = {
  settings: DEFAULTS,
  longform: [],
  shorts: [],
  scenes: [],
  reviews: []
};

function cloneDefaultData() {
  return JSON.parse(JSON.stringify(defaultData));
}

function load() {
  try {
    const saved = localStorage.getItem("portfolioData");
    return saved ? JSON.parse(saved) : cloneDefaultData();
  } catch (error) {
    return cloneDefaultData();
  }
}

function esc(value) {
  return String(value == null ? "" : value).replace(/[&<>"']/g, function (m) {
    return {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;"
    }[m];
  });
}

function empty(label) {
  return '<div class="empty-message">' +
    "관리자에서 " + esc(label) + " 콘텐츠를 추가하세요." +
    "</div>";
}

function embedHTML(item) {
  const source = String(item.embed || item.url || "").trim();
  if (!source) return "";

  if (item.embed) {
    return '<iframe src="' + esc(source) +
      '" title="' + esc(item.title || "video") +
      '" allow="autoplay; fullscreen; picture-in-picture" ' +
      'allowfullscreen loading="lazy"></iframe>';
  }

  return '<img src="' + esc(source) +
    '" alt="' + esc(item.title || "") +
    '" loading="lazy">';
}

function card(item, extraClass) {
  return '<article class="media-card ' + (extraClass || "") + '">' +
    '<div class="thumb">' + embedHTML(item) + '</div>' +
    '<h3 class="card-title">' + esc(item.title || "제목") + '</h3>' +
    '<p class="card-desc">' + esc(item.description || "") + '</p>' +
    '</article>';
}

function render() {
  const data = load();

  document.querySelectorAll("[data-edit]").forEach(function (element) {
    const key = element.dataset.edit;
    if (data.settings[key] != null) {
      element.innerHTML = esc(data.settings[key]).replace(/\n/g, "<br>");
    }
  });

  const hero = document.getElementById("heroImage");
  if (hero && data.settings.heroImage) {
    hero.style.backgroundImage =
      'url("' + String(data.settings.heroImage).replace(/"/g, '\\"') + '")';
  }

  const longformGrid = document.getElementById("longformGrid");
  const shortsGrid = document.getElementById("shortsGrid");
  const sceneGrid = document.getElementById("sceneGrid");
  const reviewList = document.getElementById("reviewList");

  if (longformGrid) {
    longformGrid.innerHTML =
      data.longform.map(function (item) { return card(item, ""); }).join("") ||
      empty("LONGFORM");
  }

  if (shortsGrid) {
    shortsGrid.innerHTML =
      data.shorts.map(function (item) { return card(item, "shorts"); }).join("") ||
      empty("SHORTS");
  }

  if (sceneGrid) {
    sceneGrid.innerHTML =
      data.scenes.map(function (item) {
        return '<article>' +
          '<div class="image-card">' +
          '<img src="' + esc(item.url || "") +
          '" alt="' + esc(item.title || "") + '" loading="lazy">' +
          '</div>' +
          '<div class="image-caption">' + esc(item.title || "") + '</div>' +
          '</article>';
      }).join("") || empty("SCENES");
  }

  if (reviewList) {
    reviewList.innerHTML =
      data.reviews.map(function (item) {
        return '<article class="review">' +
          '<blockquote>“' + esc(item.text || "") + '”</blockquote>' +
          '<cite>' + esc(item.author || "") + '</cite>' +
          '</article>';
      }).join("") || empty("REVIEWS");
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", render);
} else {
  render();
}
