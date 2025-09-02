## Live Demo
https://hospitalappointmentproject.netlify.app/
# Doctor Appointment Booking React App

This React application allows users to browse a directory of doctors, view detailed profiles, and book appointments via a simple form.

---

## Project Structure

/src
/components
/Header
index.js
index.css
/Home
index.js
index.css
/DoctorProfile
index.js
index.css
/BookAppointment
index.js
index.css
/data
doctorsData.json
App.js
index.js

yaml
Copy
Edit

---

## Tools / Libraries Used

- **React** – For building UI components.
- **React Router DOM** – For routing between pages.
- **JavaScript (ES6+)** – Core programming language.
- **CSS Modules** (or regular CSS) – Component-level styling.
- **Git & GitHub** – Version control and repository management.

---

## Features

- **Home Page:** Displays a searchable list of doctors showing name, specialization, profile image, and availability status.
- **Doctor Profile Page:** Detailed doctor information including experience, education, contact details, and availability schedule.
- **Appointment Booking:** Form to collect patient’s name, email, and preferred date/time for appointment with confirmation on submission.
- **Component-based Architecture:** Each page and UI element is modular with its own JS and CSS files.
- **Doctors Data:** Stored in JSON (`doctorsData.json`) making it easy to update doctor information.

---

## Improvements with More Time

- Add backend integration to save and manage appointment bookings persistently.
- Implement authentication for patients and doctors.
- Add calendar integration for real-time scheduling.
- Enhance UI using frameworks like Tailwind CSS or Material-UI.
- Add form validation and error handling with libraries like Formik or React Hook Form.
- Implement notifications or email confirmations for booked appointments.
- Write unit and integration tests for components and workflows.

---

## Challenges Faced and Solutions

- **Managing State Across Pages:** Passing doctor data between the list, profile, and booking pages was tricky. Using React Router URL parameters and fetching from JSON data resolved this cleanly.
- **Form Handling:** Implementing a user-friendly appointment form with validation was challenging but accomplished using React’s controlled components and state hooks.
- **Styling Components:** Keeping CSS modular and consistent across components required careful folder and naming conventions.
- **Static Data Management:** Using JSON was straightforward for prototyping but highlighted the need for a backend in real applications.

---

## Running the Project Locally

1. Clone this repository:
   ```bash
   git clone https://github.com/your-username/your-repo-name.git
Navigate into the project folder:

cd your-repo-name
Install dependencies:


npm install
Start the development server:


npm start
Open http://localhost:3000 to view the app.


