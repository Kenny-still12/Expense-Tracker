const inputContainer = document.getElementById("input-container");
const inputTitle = document.getElementById("input-title");
const inputAmount = document.getElementById("input-amount");
const category = document.getElementById("category");
const date = document.getElementById("input-date");
const expenseContainer = document.getElementById("expense-container");
const expenseList = document.getElementById("expense-list");
const addBtn = document.getElementById("add-btn");
const form = document.querySelectorAll("form");
const fields = document.querySelectorAll("input, select");
const errorMsg = document.querySelector(".error-message");
const deleteBtn = document.querySelector(".delete-btn");
const total = document.getElementById("total-amount");






let expenses = [];
let currentArray = expenses;

loadList();
renderContainer();

addBtn.addEventListener("click", (e) => {
    e.preventDefault();

    if (!isValid()) {
        renderMessage();
        return;
    }

    clearMessage();
    addExpense();
});



function addExpense() {

    const newExpense = {
        title: inputTitle.value.trim(),
        amount: inputAmount.value,
        category: category.value,
        date: date.value
    };

    expenses.push(newExpense);
    expenses.forEach(expense => {
        console.log(expense);
    })
    currentArray = expenses;
    saveData();
    renderContainer();
    clearText();

}

function showTotal() {

    const totalAmount = expenses.reduce((sum, expense) => {
        return sum + Number(expense.amount);
    }, 0)
    console.log(totalAmount)
    return totalAmount;
}

function isValid() {
    return [...fields].every(field => field.value.trim() !== "");
}

function renderContainer() {

    expenseList.innerHTML = "";

    currentArray.forEach((expense, index) => {

        const tr = document.createElement("tr");
        tr.innerHTML = `
        <td> ${expense.title}</td> 
        <td>$ ${expense.amount}</td>
        <td> ${expense.category}</td>
        <td> ${expense.date}</td>
        <td><button data-index="${index}" class="delete-btn">Delete</button> </td>
        `;
        expenseList.appendChild(tr);

    });

    let amountText = showTotal();
    total.textContent = amountText;

}

expenseList.addEventListener("click", (e) => {
    if (!e.target.classList.contains("delete-btn")) return;
    const index = e.target.dataset.index;
    expenses.splice(index, 1);
    saveData()
    renderContainer();
});

function renderMessage() {
    errorMsg.classList.remove("hidden");
}

function clearMessage() {
    errorMsg.classList.add("hidden");
}

function clearText() {
    fields.forEach(field => {
        field.value = "";
    })
}


// Functions for Data persistent using local storage

function saveData() {
    localStorage.setItem("expense", JSON.stringify(expenses));
}

function loadList() {
    const data = localStorage.getItem("expense");
    expenses = data ? JSON.parse(data) : [];
    currentArray = expenses;
}