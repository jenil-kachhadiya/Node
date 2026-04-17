# API Testing Preview
[API Testing in POSTMAN](public\images\postman.png)
# 📌 API Routes Summary (Postman Collection)

## Authentication (Faculty)

* **POST** `/api/faculty/register`
* **POST** `/api/faculty/login`
---

## Faculty Management

* **GET** `/api/faculty/faculty`
* **GET** `/api/faculty/faculty/:id`
* **PUT** `/api/faculty/updateFaculty/:id`
* **DELETE** `/api/faculty/deleteFaculty/:id`
---

## Attendance Management

* **POST** `/api/attendances/attendance`
* **GET** `/api/attendances/attendance`
* **PUT** `/api/attendances/UpdateAttendance/:id`
* **DELETE** `/api/attendances/attendance/:id`
---

## Authorization Header (Required)

* Authorization: Bearer <token>
---


# Faculty Attendance Management System (REST API)

- A secure and scalable Attendance Management System built using Node.js, Express.js, and MongoDB.
This project allows managing faculty records and tracking attendance efficiently through REST APIs.

# Features
- Faculty Authentication (Register & Login using JWT)
- Faculty Management (CRUD)
- Attendance Management (CRUD)
- Protected Routes using Middleware
- Clean API Structure for frontend integration
- Soft Delete functionality

# Tech Stack
- Backend: Node.js, Express.js
- Database: MongoDB (Mongoose)
- Authentication: JWT (JSON Web Token)
- Security: bcrypt

# Project Structure
project/
│
├── models/
│   ├── faculty.model.js
│   └── attendance.model.js
│
├── controllers/
│   ├── Faculty.controller.js
│   └── attendance.controller.js
│
├── routes/
│   ├── faculty.route.js
│   └── attendance.route.js
│
├── middleware/
│   └── Auth.js
│
├── config/
│   └── db.js
│
├── .env
├── app.js
└── package.json

# Create a .env file and add:
PORT=8000
MONGO_URI=mongodb_connection
JWT_SECRET=secret_key

# Run the Project
npm start

# Server will run on:
http://localhost:8000


# Author
Developed by [ Jenil ]