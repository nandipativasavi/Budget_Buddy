let totalIncome = 0;
let availableBalance = 0;
let totalExpenses = 0;
let expenses = [];
let editingIndex = -1;
let expenseToDelete = -1;  // Track the index of the expense to delete

// Prompt the user for initial available balance
function promptForInitialBalance() {
  let initialBalance = prompt("Please enter your initial available balance:");

  // Validate if it's a number and set it as available balance
  if (initialBalance !== null && !isNaN(initialBalance) && parseFloat(initialBalance) >= 0) {
    availableBalance = parseFloat(initialBalance);
    updateBalance();
  } else {
    alert("Please enter a valid balance.");
    promptForInitialBalance();  // Recurse until valid input
  }
}

// Initialize greeting with the user's name and ask for initial balance
function displayUserGreeting() {
  const userName = prompt("Please enter your name:");
  document.getElementById("user-greeting").textContent = `Welcome, ${userName}!`;
  promptForInitialBalance();
}

function addIncome() {
  const incomeAmount = parseFloat(document.getElementById("income-amount").value);
  if (!isNaN(incomeAmount) && incomeAmount > 0) {
    totalIncome += incomeAmount;
    availableBalance += incomeAmount;
    updateBalance();
    document.getElementById("income-amount").value = ""; // Reset the input field
  } else {
    alert("Please enter a valid income amount.");
  }
}

function addExpense() {
  const category = document.getElementById("category").value;
  const amount = parseFloat(document.getElementById("amount").value);

  if (category === "" || isNaN(amount) || amount <= 0) {
    alert("Please enter a valid category and amount.");
    return;
  }

  if (editingIndex === -1) {
    // Add the expense to the list
    expenses.push({ category, amount, paid: false });
    totalExpenses += amount;
    availableBalance -= amount;  // Reduce the available balance when expense is added
  } else {
    const oldAmount = expenses[editingIndex].amount;
    expenses[editingIndex] = { category, amount, paid: false };
    totalExpenses += amount - oldAmount; // Update the total expenses if edited
    availableBalance += oldAmount - amount; // Adjust the available balance for the change
    editingIndex = -1;
  }

  updateBalance();
  updateExpenses();

  document.getElementById("category").value = "";
  document.getElementById("amount").value = "";
}

function markAsPaid(index) {
  if (expenses[index].paid) {
    alert("This expense has already been marked as paid.");
    return;
  }

  // Mark as paid without affecting available balance
  expenses[index].paid = true;
  updateExpenses();
}

function confirmDeleteExpense(index) {
  expenseToDelete = index;
  document.getElementById("confirmation-modal").style.display = "flex"; // Show the confirmation modal
}

function deleteExpense(index) {
  const expenseAmount = expenses[index].amount;

  // Remove the expense from the list
  expenses.splice(index, 1);

  // Restore the available balance (add the deleted expense amount back to balance)
  availableBalance += expenseAmount;

  // Update UI
  updateBalance();
  updateExpenses();

  // Hide the confirmation modal
  document.getElementById("confirmation-modal").style.display = "none";
}

function updateBalance() {
  document.getElementById("total-income").textContent = "₹" + totalIncome;
  document.getElementById("available-balance").textContent = "₹" + availableBalance;
  document.getElementById("total-expenses").textContent = "Total Expenses: ₹" + totalExpenses;
}

function updateExpenses() {
  const expenseList = document.getElementById("expense-list");
  expenseList.innerHTML = "";

  expenses.forEach((expense, index) => {
    const expenseItem = document.createElement("div");
    expenseItem.classList.add("expense-item");

    expenseItem.innerHTML = `
      <p>${expense.category} - ₹${expense.amount}</p>
      <button onclick="markAsPaid(${index})" ${expense.paid ? "disabled" : ""}>
        ${expense.paid ? "Paid" : "Mark as Paid"}
      </button>
      <button onclick="editExpense(${index})">Edit</button>
      <button onclick="confirmDeleteExpense(${index})">Delete</button>
      ${expense.paid ? '<span class="tick">✔</span>' : ""}
    `;

    expenseList.appendChild(expenseItem);
  });
}

function editExpense(index) {
  editingIndex = index;
  const expense = expenses[index];
  document.getElementById("category").value = expense.category;
  document.getElementById("amount").value = expense.amount;
}

// Popup Confirmation
function confirmDeletePopup(confirm) {
  if (confirm && expenseToDelete !== -1) {
    // If confirmed, delete the expense and restore the balance
    deleteExpense(expenseToDelete);
  }
  expenseToDelete = -1; // Reset
  document.getElementById("confirmation-modal").style.display = "none";
}

window.onload = displayUserGreeting;
