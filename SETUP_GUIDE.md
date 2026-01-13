# 🚀 Lead Management System - Full Setup Guide

Welcome! This guide will help you get the Lead Management System up and running on your local machine. We've broken it down into simple steps for you.

---

## 📋 Prerequisites

Before we start, make sure you have the following installed:
1. **Node.js**: [Download here](https://nodejs.org/) (Choose the "LTS" version).
2. **MySQL Server**: [Download here](https://dev.mysql.com/downloads/installer/) (MySQL Community Server).
3. **Angular CLI**: After installing Node.js, open your terminal (Command Prompt or PowerShell) and run:
   ```bash
   npm install -g @angular/cli
   ```

---

## 🗄️ Step 1: Database Setup (MySQL)

We need to create the database and the "Stored Procedures" (the logic that talks to the database).

1. Open **MySQL Workbench** or your MySQL Command Line.
2. Login with your username (usually `root`) and password.
3. Copy the entire content of the file located at:
   `schema.sql`
   *(Or find the `schema.sql` provided in your project folder).*
4. Paste it into a New Query tab in MySQL and click **Execute** (the lightning bolt icon).
5. You should now see a database named `user_management_db`.

---

## ⚙️ Step 2: Backend Setup (Node.js)

The backend is the "brain" that connects the website to the database.

1. Open your terminal and navigate to the backend folder:
   ```bash
   cd "User_management_Backend"
   ```
2. **Configure Database**: 
   - Open `config/db.js` in a text editor (like Notepad code).
   - Change the `password: 'root'` to your actual MySQL password.
3. **Install Dependencies**:
   ```bash
   npm install
   ```
4. **Start the Backend**:
   ```bash
   npm start
   ```
   *You should see: "Backend server running on http://localhost:3000"*
   *(Keep this terminal open!)*

---

## 💻 Step 3: Frontend Setup (Angular)

The frontend is the visual dashboard you see in your browser.

1. Open a **NEW** terminal and navigate to the frontend folder:
   ```bash
   cd "User_management_Frontend"
   ```
2. **Install Dependencies**:
   ```bash
   npm install
   ```
3. **Start the Frontend**:
   ```bash
   npm start
   ```
4. **View the App**: 
   Once the build is complete, open your browser and go to:
   **[http://localhost:4200](http://localhost:4200)**

---

## 🛠️ Troubleshooting

- **Backend won't start?** Double-check your MySQL password in `config/db.js`.
- **Frontend shows no data?** Make sure the backend terminal is still running.
- **Errors about 'npm'?** Ensure you installed Node.js correctly.

---

### 🌟 Project Operations
- **Add Lead**: Use the form on the left.
- **Update Status**: Choose a status from the dropdown.
- **Edit**: Click the "Edit" icon in the table to load data into the form.
- **Delete**: Click the "Trash" icon to remove a lead.

Enjoy your new Lead Management Dashboard!
