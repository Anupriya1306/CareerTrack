# CareerTrack – Job Application Management System

## Project Overview

CareerTrack is a MERN stack web application designed to help job seekers manage and track their job applications in one place.

It provides a centralized dashboard to monitor application progress, organize job opportunities, track interview stages, and manage application records efficiently.

## Live Demo

- **Live Application:** https://career-track-virid.vercel.app/
- **GitHub Repository:** https://github.com/Anupriya1306/CareerTrack
- **Backend API:** https://careertrack-tv7a.onrender.com/api/applications

## Screenshots

### 1. Dashboard and Analytics
![CareerTrack Dashboard](screenshots/dashboard.png)

### 2. My Applications
![My Applications](screenshots/applications.png)

### 3. Kanban Board
![Kanban Board](screenshots/kanban.png)

### 4. Dark Mode and Notifications
![Dark Mode and Notifications](screenshots/dark-mode-notifications.png)

## Features

### Dashboard
- Total job application statistics.
- Interview, Selected, and Rejected counts.
- Recent application overview.
- Analytics dashboard with charts.
- Application status visualization.
- Monthly application statistics.

### Application Management
- Add new job applications.
- View saved application details.
- Update application status.
- Delete applications.
- Search by company name.
- Filter by application status.
- Sort by date and company name.
- Form validation and error handling.

### Kanban Board
- Four application stages: Applied, Interview, Selected, and Rejected.
- Drag-and-drop application cards.
- Automatic status updates.
- Application details popup.

### Additional Features
- Dark Mode and Light Mode.
- Saved theme preference.
- In-app notification system.
- Unread notification count.
- Mark all notifications as read.
- Clear notification history.
- Notifications for adding, updating, and deleting applications.
- Responsive user interface.

## Technologies Used

### Frontend
- React.js
- Vite
- JavaScript
- HTML5
- CSS3
- Recharts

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

### Deployment
- Vercel – Frontend Hosting
- Render – Backend Hosting
- MongoDB Atlas – Cloud Database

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
│   │   ├── ApplicationForm.jsx
│   │   ├── Analytics.jsx
│   │   └── Kanban.jsx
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
├── screenshots/
│   ├── dashboard.png
│   ├── applications.png
│   ├── kanban.png
│   └── dark-mode-notifications.png
│
├── .gitignore
└── README.md
```

## REST API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/applications` | Retrieve all applications |
| POST | `/api/applications` | Add a new application |
| PUT | `/api/applications/:id` | Update an application |
| DELETE | `/api/applications/:id` | Delete an application |

## Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB Atlas account
- Visual Studio Code
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/Anupriya1306/CareerTrack.git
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
npm start
```

### 3. Setup Frontend

Open another terminal:

```bash
cd client
npm install
```

Create a `.env` file inside the client folder:

```env
VITE_API_URL=http://localhost:5000/api/applications
```

Start the frontend:

```bash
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
- Drag-and-drop functionality in the Kanban board.
- Data persistence after refreshing the browser.
- Required-field validation.
- Invalid job type and application status handling.
- Invalid MongoDB ID handling.
- Missing required field handling.
- Live frontend and backend connectivity.
- CRUD operations using the deployed application.
- Dark Mode preference persistence.
- Notification creation and persistence.

## Code0 and AI-Assisted Development Experience

## AI Development Experience – Code0

Code0 was used as an AI development assistant to review the CareerTrack application. Its suggestions were independently checked against the actual implementation.

### Activity 1 – Frontend Code Review
- Reviewed the React frontend.
- Identified implemented features and possible improvements.
- Independently tested application operations.
- Outcome: Identified areas for improving usability and functionality.

### Activity 2 – Backend API and Security Review
- Reviewed Express routes, Mongoose schema and server configuration.
- Examined CRUD operations, validation and error handling.
- Identified possible improvements in CORS, authentication, pagination and request validation.
- Outcome: Better understanding of backend security and scalability.

### Activity 3 – React Frontend and Accessibility Review
- Reviewed React component structure, state management, accessibility and responsive design.
- Examined possible React key issues and performance improvements.
- Independently compared suggestions with the current implementation and identified outdated findings.
- Outcome: Improved understanding of accessibility and critical evaluation of AI-generated suggestions.

**AI Development Approach:** Code0 was used for code reviews and recommendations. Suggestions were independently verified before considering any changes.

## Future Enhancements

- User registration and authentication.
- Individual user profiles.
- Resume upload and management.
- Email and push notification reminders.
- Pagination for large application records.

## Project Status

The core application functionality has been implemented and tested.

The React frontend is deployed on Vercel, the Express backend is deployed on Render, and MongoDB Atlas is used for cloud data storage.

The live application has been tested for creating, updating, deleting, and retrieving job applications.

## Author

Developed as a MERN Stack Take-Home Assessment for Frigga Cloud.