# 🪙 CoinGecko API Clone

A backend REST API inspired by cryptocurrency market-data platforms, built with **Node.js, Express and MongoDB**.

The project demonstrates backend development concepts including **RESTful API design, authentication, CRUD operations, validation, middleware, database integration, and modular project architecture**.

## ✨ Features

* 🔐 User registration and login
* 🔑 JWT-based authentication
* 🪙 Cryptocurrency CRUD operations
* 📊 Market data endpoints
* 📄 Pagination and data retrieval
* 🔎 Filtering and sorting
* ✅ Request validation
* 🛡️ Protected routes using authentication middleware
* 🗄️ MongoDB database integration
* 🧩 Modular controller, route, model and middleware structure

## 🛠️ Tech Stack

* **Runtime:** Node.js
* **Framework:** Express.js
* **Database:** MongoDB
* **ODM:** Mongoose
* **Authentication:** JSON Web Tokens (JWT)
* **Password Security:** bcrypt
* **Validation:** express-validator
* **Environment Configuration:** dotenv
* **API Testing:** Postman

## 🏗️ Architecture

```text
Client / Postman
       │
       ▼
  Express Server
       │
       ├── Authentication Middleware
       │
       ├── Routes
       │     ├── Auth Routes
       │     ├── Coin Routes
       │     └── Market Routes
       │
       ▼
   Controllers
       │
       ▼
     Models
       │
       ▼
    MongoDB
```

## 📁 Project Structure

```text
CoinGecko-API-Clone/
│
├── config/
│   └── Database configuration
│
├── controllers/
│   ├── authController.js
│   ├── coinController.js
│   └── marketController.js
│
├── middleware/
│   └── Authentication middleware
│
├── models/
│   └── Database models
│
├── routes/
│   ├── authRoutes.js
│   ├── coinRoutes.js
│   └── marketRoutes.js
│
├── validators/
│   └── Request validation
│
├── server.js
├── package.json
└── .gitignore
```

## 🔐 Authentication

The API uses JWT-based authentication.

Authentication flow:

```text
Register
   ↓
User credentials
   ↓
Password hashing
   ↓
Login
   ↓
JWT token
   ↓
Protected API routes
```

Protected operations require a valid authentication token.

## 📡 API Overview

### Authentication

| Method | Endpoint             | Purpose                                      |
| ------ | -------------------- | -------------------------------------------- |
| POST   | `/api/auth/register` | Register a user                              |
| POST   | `/api/auth/login`    | Login and receive authentication credentials |

### Coins

| Method | Endpoint         | Purpose                  |
| ------ | ---------------- | ------------------------ |
| GET    | `/api/coins`     | Retrieve coins           |
| GET    | `/api/coins/:id` | Retrieve a specific coin |
| POST   | `/api/coins`     | Create a coin            |
| PUT    | `/api/coins/:id` | Update a coin            |
| DELETE | `/api/coins/:id` | Delete a coin            |

### Markets

Market-related functionality is exposed through:

```text
/api/markets
```

## ⚙️ Installation

### 1. Clone the repository

```bash
git clone <repository-url>
cd CoinGecko-API-Clone
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

Never commit real credentials or secrets to GitHub.

### 4. Start the server

```bash
node server.js
```

The server runs on:

```text
http://localhost:5000
```

## 🧪 API Testing

The API can be tested using **Postman**.

Typical workflow:

```text
Register
   ↓
Login
   ↓
Obtain authentication token
   ↓
Send token with protected requests
   ↓
Create / Update / Delete resources
```

## 📚 What I Learned

This project helped me understand how a backend application is structured beyond individual API endpoints.

Key concepts practiced:

* REST API architecture
* Express middleware
* JWT authentication
* Password hashing
* MongoDB and Mongoose
* Request validation
* Controller-route separation
* Protected API endpoints
* Backend debugging and API testing

## 🚀 Future Improvements

* Add real-time cryptocurrency price updates
* Add WebSocket support
* Add advanced search and filtering
* Add rate limiting
* Add API documentation with Swagger/OpenAPI
* Add automated testing
* Deploy the API to a cloud platform

---

**Built to strengthen practical backend and API development skills.**
