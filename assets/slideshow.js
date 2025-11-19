document.addEventListener("DOMContentLoaded", function () {
  let index = 0;
  const slides = document.querySelectorAll(".slide");
  const totalSlides = slides.length;
  const container = document.querySelector(".slideshow-container");
  const autoplay =
    document.querySelector(".slideshow").dataset.autoplay === "true";
  const speed =
    parseInt(document.querySelector(".slideshow").dataset.speed) * 1000;

  function moveSlide(n) {
    index = (n + totalSlides) % totalSlides;
    container.style.transform = `translateX(-${index * 100}%)`;
  }

  document
    .querySelector(".next")
    .addEventListener("click", () => moveSlide(index + 1));
  document
    .querySelector(".prev")
    .addEventListener("click", () => moveSlide(index - 1));

  if (autoplay) {
    setInterval(() => moveSlide(index + 1), speed);
  }
});
