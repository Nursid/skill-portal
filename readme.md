# Full Stack Quiz App

A simple full-stack project with **Node.js + Express + Sequelize (MySQL)** for backend and **React + Vite + Tailwind + shadcn/ui** for frontend.

---

## 🚀 Tech Stack

### **Backend**

* Node.js
* Express.js
* MySQL
* Sequelize ORM
* JWT Authentication
* Bcrypt for password hashing

### **Frontend**

* React 19
* Vite
* Tailwind CSS
* shadcn/ui Components
* React Router DOM

---

## 📦 Backend Setup

- Create a MySQL database named skills-portal.

- Import the file skills-portal.sql provided in the ZIP.



```bash
cd backend
npm install
```

### 🔧 Configure Environment

Create `.env` file inside `backend/`:

```
PORT=5000
JWT_SECRET=yourSecretKey
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_NAME=skills-portal
DB_PASSWORD=
```

### ▶ Start Backend

```bash
npm start
```

Backend runs on **[http://localhost:5000](http://localhost:5000)** (or your configured port).

---

## 💻 Frontend Setup

```bash
cd frontend
npm install
```

### ▶ Start Frontend

```bash
npm run dev
```

Frontend runs on **[http://localhost:5173](http://localhost:5173)**.

---

# 🔐 Test Credentials
## User Login
**Email:** nursid299@gmail.com
**Password**: 123

## Admin Login
**Email**: test@gmail.com
**Password**: 123


