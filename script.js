const form = document.getElementById("transactionForm");
const text = document.getElementById("text");
const amount = document.getElementById("amount");
const type = document.getElementById("type");

const balance = document.getElementById("balance");
const income = document.getElementById("income");
const expense = document.getElementById("expense");

const transactionList = document.getElementById("transactionList");

let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

form.addEventListener("submit", addTransaction);

function addTransaction(e) {
  e.preventDefault();

  const transaction = {
    id: Date.now(),

    text: text.value,

    amount: Number(amount.value),

    type: type.value,
  };

  transactions.push(transaction);

  saveData();

  renderTransactions();

  form.reset();
}

function renderTransactions() {
  transactionList.innerHTML = "";

  transactions.forEach((transaction) => {
    const li = document.createElement("li");

    li.classList.add("transaction", transaction.type);

    li.innerHTML = `
            <div>
                <strong>${transaction.text}</strong>
                <br>
                ₹${transaction.amount}
            </div>

            <button
            class="delete-btn"
            onclick="deleteTransaction(${transaction.id})">
            Delete
            </button>
        `;

    transactionList.appendChild(li);
  });

  updateSummary();
}

function deleteTransaction(id) {
  transactions = transactions.filter((transaction) => transaction.id !== id);

  saveData();

  renderTransactions();
}

function updateSummary() {
  let totalIncome = 0;
  let totalExpense = 0;

  transactions.forEach((transaction) => {
    if (transaction.type === "income") {
      totalIncome += transaction.amount;
    } else {
      totalExpense += transaction.amount;
    }
  });

  income.textContent = `₹${totalIncome}`;

  expense.textContent = `₹${totalExpense}`;

  balance.textContent = `₹${totalIncome - totalExpense}`;
}

function saveData() {
  localStorage.setItem("transactions", JSON.stringify(transactions));
}

renderTransactions();
