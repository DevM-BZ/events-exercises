// TODO: Select the color input 'color' and the 'colorBox' div.
const color = document.getElementById("color");
const colorBox = document.getElementById("colorBox");

// TODO: Attach an 'input' listener to the color input.
color.addEventListener("input", handleClick);

// TODO: Inside the handler, set colorBox's background to the selected value. (Leave body unimplemented.)
function handleClick(event) {
  colorBox.style.backgroundColor = event.target.value;
}
