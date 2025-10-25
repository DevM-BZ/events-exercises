// TODO: Select the 'swap' button and the 'photo' image.
const swapBtn = document.getElementById("swap");
const photo = document.getElementById("photo");

// TODO: Attach a 'click' listener to the button.
swapBtn.addEventListener("click", handleClick);

// TODO: Inside the handler, change the image src to a new URL.
function handleClick() {
  photo.src = "https://picsum.photos/120?random=2";
}
