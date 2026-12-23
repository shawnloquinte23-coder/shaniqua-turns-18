const box = document.getElementById("lightbox");
const big = box.querySelector("img");

document.querySelectorAll(".gallery-item").forEach(button => {
  button.addEventListener("click", () => {
    const image = button.querySelector("img");
    big.src = image.src;
    big.alt = image.alt;
    box.classList.add("open");
  });
});

document.getElementById("close").addEventListener("click", () => box.classList.remove("open"));
box.addEventListener("click", event => {
  if (event.target === box) box.classList.remove("open");
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape") box.classList.remove("open");
});
