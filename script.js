let transactions = [];
let balance = 0;

function addTransaction() {
  const desc = document.getElementById("desc").value;
  const amount = parseInt(document.getElementById("amount").value);

  if (!desc || !amount) return alert("Enter valid data");

  const id = Date.now();

  transactions.push({ id, desc, amount });

  updateUI();
}

function deleteTransaction(id) {
  transactions = transactions.filter(t => t.id !== id);
  updateUI();
}

function editTransaction(id) {
  const t = transactions.find(t => t.id === id);
  const newDesc = prompt("Edit description:", t.desc);
  const newAmount = prompt("Edit amount:", t.amount);

  if (newDesc && newAmount) {
    t.desc = newDesc;
    t.amount = parseInt(newAmount);
    updateUI();
  }
}

function updateUI() {
  const list = document.getElementById("list");
  list.innerHTML = "";

  balance = 0;

  transactions.forEach(t => {
    balance += t.amount;

      const li = document.createElement("li");
      li.innerHTML = `
      <span>${t.desc}: ₹${t.amount}</span>
      <div class="actions">
        <button onclick="editTransaction(${t.id})">Edit</button>
        <button onclick="deleteTransaction(${t.id})">Delete</button>
      </div>
    `;
    list.appendChild(li);
  });

  document.getElementById("balance").innerText = "Balance: ₹" + balance;
}