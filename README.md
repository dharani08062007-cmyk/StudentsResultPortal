# College Result Management Web Application

A full-stack application built with React, Node.js, Express, and MongoDB to manage and view college examination results.

## Features
- **Student Portal**: Look up results by Roll Number and Semester.
- **Result Card**: Beautifully designed student information card and marks table.
- **PDF Export**: Print or download results as PDF.
- **Admin API**: Securely add results via API.
- **Responsive**: Fully mobile-friendly design.

## Tech Stack
- **Frontend**: React, Vite, Tailwind CSS, Lucide Icons, Axios.
- **Backend**: Node.js, Express, Mongoose.
- **Database**: MongoDB.

## Getting Started

### Prerequisites
- Node.js installed
- MongoDB running locally or on Atlas

### Installation

1. **Clone the repository** (if applicable)
2. **Setup Backend**
   ```bash
   cd backend
   npm install
   ```
3. **Configure Environment**
   Create a `.env` file in the `backend` directory:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/college_results
   ADMIN_PASSWORD=admin123
   ```
4. **Seed Sample Data**
   ```bash
   node seed.js
   ```
5. **Start Backend**
   ```bash
   npm start
   ```

6. **Setup Frontend**
   ```bash
   cd ../frontend
   npm install
   npm run dev
   ```

## API Usage

### Search Result
`POST /api/results/search`
Body: `{ "rollNumber": "21CS001", "semester": "1" }`

### Add Result (Admin)
`POST /api/admin/add-result`
Auth: Password required in body.

## Project Structure
```
student_portal/
├── backend/            # Express Server
│   ├── models/         # Mongoose Schemas
│   ├── server.js       # Entry point
│   └── seed.js         # Sample data script
└── frontend/           # React App
    ├── src/
    │   ├── components/ # Reusable UI
    │   ├── pages/      # Main views
    │   └── api/        # Axios configuration
    └── tailwind.config.js
```
