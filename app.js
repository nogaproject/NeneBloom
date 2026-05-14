const officialBase = "https://nenenenenenenene.hololivepro.com/";

const mapNodes = [
  {
    id: "TOP",
    title: "Top Gate",
    text: "特設サイトのトップへ。世界観とキービジュアルを最初に浴びる入口。",
    url: officialBase,
    color: "#42f6ff",
    x: "50%",
    y: "8%"
  },
  {
    id: "NEWS",
    title: "News Beacon",
    text: "公開情報、更新情報、追加告知を確認するためのニュース導線。",
    url: `${officialBase}#news`,
    color: "#ff4fd8",
    x: "6%",
    y: "13%"
  },
  {
    id: "TICKET",
    title: "Ticket Dock",
    text: "ライブ参加に必要なチケット情報へ最短アクセス。",
    url: `${officialBase}#ticket`,
    color: "#ffe66d",
    x: "67%",
    y: "10%"
  },
  {
    id: "MERCH",
    title: "Merch Orbit",
    text: "グッズ情報を探索。買い逃し防止のチェックポイント。",
    url: `${officialBase}#merch`,
    color: "#8a5cff",
    x: "75%",
    y: "53%"
  },
  {
    id: "ALBUM",
    title: "Album Bloom",
    text: "1st Album『Peachful Story』と関連音源の情報へ。",
    url: `${officialBase}#album`,
    color: "#ff8bd1",
    x: "7%",
    y: "69%"
  },
  {
    id: "VIDEO",
    title: "Video Stream",
    text: "映像コンテンツをまとめて確認。視聴導線のハブ。",
    url: `${officialBase}#video`,
    color: "#4dffb8",
    x: "70%",
    y: "72%"
  }
];

const linkCards = [
  ["OFFICIAL", "特設サイト", "イベント全体の公式情報はこちら。", officialBase],
  ["PROFILE", "桃鈴ねね", "プロフィール、YouTube、Xなど本人導線を確認。", `${officialBase}#profile`],
  ["INFO", "Information", "開催概要や注意事項など、参加前に読む情報。", `${officialBase}#information`],
  ["HOLOLIVE", "hololive production", "公式プロダクションサイトへ。", "https://hololivepro.com/"],
  ["YOUTUBE", "Nene Channel", "配信・動画を追いかけるメインチャンネル。", "https://www.youtube.com/channel/UCAWSyEs_Io8MtpY3m-zqILA"],
  ["X", "Momosuzu Nene", "最新の本人投稿や告知をチェック。", "https://x.com/momosuzunene"]
];

const nodeGrid = document.querySelector("#nodeGrid");
const linkBoard = document.querySelector("#linkBoard");
const loader = document.querySelector(".loader");
const cursor = document.querySelector(".cursor-orbit");
const navLinks = [...document.querySelectorAll(".site-nav a")];
const menuButton = document.querySelector(".menu-button");
const siteNav = document.querySelector(".site-nav");

function renderNodes() {
  nodeGrid.innerHTML = mapNodes
    .map(
      (node) => `
        <article class="node-card" style="--node-color:${node.color}; left:${node.x}; top:${node.y}">
          <small>${node.id}</small>
          <h3>${node.title}</h3>
          <p>${node.text}</p>
          <a href="${node.url}" target="_blank" rel="noopener">ENTER ${node.id}</a>
        </article>
      `
    )
    .join("");
}

function renderLinks() {
  linkBoard.innerHTML = linkCards
    .map(
      ([kicker, title, text, url]) => `
        <a class="link-card" href="${url}" target="_blank" rel="noopener">
          <small>${kicker}</small>
          <h3>${title}</h3>
          <p>${text}</p>
        </a>
      `
    )
    .join("");
}

function setupReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("is-visible");
      });
    },
    { threshold: 0.18 }
  );
  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
}

function setupCurrentSection() {
  const sections = [...document.querySelectorAll("main .section")];
  const observer = new IntersectionObserver(
    (entries) => {
      const active = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (!active) return;
      navLinks.forEach((link) => {
        link.classList.toggle("is-active", link.getAttribute("href") === `#${active.target.id}`);
      });
    },
    { threshold: [0.24, 0.45, 0.7] }
  );
  sections.forEach((section) => observer.observe(section));
}

function setupCursor() {
  if (matchMedia("(pointer: coarse)").matches) {
    cursor.style.display = "none";
    return;
  }
  window.addEventListener("pointermove", (event) => {
    cursor.style.left = `${event.clientX}px`;
    cursor.style.top = `${event.clientY}px`;
  });
}

function setupMenu() {
  menuButton.addEventListener("click", () => {
    const isOpen = siteNav.classList.toggle("is-open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      siteNav.classList.remove("is-open");
      menuButton.setAttribute("aria-expanded", "false");
    });
  });
}

function setupParticles() {
  const canvas = document.querySelector(".particle-field");
  const ctx = canvas.getContext("2d");
  const particles = [];
  let width = 0;
  let height = 0;

  function resize() {
    width = canvas.width = innerWidth * devicePixelRatio;
    height = canvas.height = innerHeight * devicePixelRatio;
    canvas.style.width = `${innerWidth}px`;
    canvas.style.height = `${innerHeight}px`;
    particles.length = 0;
    const count = Math.min(90, Math.floor(innerWidth / 18));
    for (let i = 0; i < count; i += 1) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: (Math.random() * 1.8 + 0.6) * devicePixelRatio,
        vx: (Math.random() - 0.5) * 0.22 * devicePixelRatio,
        vy: (Math.random() * 0.36 + 0.08) * devicePixelRatio,
        hue: Math.random() > 0.5 ? 187 : 314
      });
    }
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);
    particles.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      if (p.y > height + 20) p.y = -20;
      if (p.x < -20) p.x = width + 20;
      if (p.x > width + 20) p.x = -20;
      ctx.beginPath();
      ctx.fillStyle = `hsla(${p.hue}, 100%, 68%, 0.56)`;
      ctx.shadowColor = `hsla(${p.hue}, 100%, 68%, 0.9)`;
      ctx.shadowBlur = 16;
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    });
    requestAnimationFrame(draw);
  }

  resize();
  draw();
  addEventListener("resize", resize, { passive: true });
}

renderNodes();
renderLinks();
setupReveal();
setupCurrentSection();
setupCursor();
setupMenu();
setupParticles();

window.addEventListener("load", () => {
  setTimeout(() => loader.classList.add("is-hidden"), 520);
});
