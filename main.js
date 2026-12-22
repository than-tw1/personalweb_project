// คำคมโผล่ตามเมาส์
const hero = document.querySelector("#hero");
const quote = document.querySelector(".hero-quote");

hero.addEventListener("mousemove", function (event) {
  const box = hero.getBoundingClientRect();
  quote.style.setProperty("--x", event.clientX - box.left + "px");
  quote.style.setProperty("--y", event.clientY - box.top + "px");
});