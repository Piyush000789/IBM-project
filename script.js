const balance = document.getElementById('balance');
const money_plus = document.getElementById('money-plus');
const money_minus = document.getElementById('money-minus');
const remaining_money = document.getElementById('remaining-money');
const progress_fill = document.getElementById('progress-fill');
const progress_text = document.getElementById('progress-text');
const list = document.getElementById('list');
const form = document.getElementById('form');
const text = document.getElementById('text');
const amount = document.getElementById('amount');

const themeToggle = document.getElementById('theme-toggle');
const chartToggle = document.getElementById('chart-toggle');

const localStorageTransactions = JSON.parse(localStorage.getItem('transactions'));
let transactions = localStorageTransactions !== null ? localStorageTransactions : [];

let expenseChart;
let currentChartType = 'pie';

//Balance section
function updateValues() {
  const amounts = transactions.map(tran => tran.amount);
  const total = amounts.reduce((acc, item) => acc + item, 0).toFixed(2);
  const income = amounts.filter(item => item > 0).reduce((acc, item) => acc + item, 0).toFixed(2);
  const expense = (amounts.filter(item => item < 0).reduce((acc, item) => acc + item, 0) * -1).toFixed(2);
  const remaining = (income - expense).toFixed(2);
  const percent = income > 0 ? ((expense / income) * 100).toFixed(1) : 0;

  balance.innerText = `₹${total}`;
  money_plus.innerText = `+₹${income}`;
  money_minus.innerText = `-₹${expense}`;
  remaining_money.innerText = `₹${remaining}`;
  progress_fill.style.width = `${percent}%`;
  progress_fill.innerText = `${percent}%`;
  progress_text.innerText = `You've spent ${percent}% of your income`;

  if (percent > 80) progress_fill.style.background = '#e74c3c';
  else if (percent > 50) progress_fill.style.background = '#f39c12';
  else progress_fill.style.background = '#2ecc71';

  updateChart(income, expense);
}

//Adding Transaction section
function addTransactionDOM(transaction) {
  const sign = transaction.amount < 0 ? '-' : '+';
  const item = document.createElement('li');
  item.classList.add(transaction.amount < 0 ? 'minus' : 'plus');

  item.innerHTML = `
    <div>
      ${transaction.text} <span>${sign}₹${Math.abs(transaction.amount)}</span>
      <div class="date-time">${transaction.date}</div>
    </div>
    <button class="delete-btn" onclick="removeTransaction(${transaction.id})">🗑️</button>
  `;
  list.appendChild(item);
}

function updateLocalStorage() {
  localStorage.setItem('transactions', JSON.stringify(transactions));
}

function removeTransaction(id) {
  transactions = transactions.filter(tran => tran.id !== id);
  updateLocalStorage();
  init();
}

//Expense Charts section
function updateChart(income, expense) {
  const ctx = document.getElementById('expenseChart').getContext('2d');
  if (expenseChart) expenseChart.destroy();
  expenseChart = new Chart(ctx, {
    type: currentChartType,
    data: {
      labels: ['Income', 'Expense'],
      datasets: [{
        label: 'Finance Overview',
        data: [income, expense],
        backgroundColor: ['#2ecc71', '#e74c3c'],
        borderWidth: 1
      }]
    },
    options: {
      plugins: {
        legend: {
          position: 'bottom',
          labels: {
            color: document.body.classList.contains('dark-mode') ? '#fff' : '#000'
          }
        }
      },
      scales: currentChartType === 'bar' ? {
        y: {
          beginAtZero: true,
          ticks: {
            color: document.body.classList.contains('dark-mode') ? '#fff' : '#000'
          }
        },
        x: {
          ticks: {
            color: document.body.classList.contains('dark-mode') ? '#fff' : '#000'
          }
        }
      } : {}
    }
  });
}

function init() {
  list.innerHTML = '';
  transactions.forEach(addTransactionDOM);
  updateValues();
}

form.addEventListener('submit', e => {
  e.preventDefault();
  if (text.value.trim() === '' || amount.value.trim() === '') {
    alert('Please enter both description and amount');
  } else {
    const transaction = {
      id: Math.floor(Math.random() * 100000000),
      text: text.value,
      amount: +amount.value,
      date: new Date().toLocaleString()
    };
    transactions.push(transaction);
    addTransactionDOM(transaction);
    updateValues();
    updateLocalStorage();
    text.value = '';
    amount.value = '';
  }
});

//Theme Toggle mode
themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
  themeToggle.textContent = document.body.classList.contains('dark-mode')
    ? '☀️ Light Mode'
    : '🌙 Dark Mode';
  updateValues();
});

chartToggle.addEventListener('click', () => {
  currentChartType = currentChartType === 'pie' ? 'bar' : 'pie';
  chartToggle.textContent = currentChartType === 'pie'
    ? 'Switch to Bar Chart'
    : 'Switch to Pie Chart';
  updateValues();
});

init();
