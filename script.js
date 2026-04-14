window.addEventListener("scroll", function() {
  let hero = document.querySelector(".hero");
  hero.style.backgroundPositionY = window.scrollY * 0.5 + "px";
});