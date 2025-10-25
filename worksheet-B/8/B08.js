// TODO: Select the input with id 'name' and the span with id 'len'.
const name = document.getElementById("name");
const len = document.getElementById("len");

// TODO: Attach an 'input' listener to the input.
name.addEventListener("input", handleClick);

// TODO: Inside the handler, set the span text to the current input length. (Hint: event.target.value.length)
function handleClick(event) {
  len.textContent = event.target.value.length;
}
