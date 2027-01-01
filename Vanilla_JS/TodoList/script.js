console.log("Todo List in JS!");

const list = document.querySelector("#ulist");

const input = document.querySelector("#inp");

const add = document.querySelector("#add");

function addElement() {
  let val = input.value.trim();
  if (!val) return;
  let item = document.createElement("li");
  let spn = document.createElement("span");
  let spn2 = document.createElement("span");
  let deleteBtn = document.createElement("button");
  let editBtn = document.createElement("button");
  deleteBtn.classList.add("liBtn");
  editBtn.classList.add("liBtn");
  deleteBtn.id = "delete";
  editBtn.id = "edit";

  deleteBtn.innerText = "Delete";
  editBtn.innerText = "Edit";
  item.classList.add("item");
  item.id = "item";
  spn.innerHTML = val;
  spn2.appendChild(deleteBtn);
  spn2.appendChild(editBtn);
  item.appendChild(spn);
  item.appendChild(spn2);
  list.appendChild(item);
  input.value = "";
}

add.addEventListener("click", addElement);

document.querySelector("#ulist").addEventListener("click", function (e) {
  console.log(e);

  if (e.target.id == "delete") {
    e.target.parentElement.parentElement.remove();
  } else if (e.target.id == "edit") {
    input.value = e.target.parentElement.previousElementSibling.innerHTML;
    e.target.parentElement.parentElement.remove();
  }
});
