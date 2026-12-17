# Student Management System – Frontend

A responsive Student Management System frontend developed using **React.js and Vite**. This application communicates with a Spring Boot REST API to perform student management operations.

## 🚀 Technologies Used

| Technology | Purpose |
|---|---|
| React.js | Frontend Library |
| JavaScript | Programming Language |
| HTML5 | Structure |
| CSS3 | Styling |
| Axios | HTTP Client |
| Vite | Development Server and Build Tool |
| VS Code | Development Environment |
| Git & GitHub | Version Control |

## ✨ Features

- Add new student records.
- View all students.
- View individual student details.
- Update existing student information.
- Delete student records.
- Communicate with Spring Boot REST APIs.
- Dynamic user interface.

## 📂 Project Structure

```text
student-frontend/
│
├── public/
├── src/
│   ├── assets/
│   ├── App.jsx
│   ├── App.css
│   ├── main.jsx
│   └── index.css
│
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

*Note: The actual project structure may vary.*

## ⚙️ Installation and Setup

### Prerequisites

- Node.js
- npm
- VS Code
- Git

### Step 1: Clone the Repository

```bash
git clone https://github.com/nagarajugadioyina/StudentManagement-Frontend.git
```

### Step 2: Open the Project

```bash
cd StudentManagement-Frontend
```

### Step 3: Install Dependencies

```bash
npm install
```

### Step 4: Start the Development Server

```bash
npm run dev
```

The frontend application will be available at:

http://localhost:5173

## 🔗 Backend Integration

The React frontend communicates with the Spring Boot backend using Axios.

Backend Base URL:

```text
http://localhost:8080/students
```

The frontend sends HTTP requests to the backend for:

- Creating student records.
- Retrieving student records.
- Updating student records.
- Deleting student records.

## 🏗️ Application Architecture

```text
React Frontend
      |
      | Axios / HTTP Requests
      |
      v
Spring Boot REST API
      |
      v
Oracle Database
```

## 🧪 Testing

The application can be tested by running both frontend and backend locally.

1. Start Oracle Database.
2. Run the Spring Boot backend.
3. Start the React frontend.
4. Test student CRUD operations through the user interface.

## 🎯 Learning Outcomes

Through this project, I gained practical experience in:

- React components and JSX.
- Managing component state.
- Handling user input and events.
- Making API requests using Axios.
- Integrating React with Spring Boot.
- Performing CRUD operations.
- Managing frontend dependencies using npm.
- Using Git and GitHub.

## 👨‍💻 Developer

**Nagaraju Gadiboyina**

GitHub: https://github.com/nagarajugadiboyina

---

⭐ If you find this project useful, feel free to explore the repository.