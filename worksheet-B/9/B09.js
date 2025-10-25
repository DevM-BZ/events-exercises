// TODO: Select the element with id 'hoverBox'.
const hoverBox = document.getElementById("hoverBox");

// TODO: Attach a 'mouseenter' listener to set a highlight background color.
hoverBox.addEventListener("mouseenter", handleClick1);

function handleClick1() {
  hoverBox.style.backgroundColor = "lightyellow";
}

// TODO: Attach a 'mouseleave' listener to remove the highlight background color.
hoverBox.addEventListener("mouseleave", handleClick2);

function handleClick2() {
  hoverBox.style.backgroundColor = "";
}
