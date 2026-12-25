# MERN Stack Job Portal

A full-stack Job Portal web application built using the MERN stack (MongoDB, Express.js, React.js, and Node.js). It connects job seekers with recruiters and makes the job application process easier.

## 🚀 Features

- User Registration and Login
- Secure Authentication using JWT
- Separate Student and Recruiter Roles
- Recruiter Company Management
- Post and Manage Job Listings
- Search and Browse Available Jobs
- Apply for Jobs
- Track Application Status
- Upload Profile Photos and Resumes

## 🛠️ Tech Stack

**Frontend**
- React.js
- Vite
- Tailwind CSS
- Redux Toolkit
- React Router DOM
- Axios

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- Bcrypt.js
- Multer
- Cloudinary

## 📁 Project Structure

```text
Job-Portal/
│
├── Backend/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   └── index.js
│
├── Frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── .gitignore
├── package.json
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/ashishmaurya2002/Job-Portal-.git
cd Job-Portal-
```

### 2. Install Backend Dependencies

```bash
cd Backend
npm install
```

### 3. Configure Environment Variables

Create a `.env` file inside the Backend folder and add the environment variables required by your backend code.

Example:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

Add any additional Cloudinary or other credentials required by your application.

### 4. Start Backend

```bash
npm run dev
```

### 5. Install Frontend Dependencies

Open another terminal:

```bash
cd Frontend
npm install
```

### 6. Start Frontend

```bash
npm run dev
```

## 🔐 Security

- Environment variables are excluded from Git.
- Passwords are hashed before storage.
- JWT is used for authentication.

## 👨‍💻 Developer

**Ashish Kumar Maurya**

GitHub: [ashishmaurya2002](https://github.com/ashishmaurya2002)

---

⭐ If you find this project useful, consider giving it a star!
