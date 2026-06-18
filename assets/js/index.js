document.addEventListener("DOMContentLoaded", () => {
  window.MantisHeader?.initSiteHeader();
  initHeroSlider();
});

function initHeroSlider() {
  const slides = [...document.querySelectorAll(".slide")];
  const dots = [...document.querySelectorAll(".dot")];
  const prev = document.querySelector(".hero-prev");
  const next = document.querySelector(".hero-next");
  if (!slides.length) return;

  let active = Math.max(0, slides.findIndex((slide) => slide.classList.contains("active")));
  let timer = null;

  function show(index) {
    active = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => slide.classList.toggle("active", i === active));
    dots.forEach((dot, i) => dot.classList.toggle("active", i === active));
  }

  function restart() {
    window.clearInterval(timer);
    timer = window.setInterval(() => show(active + 1), 5200);
  }

  slides.forEach((slide) => {
    slide.setAttribute("role", "link");
    slide.setAttribute("tabindex", "0");
    slide.addEventListener("click", () => {
      const link = slide.dataset.link;
      if (link) window.location.href = link;
    });
    slide.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        const link = slide.dataset.link;
        if (link) window.location.href = link;
      }
    });
  });

  dots.forEach((dot, index) => {
    dot.addEventListener("click", (event) => {
      event.stopPropagation();
      show(index);
      restart();
    });
  });

  prev?.addEventListener("click", (event) => {
    event.stopPropagation();
    show(active - 1);
    restart();
  });

  next?.addEventListener("click", (event) => {
    event.stopPropagation();
    show(active + 1);
    restart();
  });

  show(active);
  restart();
}
