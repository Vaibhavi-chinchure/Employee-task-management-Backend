# Employee Task Management - Backend

## Overview

Employee Task Management Backend is a RESTful API service designed to manage employees, tasks, authentication, and location-based operations. The application enables administrators to assign tasks, monitor employee activities, and manage organizational workflows efficiently.

## Features

* User Authentication and Authorization
* Employee Management
* Task Assignment and Tracking
* Role-Based Access Control
* Location Management
* Secure API Endpoints
* Database Integration
* Error Handling and Validation
* RESTful API Architecture

## Technology Stack

### Backend

* Node.js
* Express.js

### Database

* MongoDB

### Authentication

* JSON Web Token (JWT)
* bcrypt

### Other Libraries

* Mongoose
* dotenv
* cors
* nodemon

## Project Structure

```text
backend/
├── controllers/
├── models/
├── routes/
├── middleware/
├── services/
├── config/
├── utils/
├── uploads/
├── app.js
├── server.js
└── package.json
```

## Installation

### Clone the Repository

```bash
git clone https://github.com/Vaibhavi-chinchure/Employee-task-management-Backend.git
```

### Navigate to the Project

```bash
cd Employee-task-management-Backend
```

### Install Dependencies

```bash
npm install
```

### Configure Environment Variables

Create a `.env` file in the project root:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
```

## Running the Application

### Development Mode

```bash
npm run dev
```

### Production Mode

```bash
npm start
```

Server will run on:

```text
http://localhost:5000
```

## API Modules

### Authentication

* User Login
* User Registration
* JWT Token Validation

### Employee Management

* Create Employee
* Update Employee
* Delete Employee
* Get Employee Details

### Task Management

* Create Task
* Assign Task
* Update Task Status
* View Assigned Tasks

### Location Management

* Add Locations
* Update Locations
* Track Employee Locations

## Security Features

* Password Hashing using bcrypt
* JWT Authentication
* Protected Routes
* Environment Variable Protection
* Input Validation

## Error Handling

The application includes centralized error handling and API response validation to ensure consistent and secure responses.

## Future Enhancements

* Email Notifications
* Task Reminders
* Real-Time Updates with WebSockets
* Advanced Reporting
* Audit Logs
* Mobile Application Support

## Author

Vaibhavi Chinchure

## License

This project is intended for educational, demonstration, and organizational task management purposes.
