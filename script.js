
let income = Number(localStorage.getItem("income")) || 0;
let expenses = JSON.parse(localStorage.getItem("expenses")) || [];
let budget = Number(localStorage.getItem("budget")) || 0;
let goals = JSON.parse(localStorage.getItem("goals")) || [];

function saveData() {
    localStorage.setItem("income", income);
    localStorage.setItem("expenses", JSON.stringify(expenses));
    localStorage.setItem("budget", budget);
    localStorage.setItem("goals", JSON.stringify(goals));
}

function updateDashboard() {
    let totalExpenses = 0;

    expenses.forEach(expense => {
        totalExpenses += expense.amount;
    });

    let balance = income - totalExpenses;

    document.getElementById("totalIncome").textContent = "₹" + income;
    document.getElementById("totalExpenses").textContent = "₹" + totalExpenses;
    document.getElementById("balance").textContent = "₹" + balance;
    document.getElementById("savings").textContent = "₹" + Math.max(0, balance);

    let status = document.getElementById("budgetStatus");

    if (budget === 0) {
        status.textContent = "No budget set";
    } else {
        let percentage = (totalExpenses / budget) * 100;
        status.textContent = "Spent " + percentage.toFixed(1) + "% of your budget";

        if (percentage >= 100) {
            status.textContent += " - Budget exceeded!";
        } else if (percentage >= 90) {
            status.textContent += " - Warning: Almost at your limit!";
        } else if (percentage >= 75) {
            status.textContent += " - Careful: Spending is getting high.";
        }
    }

    displayTransactions();
    displayGoals();
}

function addIncome() {
    let amount = Number(document.getElementById("incomeAmount").value);

    if (amount <= 0) {
        alert("Enter a valid income amount");
        return;
    }

    income += amount;
    document.getElementById("incomeAmount").value = "";

    saveData();
    updateDashboard();
}

function setBudget() {
    let amount = Number(document.getElementById("monthlyBudget").value);

    if (amount <= 0) {
        alert("Enter a valid budget");
        return;
    }

    budget = amount;
    saveData();
    updateDashboard();
}

function addExpense() {
    let name = document.getElementById("expenseName").value.trim();
    let amount = Number(document.getElementById("expenseAmount").value);
    let category = document.getElementById("expenseCategory").value;
    let date = document.getElementById("expenseDate").value;

    if (!name || amount <= 0 || !category || !date) {
        alert("Please fill all expense details correctly");
        return;
    }

    let totalExpenses = 0;

    expenses.forEach(expense => {
        totalExpenses += expense.amount;
    });

    if (budget > 0 && totalExpenses + amount > budget) {
        alert("This expense exceeds your monthly budget. Expense not added.");
        return;
    }

    expenses.push({
        name: name,
        amount: amount,
        category: category,
        date: date
    });

    document.getElementById("expenseName").value = "";
    document.getElementById("expenseAmount").value = "";
    document.getElementById("expenseCategory").value = "";
    document.getElementById("expenseDate").value = "";

    saveData();
    updateDashboard();
}

function displayTransactions() {
    let list = document.getElementById("transactionList");
    list.innerHTML = "";

    expenses.forEach((expense, index) => {
        let item = document.createElement("li");

        item.textContent =
            expense.name + " | ₹" + expense.amount +
            " | " + expense.category + " | " + expense.date;

        let deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.style.marginLeft = "12px";
        deleteButton.onclick = function () {
            expenses.splice(index, 1);
            saveData();
            updateDashboard();
        };

        item.appendChild(deleteButton);
        list.appendChild(item);
    });
}

function addSavingsGoal() {
    let name = document.getElementById("goalName").value.trim();
    let amount = Number(document.getElementById("goalAmount").value);

    if (!name || amount <= 0) {
        alert("Enter a goal name and valid target amount");
        return;
    }

    goals.push({
        name: name,
        amount: amount
    });

    document.getElementById("goalName").value = "";
    document.getElementById("goalAmount").value = "";

    saveData();
    updateDashboard();
}

function displayGoals() {
    let list = document.getElementById("goalList");
    list.innerHTML = "";

    goals.forEach((goal, index) => {
        let item = document.createElement("li");
        item.textContent = goal.name + " - Target: ₹" + goal.amount;

        let deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.style.marginLeft = "12px";
        deleteButton.onclick = function () {
            goals.splice(index, 1);
            saveData();
            updateDashboard();
        };

        item.appendChild(deleteButton);
        list.appendChild(item);
    });
}

updateDashboard();
