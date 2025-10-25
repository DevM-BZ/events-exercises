// TODO: Select the button with id 'btn1'.
const btn1 = document.getElementById("btn1");

// TODO: Attach a 'click' event listener to the selected button.
btn1.addEventListener("click", handleClick);

// TODO: Inside the handler, log the event type.
function handleClick(event) {
  console.log(event.type);
}
