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