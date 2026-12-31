# CareerTrack – Job Application Management System

## Project Overview

CareerTrack is a MERN stack web application designed to help job seekers manage and track their job applications in one place.

Users can add job applications, view application details, update application statuses, search and filter applications, sort records, and delete applications.

The application provides a simple dashboard to monitor job application progress.

## Features

- Dashboard displaying total applications.
- Application statistics for Applied, Interview, Selected, and Rejected.
- Add new job applications.
- View all saved applications.
- Update application status.
- Delete applications.
- Search applications by company name.
- Filter applications by status.
- Sort applications by date and company name.
- Form validation.
- Backend validation using Mongoose.
- MongoDB data persistence.
- Responsive user interface.

## Technologies Used

### Frontend
- React.js
- Vite
- JavaScript
- HTML5
- CSS3

### Backend
- Node.js
- Express.js
- REST API

### Database
- MongoDB Atlas
- Mongoose

### Development Tools
- Visual Studio Code
- Git and GitHub
- Code0 VS Code Extension

## Project Architecture

```text
CareerTrack/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── ApplicationForm.jsx
│   ├── package.json
│   └── README.md
│
├── server/
│   ├── models/
│   │   └── Application.js
│   ├── routes/
│   │   └── applicationRoutes.js
│   ├── index.js
│   ├── .env.example
│   └── package.json
│
├── .gitignore
└── README.md
```

## REST API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/applications | Retrieve all applications |
| POST | /api/applications | Add an application |
| PUT | /api/applications/:id | Update an application |
| DELETE | /api/applications/:id | Delete an application |

## Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB Atlas account
- Visual Studio Code

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd CareerTrack
```

### 2. Setup Backend

```bash
cd server
npm install
```

Create a `.env` file inside the server folder.

Add your MongoDB connection string:

```env
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

Start the backend:

```bash
node index.js
```

### 3. Setup Frontend

Open another terminal:

```bash
cd client
npm install
npm run dev
```

Open the local development URL displayed in the terminal, usually:

http://localhost:5173/

## Validation and Testing

The application was tested for:

- Adding and retrieving job applications.
- Updating application statuses.
- Deleting applications.
- Searching, filtering, and sorting records.
- Data persistence after refreshing the browser.
- Required-field validation.
- Invalid job type validation.
- Invalid application status validation.
- Invalid MongoDB ID handling.
- Missing required field handling.

## Code0 and AI-Assisted Development Experience

Code0 was used as a development assistance tool during the project.

### Code0 Activity 1 – Frontend Code Review

**Task:** Reviewed the CareerTrack React frontend.

**What Code0 helped with:** Identified implemented features, missing functionality, and possible improvements.

**Independent verification:** Reviewed the React components and manually tested adding, viewing, editing, and deleting applications.

**Outcome:** Identified areas for improvement, including search, filtering, validation, and data persistence.

AI assistance was used as a development aid. The generated suggestions were reviewed and functionality was independently tested.

## Future Enhancements

- User registration and login.
- Individual user profiles.
- Resume upload and management.
- Application reminders and notifications.
- Detailed application view.
- Pagination.
- Deployment to cloud hosting platforms.

## Project Status

Core application functionality and backend API testing have been completed locally. Deployment and further enhancements are planned.

## Author

Developed as a MERN Stack Take-Home Assessment for Frigga Cloud.
