var userInput = document.getElementById("todoInput");

function addTodo() {
  if (userInput.value === "") {
    alert("Empty Input...");
  } else {
    var todoList = document.getElementById("list");

    var liElement = document.createElement("li");

    var liText = document.createTextNode(userInput.value);

    liElement.appendChild(liText);

    liElement.style.fontSize = "25px";

    liElement.style.color = "white";

    todoList.appendChild(liElement);

// ** DELETE  BUTTON ** //

    var delBtnElement = document.createElement("button");

    var delBtnText = document.createTextNode("Delete");

    delBtnElement.appendChild(delBtnText);

    
    delBtnElement.style.backgroundColor = "#DC3545";

    delBtnElement.style.padding = "10px";

    delBtnElement.style.color = "white";

    delBtnElement.style.borderRadius = "5px";

    delBtnElement.style.border = "none";

    delBtnElement.style.marginLeft = "10px";

    delBtnElement.setAttribute("onclick", "deleteSingleItem(this)");

    liElement.appendChild(delBtnElement);

// ** EDIT  BUTTON ** //
   
    var editBtnElement = document.createElement("button");

    var editBtnText = document.createTextNode("Edit");

    editBtnElement.appendChild(editBtnText);

    editBtnElement.style.backgroundColor = "#DC3545";

    editBtnElement.style.padding = "10px";

    editBtnElement.style.color = "white";

    editBtnElement.style.borderRadius = "5px";

    editBtnElement.style.border = "none";

    editBtnElement.style.marginLeft = "10px";

    editBtnElement.setAttribute("onclick", "editSingleItem(this)");

    liElement.appendChild(editBtnElement);

    userInput.value = "";
  }
  console.log(liElement);
}

function deleteAll() {
  var list = document.getElementById("list");

  list.innerHTML = "";
}

function deleteSingleItem(btn) {
  btn.parentNode.remove();
}

function editSingleItem(btn) {
  var updatedValue = prompt("enter updated Value");
  
  btn.parentNode.childNodes[0].data = updatedValue;
}