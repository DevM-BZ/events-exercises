// TODO: Select the form with id 'userForm'.
const form = document.getElementById("userForm");

// TODO: Attach a 'submit' listener to the form.
form.addEventListener("submit", function (event) {
  // TODO: Inside the handler, prevent default form submission. (Hint: event.preventDefault())
  event.preventDefault();

  // TODO: Read values via event.target.elements and log them.
  const email = event.target.elements.email.value;
  const nick = event.target.elements.nick.value;
  console.log({
    email,
    nick,
  });
});
