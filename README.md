# 💰 Expense Tracker Web App
## 🧾 Overview

The **Expense Tracker Web Application** is a modern and interactive tool to help users manage their income and expenses easily.  
It provides a **real-time dashboard** showing your **total balance**, **remaining money**, **spending percentage**, and **visual financial breakdown** using **Chart.js**.

This final version includes:
- 🌗 **Dark Mode**
- 💰 **Remaining Balance**
- 💹 **Spending Progress Bar**
- 📊 **Pie and Bar Chart Toggle**
- 🕒 **Date & Time Tracking**
- 💾 **LocalStorage Persistence**

Everything works **offline**, right in your browser — no backend required!

---

## 🧠 Features

✅ Add, view, and delete transactions  
✅ Automatically calculate total income, expenses, and remaining balance  
✅ Spending progress bar showing % of income spent  
✅ Real-time updates and data persistence using LocalStorage  
✅ View spending analytics in **Pie or Bar chart** (toggle with one click)  
✅ Supports Dark/Light theme mode  
✅ Tracks Date & Time of every transaction  
✅ Clean, responsive, and modern UI  

---

## 🧱 Tech Stack

| Component | Technology |
|------------|-------------|
| **Frontend Structure** | HTML5 |
| **Styling & Layout** | CSS3 |
| **Logic & Interactivity** | JavaScript |
| **Charts & Analytics** | Chart.js |
| **Data Persistence** | LocalStorage (Browser) |

---

## ⚙️ How It Works

1. **User Inputs:**
   - Add a **description** and **amount**.
   - Positive amount = Income 💵
   - Negative amount = Expense 💸

2. **Auto Calculations:**
   - The app dynamically updates total balance, income, expenses, and remaining money.

3. **Progress Bar:**
   - Calculates the **percentage of income spent**.
   - Changes color:
     - 🟢 Green → Safe spending (<50%)
     - 🟠 Orange → Moderate (50–80%)
     - 🔴 Red → High spending (>80%)

4. **Visualization:**
   - Displays spending in **Pie or Bar Chart** (toggle button).
   - Real-time updates when transactions are added or deleted.

5. **Data Persistence:**
   - Stored using `LocalStorage`, so data remains even after closing or refreshing the browser.

6. **Dark Mode:**
   - Toggle between 🌞 Light Mode and 🌙 Dark Mode seamlessly.

---

## 🧮 Example

| Description | Amount | Type | Date/Time |
|--------------|--------|------|-----------|
| Salary | +5000 | Income | 10/11/2025, 10:15 AM |
| Lunch | -150 | Expense | 10/11/2025, 12:30 PM |
| Internet Bill | -500 | Expense | 11/11/2025, 09:00 AM |
