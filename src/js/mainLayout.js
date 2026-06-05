async function loadPartial(id, path) {
  const el = document.getElementById(id);

  if (!el) return;

  const res = await fetch(path);
  const html = await res.text();

  el.innerHTML = html;
  requestAnimationFrame(() => {
    el.classList.remove("opacity-0");
  });
}

async function initLayout() {
  await loadPartial("header", "/partials/header.html");
  await loadPartial("footer", "/partials/footer.html");
  await loadPartial("scroll-top", "/partials/scroll-top.html");

  initActiveLinks();
  initScrollTop();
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
