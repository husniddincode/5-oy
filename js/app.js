let ButtenEl = document.querySelector(".generated-button");
let Hex = document.querySelector("#hex");

ButtenEl.addEventListener("click", () => {
  const color1 = generateRGBcolor();
  const color2 = generateRGBcolor();
  const angle = Math.trunc(Math.random() * 360);

  const gradient = `linear-gradient(${angle}deg, ${color1}, ${color2})`;

  Hex.textContent = gradient;
  document.body.style.background = gradient;
});

function generateRGBcolor() {
  let RED = Math.trunc(Math.random() * 255);
  let GREEN = Math.trunc(Math.random() * 255);
  let BLUE = Math.trunc(Math.random() * 255);

  return `rgb(${RED}, ${GREEN}, ${BLUE})`;
}
