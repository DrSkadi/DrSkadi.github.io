const translations = {
  ja: {
    lang: "ja",
    role: "3Dゲームアーティスト",
    statement: "造形と実装の間に、<br>説得力のある世界をつくる。",
    enter: "作品集を見る",
    path: "/portfolio/ja/",
  },
  en: {
    lang: "en",
    role: "3D GAME ARTIST",
    statement: "Building convincing worlds<br>between form and function.",
    enter: "ENTER PORTFOLIO",
    path: "/portfolio/en/",
  },
  zh: {
    lang: "zh-CN",
    role: "3D 游戏美术",
    statement: "在造型与实现之间，<br>构建可信的世界。",
    enter: "进入作品集",
    path: "/portfolio/zh/",
  },
};

const languageButtons = document.querySelectorAll("[data-language]");
const role = document.querySelector('[data-copy="role"]');
const statement = document.querySelector('[data-copy="statement"]');
const enter = document.querySelector('[data-copy="enter"]');
const portfolioLink = document.querySelector("[data-portfolio-link]");

function selectLanguage(locale) {
  const copy = translations[locale];
  if (!copy) return;

  document.documentElement.lang = copy.lang;
  role.textContent = copy.role;
  statement.innerHTML = copy.statement;
  enter.textContent = copy.enter;
  portfolioLink.href = copy.path;

  languageButtons.forEach((button) => {
    const active = button.dataset.language === locale;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });
}

languageButtons.forEach((button) => {
  button.addEventListener("click", () => selectLanguage(button.dataset.language));
});
