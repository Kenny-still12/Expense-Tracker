const sortTitle = document.getElementById("sort-title");
const sortAmount = document.getElementById("sort-amount");
const sortCategory = document.getElementById("sort-category");
const sortDate = document.getElementById("sort-date");

const sortFood = document.getElementById("sort-food");
const sortBill = document.getElementById("sort-bill");
const sortEntertainment = document.getElementById("sort-entertainment");
const sortAll = document.getElementById("sort-all");

// functions for sorting the arrays accoriding to the selected value.

sortTitle.addEventListener("click", () => {
    if (sortTitle.classList.contains("no-sort")) {
        currentArray = expenses.toSorted((a, b) => a.title.localeCompare(b.title));
        console.log("Is this working, hello?");
        sortTitle.classList.replace("no-sort", "ascending");

    } else if (sortTitle.classList.contains("ascending")) {
        currentArray = expenses.toSorted((a, b) => b.title.localeCompare(a.title));
        sortTitle.classList.replace("ascending", "descending");

    } else if (sortTitle.classList.contains("descending")) {
        currentArray = expenses.toSorted((a, b) => a.title.localeCompare(b.title));
        sortTitle.classList.replace("descending", "ascending");
    }

    renderContainer();
});

sortAmount.addEventListener("click", () => {
    if (sortAmount.classList.contains("no-sort")) {
        currentArray = expenses.toSorted((a, b) => a.amount - b.amount);
        sortAmount.classList.replace("no-sort", "ascending");
    } else if (sortAmount.classList.contains("ascending")) {
        currentArray = expenses.toSorted((a, b) => b.amount - a.amount);
        sortAmount.classList.replace("ascending", "descending");
    } else if (sortAmount.classList.contains("descending")) {
        currentArray = expenses.toSorted((a, b) => a.amount - b.amount);
        sortAmount.classList.replace("descending", "ascending");
    }
    renderContainer();
});


sortDate.addEventListener("click", () => {
    if (sortDate.classList.contains("no-sort")) {
        currentArray = expenses.toSorted((a, b) => new Date(a.date) - new Date(b.date));
        sortDate.classList.replace("no-sort", "ascending");
    } else if (sortDate.classList.contains("ascending")) {
        currentArray = expenses.toSorted((a, b) => new Date(b.date) - new Date(a.date));
        sortDate.classList.replace("ascending", "descending");
    } else if (sortDate.classList.contains("descending")) {
        currentArray = expenses.toSorted((a, b) => new Date(a.date) - new Date(b.date));
        sortDate.classList.replace("descending", "ascending");
    }
    renderContainer();
});

sortFood.addEventListener("click", () => {
    currentArray = expenses.filter((expense) => expense.category === "food");
    renderContainer();
});

sortBill.addEventListener("click", () => {
    currentArray = expenses.filter((expense) => expense.category === "bill");
    renderContainer();
});

sortEntertainment.addEventListener("click", () => {
    currentArray = expenses.filter((expense) => expense.category === "entertainment");
    renderContainer();
});

sortAll.addEventListener("click", () => {
    currentArray = expenses;
    renderContainer();
});
