let moneyTransactions = JSON.parse(
    localStorage.getItem("kruthikaMoney")
) || [];

function renderMoneyManager() {

    const content = document.getElementById("dashboardContent");

    content.innerHTML = `
        <div class="money-container">

            <h1>💰 My Money Manager</h1>

            <p>Manage your money and build smart financial habits.</p>

            <div class="money-summary">

                <div class="money-box">
                    <h3>Total Income</h3>
                    <h2 id="totalIncome">₹0</h2>
                </div>

                <div class="money-box">
                    <h3>Total Expenses</h3>
                    <h2 id="totalExpense">₹0</h2>
                </div>

                <div class="money-box">
                    <h3>Remaining Balance</h3>
                    <h2 id="remainingBalance">₹0</h2>
                </div>

            </div>

            <div class="money-form">

                <h2>➕ Add Transaction</h2>

                <input
                    type="text"
                    id="moneyTitle"
                    placeholder="Transaction description"
                >

                <input
                    type="number"
                    id="moneyAmount"
                    placeholder="Enter amount (₹)"
                    min="0.01"
                    step="0.01"
                >

                <select id="moneyType">
                    <option value="Income">Income</option>
                    <option value="Expense">Expense</option>
                </select>

                <select id="moneyCategory">
                    <option value="Salary">Salary</option>
                    <option value="Food">Food</option>
                    <option value="Shopping">Shopping</option>
                    <option value="Travel">Travel</option>
                    <option value="Education">Education</option>
                    <option value="Entertainment">Entertainment</option>
                    <option value="Other">Other</option>
                </select>

                <input
                    type="date"
                    id="moneyDate"
                >

                <button onclick="addMoneyTransaction()">
                    Save Transaction
                </button>

            </div>

            <h2 class="transaction-heading">📋 Transaction History</h2>

            <div id="transactionList"></div>

        </div>
    `;

    displayMoneyTransactions();
}

function addMoneyTransaction() {

    const title = document.getElementById("moneyTitle").value.trim();

    const amount = Number(
        document.getElementById("moneyAmount").value
    );

    const type = document.getElementById("moneyType").value;

    const category = document.getElementById("moneyCategory").value;

    const date = document.getElementById("moneyDate").value;

    if (!title) {
        alert("Please enter a description!");
        return;
    }

    if (!Number.isFinite(amount) || amount <= 0) {
        alert("Please enter a valid amount!");
        return;
    }

    if (!date) {
        alert("Please select a date!");
        return;
    }

    moneyTransactions.push({
        id: Date.now(),
        title,
        amount,
        type,
        category,
        date
    });

    saveMoneyTransactions();

    renderMoneyManager();
}

function displayMoneyTransactions() {

    const list = document.getElementById("transactionList");

    if (!list) return;

    list.innerHTML = "";

    let income = 0;
    let expense = 0;

    moneyTransactions.forEach(transaction => {

        if (transaction.type === "Income") {
            income += transaction.amount;
        } else {
            expense += transaction.amount;
        }

        const card = document.createElement("div");

        card.className = "transaction-card";

        const details = document.createElement("div");

        const title = document.createElement("h3");
        title.textContent = transaction.title;

        const info = document.createElement("p");

        info.textContent =
            `${transaction.category} | ${transaction.date}`;

        details.appendChild(title);
        details.appendChild(info);

        const amount = document.createElement("h3");

        amount.textContent =
            `${transaction.type === "Income" ? "+" : "-"}₹${transaction.amount.toFixed(2)}`;

        amount.className =
            transaction.type === "Income"
                ? "income-text"
                : "expense-text";

        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";

        deleteButton.onclick = function () {
            deleteMoneyTransaction(transaction.id);
        };

        card.appendChild(details);
        card.appendChild(amount);
        card.appendChild(deleteButton);

        list.appendChild(card);

    });

    const balance = income - expense;

    document.getElementById("totalIncome").textContent =
        "₹" + income.toFixed(2);

    document.getElementById("totalExpense").textContent =
        "₹" + expense.toFixed(2);

    document.getElementById("remainingBalance").textContent =
        "₹" + balance.toFixed(2);

    if (moneyTransactions.length === 0) {
        list.innerHTML = "<p>No transactions recorded yet. 🌸</p>";
    }

}

function deleteMoneyTransaction(id) {

    moneyTransactions = moneyTransactions.filter(
        transaction => transaction.id !== id
    );

    saveMoneyTransactions();

    displayMoneyTransactions();
}

function saveMoneyTransactions() {

    localStorage.setItem(
        "kruthikaMoney",
        JSON.stringify(moneyTransactions)
    );

}