const inputBox = document.getElementById("itemInput");
const addItemButton = document.getElementById("addButton");
const shoppingList = document.getElementById("itemList");
const message = document.querySelector(".feedback");

function addItem() {
  let userText = inputBox.value.trim();

  if (userText === "") {
    message.textContent = "Nothing entered!";
    inputBox.focus();
    return;
  }

  let newListItem = document.createElement("li");
  newListItem.textContent = userText;

  shoppingList.appendChild(newListItem);

  message.textContent = "";
  inputBox.value = "";
  inputBox.focus();
}

addItemButton.addEventListener("click", addItem);

inputBox.addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    addItem();
  }
});