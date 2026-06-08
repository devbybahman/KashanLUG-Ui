async function loadPartial(id, path) {
  const el = document.getElementById(id);

  if (!el) return;

  const res = await fetch(path);
  const html = await res.text();

  el.innerHTML = html;

  requestAnimationFrame(() => {
    el.classList.remove("opacity-0");

    if (window.Alpine) {
      window.Alpine.initTree(el);
    }
  });
}

function initReadingProgress() {
  const isSinglePost = document.body.dataset.page === "post";

  const progressBar = document.getElementById("reading-progress");

  if (!isSinglePost || !progressBar) return;

  progressBar.classList.remove("hidden");

  const updateProgress = () => {
    const scrollPercent =
      (window.pageYOffset /
        (document.documentElement.scrollHeight - window.innerHeight)) *
      100;

    progressBar.style.width = `${Math.min(scrollPercent, 100)}%`;
  };

  updateProgress();
  window.addEventListener("scroll", updateProgress);
}

async function initLayout() {
  await loadPartial("header", "/partials/header.html");
  await loadPartial("footer", "/partials/footer.html");
  await loadPartial("scroll-top", "/partials/scroll-top.html");

  initActiveLinks();
  initScrollTop();
  initReadingProgress();
}

function initActiveLinks() {
  const currentPage = document.body.dataset.page;

  document.querySelectorAll("[data-nav]").forEach((link) => {
    if (link.dataset.nav === currentPage) {
      link.classList.add("text-brand-500", "font-bold");
    } else {
      link.classList.add("text-gray-500");
    }
  });
  document.querySelectorAll(".mobile-nav-link").forEach((link) => {
    if (link.dataset.nav === currentPage) {
      link.classList.add("text-brand-600!", "font-bold!", "bg-gray-50");
    } else {
      link.classList.add("text-gray-600");
    }
  });
}

function initScrollTop() {
  const btn = document.getElementById("scrollTopBtn");

  if (!btn) return;

  window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
      btn.classList.remove("hidden");
    } else {
      btn.classList.add("hidden");
    }
  });

  btn.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initLayout();
});
