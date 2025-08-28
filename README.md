Script Arena 🚀
Welcome to Script Arena, a full-stack MERN application designed to be the ultimate platform for coders to learn, practice, and compete. It combines a LeetCode-style coding environment with a comprehensive Learning Management System (LMS), all powered by an intelligent AI assistant.

✨ Features
Interactive Landing Page: A modern, animated landing page with a background video and smooth scrolling.

Full Authentication: Secure user registration with email OTP verification and login system.

Guest Access: Users can explore the platform's features without creating an account.

LeetCode-Style Problems: A dedicated problems page with a two-pane layout, featuring a problem description on one side and an advanced Ace Code Editor on the other.

Real-Time Code Execution: Integrated with the Judge0 API to compile and run code against test cases in over 15 languages, providing instant feedback.

Google Cloud Skills Boost Clone: A complete LMS with structured learning paths, modules, and lessons.

Interactive Quizzes: Each lesson includes a quiz to test comprehension.

Coding Assessments: Lessons are linked directly to relevant coding problems.

AI-Powered Assistant: An integrated AI tutor powered by the Google Gemini API that can:

Provide conceptual hints.

Explain and debug user code.

Generate new test cases.

Dynamic Profile Page: A user profile that displays progress and statistics for logged-in users and a simple prompt for guests.

🛠️ Tech Stack
Frontend: React, React Router, Tailwind CSS (via CDN), Ace Editor

Backend: Node.js, Express.js

Database: MongoDB with Mongoose

Authentication: JWT (JSON Web Tokens), bcryptjs

Code Execution: Judge0 API

AI Features: Google Gemini API

Real-Time (Future): Socket.io

🏁 Getting Started
Follow these instructions to get a local copy of the project up and running.

Prerequisites
Node.js and npm installed

MongoDB installed locally or a MongoDB Atlas account

Credentials for Judge0 API and Google Gemini API

1. Clone the Repository
git clone https://github.com/your-username/script-arena.git
cd script-arena

2. Backend Setup
Navigate to the server directory and install the dependencies.

cd server
npm install

Create a .env file in the /server directory and add your credentials (see the .env section below).

3. Frontend Setup
Navigate to the client directory and install the dependencies.

cd ../client
npm install

4. Database Seeding
To populate your database with the initial set of coding questions, run the seed script from the /server directory. Make sure your backend server is not running when you do this.

# From the /server directory
npm run seed

5. Run the Application
You will need two terminals open.

In the first terminal (from /server):

npm run dev

In the second terminal (from /client):

npm start

The application should now be running at http://localhost:3000.

🔑 Environment Variables
Create a .env file in the /server directory and add the following variables:

PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
EMAIL_HOST=your_smtp_host
EMAIL_PORT=587
EMAIL_USER=your_smtp_user
EMAIL_PASS=your_smtp_password
JUDGE0_API_URL="https://judge0-ce.p.rapidapi.com"
X_RAPIDAPI_KEY="your_rapidapi_key"
X_RAPIDAPI_HOST="judge0-ce.p.rapidapi.com"
GEMINI_API_KEY="your_gemini_api_key"
