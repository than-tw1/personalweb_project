// คำคมโผล่ตามเมาส์
const hero = document.querySelector("#hero");
const quote = document.querySelector(".hero-quote");

hero.addEventListener("mousemove", function (event) {
  const box = hero.getBoundingClientRect();
  quote.style.setProperty("--x", event.clientX - box.left + "px");
  quote.style.setProperty("--y", event.clientY - box.top + "px");
});
// ปุ่มเลื่อนการ์ด
const track = document.querySelector(".track");
const cards = document.querySelectorAll(".track .card");
const prev = document.querySelector(".prev");
const next = document.querySelector(".next");
let now = 0;
function step() {
  return cards[1].offsetLeft - cards[0].offsetLeft;
}

function mark(i) {
  now = i;
  cards.forEach(function (card, n) {
    card.classList.toggle("on", n === i);
  });
  prev.disabled = i === 0;
  next.disabled = i === cards.length - 1;
}

function go(i) {
  track.scrollTo({ left: i * step(), behavior: "smooth" });
}
prev.addEventListener("click", function () {
  go(now - 1);
});
next.addEventListener("click", function () {
  go(now + 1);
});
track.addEventListener("scroll", function () {
  mark(Math.round(track.scrollLeft / step()));
});

mark(0);

// more button on phones
const moreButtons = document.querySelectorAll(".more-btn");

moreButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    const card = button.closest(".card");
    const isOpen = card.classList.toggle("open");
    button.textContent = isOpen ? "less ▴" : "more ▾";
  });
});