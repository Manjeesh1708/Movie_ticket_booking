# Movie Ticket Booking System

A full-stack movie ticket booking application built with the MERN stack (MongoDB, Express.js, React, Node.js). This platform allows users to browse movies, select theaters/cities, choose seats, and book tickets, while providing an administrative dashboard for managing the platform's content.

## 🚀 Features

### For Users
- **Authentication**: Secure user registration and login using JWT.
- **Movie Browsing**: Explore current and upcoming movies.
- **City & Theater Selection**: Filter movies and shows based on location and preferred theaters.
- **Seat Selection**: Interactive seat map for choosing preferred seating.
- **Booking Flow**: Seamless booking experience with simulated payment integration.
- **Booking History**: Track and view past ticket purchases.
- **Responsive Design**: Modern UI built with Tailwind CSS that works on all devices.

### For Administrators
- **Admin Login**: Separate secure access for administrators.
- **Dashboard**: Overview of platform activities.
- **Content Management**:
  - Add, edit, and delete movies.
  - Manage cities and theaters.
  - Schedule and manage movie shows.
- **Booking Overview**: Monitor bookings made on the platform.

## 🛠️ Tech Stack

### Frontend
- **React 19**: Modern UI library.
- **Vite**: Ultra-fast frontend build tool.
- **Tailwind CSS**: Utility-first CSS framework for styling.
- **React Router Dom**: For client-side routing.
- **Lucide React**: Beautiful & consistent icon set.
- **Axios**: For making API requests to the backend.

### Backend
- **Node.js & Express.js**: Server-side runtime and framework.
- **MongoDB & Mongoose**: NoSQL database and ODM.
- **JSON Web Token (JWT)**: Secure authentication.
- **BcryptJS**: Password hashing for security.
- **Dotenv**: Environment variable management.

## 📦 Project Structure

```text
movie-ticket-booking/
├── backend/                # Node.js Express server
│   ├── models/             # Database schemas
│   ├── routes/             # API endpoints
│   ├── controllers/        # Business logic
│   ├── middleware/         # Auth & security middleware
│   └── index.js            # Entry point
└── frontend/               # React Vite application
    ├── src/
    │   ├── components/     # Reusable UI components
    │   ├── pages/          # Application views/screens
    │   ├── context/        # State management
    │   └── App.jsx         # Main application component
```

## ⚙️ Setup and Installation

### Prerequisites
- Node.js (v18+)
- MongoDB (Local or Atlas)
- npm or yarn

### Backend Setup
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file and add your configurations:
   ```env
   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_secret_key
   ```
4. Start the server:
   ```bash
   npm start
   ```

### Frontend Setup
1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file:
   ```env
   VITE_API_URL=http://localhost:5000/api
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```

## 📄 License
This project is licensed under the ISC License.
