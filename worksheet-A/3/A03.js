// TODO: Select the button with id 'btn3'.
const btn3 = document.getElementById("btn3");

// TODO: Attach a 'dblclick' event listener to the button.
btn3.addEventListener("dblclick", handleClick);

// TODO: Inside the handler, change the button's text.
function handleClick() {
  btn3.textContent = "Nice double click!";
}
