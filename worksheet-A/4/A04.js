// TODO: Select the element with id 'mouseBox' and the span with id 'coords'.
const mouseBox = document.getElementById("mouseBox");
const coords = document.getElementById("coords");

// TODO: Attach a 'mousemove' event listener to the box.
mouseBox.addEventListener("mousemove", handleClick);

// TODO: Inside the handler, update the coords text.
function handleClick(event) {
  coords.textContent = `x=${event.clientX}, y=${event.clientY}`;
}
