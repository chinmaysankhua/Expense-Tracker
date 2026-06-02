document.addEventListener("DOMContentLoaded", () => {
  const expenseList = JSON.parse(localStorage.getItem("expenses"));
  for (let i = 0; i < expenseList.length; i++) {
    display(expenseList[i]);
  }
});

function handleSubmit(event) {
  event.preventDefault();

  const amount = event.target.amount.value;
  const description = event.target.description.value;
  const category = event.target.category.value;

  const expenseDetails = {
    amount,
    description,
    category,
  };
  const expenses = JSON.parse(localStorage.getItem("expenses")) || [];
  const editId = sessionStorage.getItem("editId");


  if (editId) {
    update(editId, expenseDetails, expenses);
  } else {
    add(expenses, expenseDetails);
  }
  event.target.reset();
}

function display(data) {
  const ul = document.querySelector("ul");
  const li = document.createElement("li");
  li.id = data.id;
  li.textContent =
    data.amount + " - " + data.category + " - " + data.description;
  ul.appendChild(li);

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  deleteBtn.addEventListener("click", () => deleteList(data.id, li));
  li.appendChild(deleteBtn);

  const editBtn = document.createElement("button");
  editBtn.textContent = "Edit";
  editBtn.addEventListener("click", () => editList(data));
  li.appendChild(editBtn);
}

function add(expenses, expenseDetails) {
  expenseDetails.id = Date.now();
  expenses.push(expenseDetails);
  localStorage.setItem("expenses", JSON.stringify(expenses));
  display(expenseDetails);
}
function deleteList(deleteId, li) {
  const expenseList = JSON.parse(localStorage.getItem("expenses"));
  let updatedExpenseList = [];
  for (let expenses of expenseList) {
    if (deleteId !== expenses.id) {
      updatedExpenseList.push(expenses);
    }
  }
  localStorage.setItem("expenses", JSON.stringify(updatedExpenseList));
  li.remove();
}
function editList(data) {
  document.querySelector("#amount").value = data.amount;

  document.querySelector("#description").value = data.description;

  document.querySelector("#category").value = data.category;

  sessionStorage.setItem("editId", data.id);
}

function update(editId, expenseDetails, expenses) {

  for (let i = 0; i < expenses.length; i++) {
    if (expenses[i].id == editId) {
       
      expenses[i].amount = expenseDetails.amount;
      expenses[i].description = expenseDetails.description;
      expenses[i].category = expenseDetails.category;
      break;
    }
  }

  localStorage.setItem("expenses", JSON.stringify(expenses));

  sessionStorage.removeItem("editId");

  document.querySelector("ul").innerHTML = "";

  expenses.forEach((expense) => {
    display(expense);
  });
}
