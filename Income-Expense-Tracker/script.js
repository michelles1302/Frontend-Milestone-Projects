// PocketTrack — all transaction data is stored in the browser.
const STORAGE_KEY = "pockettrack-transactions";
const THEME_KEY = "pockettrack-theme";

const form = document.querySelector("#transactionForm");
const descriptionInput = document.querySelector("#description");
const amountInput = document.querySelector("#amount");
const typeInput = document.querySelector("#type");
const categoryInput = document.querySelector("#category");
const dateInput = document.querySelector("#date");
const transactionList = document.querySelector("#transactionList");
const filterType = document.querySelector("#filterType");
const formFeedback = document.querySelector("#formFeedback");

let transactions = loadTransactions();

const formatCurrency = (amount) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2
  }).format(amount);

const formatDate = (dateString) =>
  new Date(`${dateString}T00:00:00`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric"
  });

function loadTransactions() {
  try {
    const savedData = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(savedData) ? savedData : [];
  } catch (error) {
    console.error("Could not read saved transactions:", error);
    return [];
  }
}

function saveTransactions() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
  } catch (error) {
    console.error("Could not save transactions:", error);
    formFeedback.textContent = "Unable to save. Check your browser storage settings.";
  }
}

function updateSummary() {
  const totals = transactions.reduce(
    (summary, transaction) => {
      summary[transaction.type] += transaction.amount;
      return summary;
    },
    { income: 0, expense: 0 }
  );

  document.querySelector("#totalIncome").textContent = formatCurrency(totals.income);
  document.querySelector("#totalExpenses").textContent = formatCurrency(totals.expense);
  document.querySelector("#balance").textContent = formatCurrency(totals.income - totals.expense);
  document.querySelector("#transactionCount").textContent = transactions.length;
}

function createTransactionElement(transaction) {
  const item = document.createElement("article");
  item.className = "transaction-item";

  const symbol = document.createElement("div");
  symbol.className = `transaction-symbol ${transaction.type}`;
  symbol.setAttribute("aria-hidden", "true");
  symbol.textContent = transaction.type === "income" ? "↗" : "↘";

  const info = document.createElement("div");
  info.className = "transaction-info";

  const title = document.createElement("p");
  title.className = "transaction-title";
  title.textContent = transaction.description;

  const meta = document.createElement("p");
  meta.className = "transaction-meta";
  meta.textContent = `${transaction.category} · ${formatDate(transaction.date)}`;
  info.append(title, meta);

  const right = document.createElement("div");
  right.className = "transaction-right";

  const amount = document.createElement("p");
  amount.className = `transaction-amount ${transaction.type}`;
  amount.textContent = `${transaction.type === "income" ? "+" : "−"}${formatCurrency(transaction.amount)}`;

  const deleteButton = document.createElement("button");
  deleteButton.className = "delete-button";
  deleteButton.type = "button";
  deleteButton.textContent = "×";
  deleteButton.setAttribute("aria-label", `Delete ${transaction.description}`);
  deleteButton.title = "Delete transaction";
  deleteButton.addEventListener("click", () => deleteTransaction(transaction.id));

  right.append(amount, deleteButton);
  item.append(symbol, info, right);
  return item;
}

function renderTransactions() {
  transactionList.replaceChildren();
  const selectedType = filterType.value;
  const visibleTransactions = transactions
    .filter((transaction) => selectedType === "all" || transaction.type === selectedType)
    .sort((a, b) => b.date.localeCompare(a.date) || b.createdAt - a.createdAt);

  if (visibleTransactions.length === 0) {
    const emptyState = document.createElement("div");
    emptyState.className = "empty-state";
    const symbol = document.createElement("div");
    symbol.className = "empty-illustration";
    symbol.setAttribute("aria-hidden", "true");
    symbol.textContent = "+";
    const heading = document.createElement("h3");
    const message = document.createElement("p");

    if (transactions.length === 0) {
      heading.textContent = "No transactions yet";
      message.textContent = "Your activity will appear here once you add your first entry.";
    } else {
      heading.textContent = "Nothing to show";
      message.textContent = `There are no ${selectedType} transactions yet. Try another filter.`;
    }
    emptyState.append(symbol, heading, message);
    transactionList.append(emptyState);
  } else {
    visibleTransactions.forEach((transaction) => {
      transactionList.append(createTransactionElement(transaction));
    });
  }

  document.querySelector("#listFooter").textContent =
    `Showing ${visibleTransactions.length} of ${transactions.length} transaction${transactions.length === 1 ? "" : "s"}`;
}

function clearErrors() {
  ["descriptionError", "amountError", "dateError"].forEach((id) => {
    document.querySelector(`#${id}`).textContent = "";
  });
  [descriptionInput, amountInput, dateInput].forEach((input) => {
    input.removeAttribute("aria-invalid");
  });
}

function validateForm() {
  clearErrors();
  let isValid = true;

  if (!descriptionInput.value.trim()) {
    document.querySelector("#descriptionError").textContent = "Please enter a description.";
    descriptionInput.setAttribute("aria-invalid", "true");
    isValid = false;
  }

  const amount = Number(amountInput.value);
  if (!amountInput.value || !Number.isFinite(amount) || amount <= 0) {
    document.querySelector("#amountError").textContent = "Enter an amount greater than zero.";
    amountInput.setAttribute("aria-invalid", "true");
    isValid = false;
  }

  if (!dateInput.value) {
    document.querySelector("#dateError").textContent = "Please choose a date.";
    dateInput.setAttribute("aria-invalid", "true");
    isValid = false;
  }

  return isValid;
}

function addTransaction(event) {
  event.preventDefault();
  formFeedback.textContent = "";

  if (!validateForm()) {
    formFeedback.textContent = "Please fix the highlighted fields.";
    return;
  }

  const newTransaction = {
    id: crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`,
    description: descriptionInput.value.trim(),
    amount: Number(Number(amountInput.value).toFixed(2)),
    type: typeInput.value,
    category: categoryInput.value,
    date: dateInput.value,
    createdAt: Date.now()
  };

  transactions.push(newTransaction);
  saveTransactions();
  updateSummary();
  renderTransactions();

  form.reset();
  dateInput.value = getLocalDate();
  formFeedback.textContent = "Transaction added successfully.";
  descriptionInput.focus();
}

function deleteTransaction(id) {
  const transactionToDelete = transactions.find((transaction) => transaction.id === id);
  if (!transactionToDelete) return;

  transactions = transactions.filter((transaction) => transaction.id !== id);
  saveTransactions();
  updateSummary();
  renderTransactions();
}

function exportCSV() {
  if (transactions.length === 0) {
    formFeedback.textContent = "Add a transaction before exporting.";
    return;
  }

  const headers = ["Description", "Amount", "Type", "Category", "Date"];
  const rows = transactions.map(({ description, amount, type, category, date }) =>
    [description, amount, type, category, date]
  );
  const csvContent = [headers, ...rows]
    .map((row) => row.map((value) => `"${String(value).replaceAll('"', '""')}"`).join(","))
    .join("\n");

  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "pockettrack-transactions.csv";
  link.click();
  URL.revokeObjectURL(url);
}

function getLocalDate() {
  const now = new Date();
  const offset = now.getTimezoneOffset();
  return new Date(now.getTime() - offset * 60_000).toISOString().slice(0, 10);
}

function applyTheme(theme) {
  const isDark = theme === "dark";
  document.body.classList.toggle("dark", isDark);
  document.querySelector("#themeIcon").textContent = isDark ? "☀" : "☾";
  document.querySelector("#themeToggle").setAttribute(
    "aria-label",
    isDark ? "Switch to light mode" : "Switch to dark mode"
  );
  localStorage.setItem(THEME_KEY, theme);
}

form.addEventListener("submit", addTransaction);
filterType.addEventListener("change", renderTransactions);
document.querySelector("#exportBtn").addEventListener("click", exportCSV);
document.querySelector("#themeToggle").addEventListener("click", () => {
  const nextTheme = document.body.classList.contains("dark") ? "light" : "dark";
  applyTheme(nextTheme);
});

document.querySelector("#todayLabel").textContent = new Date().toLocaleDateString("en-IN", {
  weekday: "short", day: "numeric", month: "short", year: "numeric"
});
document.querySelector("#year").textContent = new Date().getFullYear();
dateInput.value = getLocalDate();
applyTheme(localStorage.getItem(THEME_KEY) || "light");
updateSummary();
renderTransactions();
