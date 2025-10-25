// TODO: Select the 'addItem' button and the 'items' <ul>.
const addItemBtn = document.getElementById("addItem");
const itemsList = document.getElementById("items");

// TODO: Maintain a running item number (N).
let itemNumber = 1;

// TODO: On 'addItem' click, create an <li> labeled 'Item N' and append it to the list.
addItemBtn.addEventListener("click", () => {
  const li = document.createElement("li");
  li.textContent = `Item ${itemNumber}`;

  // TODO: Attach a 'click' listener to the new <li> that (when implemented) would log its label.
  li.addEventListener("click", () => {
    console.log(li.textContent);
  });

  itemsList.appendChild(li);
  itemNumber++;
});
