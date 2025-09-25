# Online Code Editor

An **Online Code Editor** platform with **user authentication, email verification, and secure user management**. Built with **React (Frontend)**, **Node.js + Express (Backend)**, and **MongoDB Atlas**. Includes features like OTP verification, password reset, and JWT-based authentication.

---

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Backend Setup](#backend-setup)
- [Frontend Setup](#frontend-setup)
- [API Endpoints](#api-endpoints)
- [Environment Variables](#environment-variables)
- [Usage](#usage)
- [License](#license)

---

## Features

- User registration with email verification (OTP)
- Login with JWT authentication
- Password reset and forgot password via OTP
- Resend OTP functionality
- Role-based authorization (User / Admin)
- Logout and token refresh mechanism
- Fully responsive UI with React + Tailwind CSS

---

## Tech Stack

| Layer          | Technology                         |
|----------------|----------------------------------=-|
| Frontend       | React, React Router, Tailwind CSS  |
| Backend        | Node.js, Express.js                |
| Database       | MongoDB Atlas                      |
| Authentication | JWT, Cookie-based Auth             |
| Email          | Nodemailer                         |

---

## Project Structure
```
online-code-editor/
│
├─ server/
│ ├─ controllers/
│ │ ├─ user.controllers.js
│ │ └─ user.auth.controllers.js
│ ├─ middlewares/
│ │ ├─ authorization.js
│ │ ├─ admin.middleware.js
│ │ └─ globalErrorHandler.js
│ ├─ models/
│ │ └─ user.model.js
│ ├─ routes/
│ │ ├─ user.routes.js
│ │ └─ admin.routes.js
│ ├─ services/
│ │ ├─ auth.service.js
│ │ └─ user.auth.js
│ ├─ utils/
│ │ └─ sendResponse.js
│ ├─ config/
│ │ ├─ config.js
│ │ └─ mail.config.js
│ └─ app.js
│
├─ client/
│ ├─ src/
│ │ ├─ pages/
│ │ │ ├─ Register.jsx
│ │ │ ├─ Login.jsx
│ │ │ └─ VerifyUser.jsx
│ │ └─ App.jsx
│ └─ package.json
│
└─ README.md
```
---

## Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file with the following variables:

```ini
PORT=8000
MONGO_URI=<your_mongodb_atlas_connection_string>
JWT_SECRET=<your_jwt_secret>
CLIENT_URL=http://localhost:5173
EMAIL=<your_email>
EMAIL_PASS=<email_password>
PHASE=development
```
```bash

# Run backend server:

npm run dev

# Frontend Setup

cd frontend
npm install
npm run dev

```
Frontend runs on `http://localhost:5173` (default Vite port).

## API Endpoints

#### User Routes
| Method |	Route                    	| Description                               |
|--------|------------------------------|-------------------------------------------|
| POST	 | `/api/v1/users/register `     |	Register a new user         |
| POST	 | `/api/v1/users/login` | 	Login user                          |
| POST	 | `/api/v1/users/verify-email` |	Verify email with OTP       |
| POST	 | `/api/v1/users/resendmail	 `| Resend OTP                  |
| POST	 | `/api/v1/users/forgot-password `|	Forgot password         |
| PATCH	 |` /api/v1/users/reset-password` |	Reset password via OTP  |
| POST	 | `/api/v1/users/logout`	 | Logout user                     |
| POST	 | `/api/v1/users/refresh `|	Refresh JWT access token        |

#### Admin Routes
|Method |	Route             | 	Description                       | 
|-------|---------------------|---------------------------------------|
|GET    | `/api/v1/admin/users` |	Get all registered users (admin only) |
 
### Environment Variables
| Variable   |	Description                                    |
|------------|-------------------------------------------------|
| PORT       | Backend server port                             |
| MONGO_URI  | MongoDB Atlas connection string                 |
| JWT_SECRET | Secret key for JWT tokens                       |
| CLIENT_URL | Frontend URL for CORS                           |
| EMAIL      | Email used for sending OTP and notifications    |
| EMAIL_PASS | Email password or app password for nodemailer   |
| PHASE      | Environment (development / production)          |

## Usage

- Register a new user → receive OTP via email

- Verify user email → login → start coding

- Forgot password → reset via OTP

- Admin can view all users if logged in

## License
This project is MIT Licensed.
You can freely use, modify, and distribute this code for personal and commercial projects.


```vbnet 

I can also make a more visually appealing version with **screenshots, badges, and API examples if you want, so it looks like a professional GitHub project page. 

```

