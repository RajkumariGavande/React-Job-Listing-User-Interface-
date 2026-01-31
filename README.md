# Job Listing UI

A simple and responsive Job Listing application built using **React (Vite)** with **static mock data**.  
This project demonstrates frontend fundamentals such as component-based architecture, state management, filtering, and basic UI/UX.

---

## Features

- Display job listings using mock data
- Search jobs by title
- Filter jobs by location
- Filter jobs by job type (Internship / Full-time)
- Sort jobs alphabetically by title
- Highlight searched keyword in job title
- Responsive layout (mobile-friendly)

---

## 🛠️ Tech Stack

- React (Vite)
- JavaScript (ES6+)
- CSS

---

## 📂 Project Structure
src/
├── components/
│ ├── JobCard.jsx
│ ├── Filters.jsx
├── data/
│ └── jobs.js
├── App.jsx
├── main.jsx
└── App.css

---

##  Setup & Run Instructions

### Prerequisites
- Node.js (v16+ recommended)
- npm

### Steps to Run Locally

```bash
# Clone the repository
git clone https://github.com/USERNAME/job-listing-ui.git

# Go to project directory
cd job-listing-ui

# Install dependencies
npm install

# Start development server
npm run dev

#open browser and visit
http://localhost:5173

# Assumptions

Job data is static and stored locally as mock data.

No backend or API integration is required.

Filtering and searching are performed entirely on the frontend.

#Improvements (With More Time)

Add pagination for large job lists

Add job details page

Persist filters in URL

Improve UI using Tailwind CSS or Material UI

Add unit tests

Replace mock data with real API integration
