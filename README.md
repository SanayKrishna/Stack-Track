# Stack Track - Entity Management System

![Project Status](https://img.shields.io/badge/Status-Active-success)
![Backend](https://img.shields.io/badge/Backend-Django_REST_Framework-092E20?logo=django)
![Frontend](https://img.shields.io/badge/Frontend-React_Vite-61DAFB?logo=react)
![Database](https://img.shields.io/badge/Database-SQLite-003B57?logo=sqlite)

**Stack Track** is a robust, full-stack web application designed for the efficient management of corporate entity records. Built with a decoupled architecture, it leverages the power of **Django REST Framework** for high-performance API handling and **React (Vite)** for a dynamic, responsive client-side dashboard.

The application features a distinct "Stack Track" aesthetic with real-time system monitoring, custom CSS-only data visualization, and a professional split-pane dashboard interface.

---

## 🚀 Key Features

*   **Full CRUD Operations:** Create, Read, Update, and Delete company records seamlessly.
*   **Real-Time Dashboard:** Features a live digital clock and an animated "Data Pulse" CSS logo.
*   **Split-Pane Interface:** "Sticky" form inputs paired with a scrollable data table for efficient data entry.
*   **Data Validation:** Backend and frontend validation for email formats, unique codes, and minimum character lengths.
*   **Dynamic Stats:** Automatic calculation of total active records and last update timestamps.
*   **Responsive Design:** Fully adaptive layout for desktop and mobile devices.

---

## 🛠 Tech Stack

### Backend (API)
*   **Framework:** Django 5.0
*   **API Toolkit:** Django REST Framework (DRF)
*   **Database:** SQLite3
*   **Middleware:** `django-cors-headers` for cross-origin resource sharing.

### Frontend (Client)
*   **Library:** React 18
*   **Build Tool:** Vite
*   **HTTP Client:** Axios
*   **Styling:** Custom CSS (No external UI libraries used).

---

## 📂 Project Structure

```text
Stack-Track/
│
├── chanakya_backend/          # Django Backend API
│   ├── manage.py              # CLI Utility
│   ├── db.sqlite3             # Database instance
│   ├── chanakya_backend/      # Project settings & URL routing
│   └── companies/             # Main Application Logic
│       ├── models.py          # Database Schema & Constraints
│       ├── serializers.py     # JSON Transformation
│       └── views.py           # API Controllers (ViewSets)
│
└── chanakya-frontend/         # React Frontend Client
    ├── src/
    │   ├── App.jsx            # Main Dashboard Logic
    │   ├── App.css            # Custom "Stack Track" Theme
    │   └── main.jsx           # Entry Point
    └── vite.config.js         # Build Configuration
```

---

## ⚡ Getting Started

Follow these instructions to set up the project locally.

### Prerequisites
*   Python 3.10+
*   Node.js & npm

### 1. Backend Setup (Django)

Navigate to the backend directory and activate the environment.

```bash
# Navigate to backend
cd chanakya_backend

# Install dependencies
pip install django djangorestframework django-cors-headers

# Apply Database Migrations
python manage.py migrate

# Start the Development Server
python manage.py runserver
```
*The backend will start at `http://127.0.0.1:8000/`*

### 2. Frontend Setup (React)

Open a **new terminal** and navigate to the frontend directory.

```bash
# Navigate to frontend
cd chanakya-frontend

# Install Node dependencies
npm install

# Start the Vite Server
npm run dev
```
*The frontend will launch at `http://localhost:5173/`*

---

## 🔗 API Endpoints

The backend provides the following RESTful endpoints:

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/companies/` | Retrieve a list of all companies. |
| `POST` | `/api/companies/` | Create a new company record. |
| `GET` | `/api/companies/{id}/` | Retrieve specific company details. |
| `PUT` | `/api/companies/{id}/` | Update an existing company record. |
| `DELETE` | `/api/companies/{id}/` | Delete a company record. |

---

## 🛡️ Validation Rules

The application enforces specific business logic constraints:
*   **Company Name:** Mandatory, Minimum 5 characters.
*   **Email ID:** Mandatory, Valid email format.
*   **Company Code:** Optional, Must be unique if provided.
*   **Website:** Optional, Valid URL format.

---

## 👨‍💻 Author

**Sanay Krishna**
*   GitHub: [@SanayKrishna](https://github.com/SanayKrishna)

---

_This project was developed for a Full Stack Development practical examination._
