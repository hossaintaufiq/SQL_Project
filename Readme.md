Step 1: Project Setup

Create a project folder:

mkdir freelance-platform
cd freelance-platform


Initialize Node project:

npm init -y


Install dependencies:

npm install express mysql2 body-parser cors dotenv


express → web framework

mysql2 → MySQL client for Node

body-parser → parse JSON data

cors → allow frontend requests

dotenv → manage DB credentials securely

🔹 Step 2: Create Project Structure
freelance-platform/
│── server.js
│── .env
│── package.json
└── routes/
    └── users.js
    └── projects.js
    └── bids.js

🔹 Step 3: .env File (DB Config)

Create a .env file in root:

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=       # (your XAMPP MySQL password, often empty)
DB_NAME=freelance_platform
PORT=5000





//                                     frontend 
🔹 Step 1: Create React App

Open a new terminal outside the Node server folder:

npx create-react-app freelance-frontend
cd freelance-frontend


Install Axios (to make API requests):

npm install axios

🔹 Step 2: Basic Project Structure
freelance-frontend/
├─ src/
│  ├─ components/
│  │  ├─ AddUser.js
│  │  ├─ UserList.js
│  │  ├─ AddProject.js
│  │  └─ ProjectList.js
│  ├─ App.js
│  └─ index.js


//                       for extra design tailwind css and others 

Step 1: Install Tailwind CSS

Inside your React frontend folder (client):

npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p


This creates tailwind.config.js and postcss.config.js.

Step 2: Configure Tailwind

In tailwind.config.js:

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}


In src/index.css (replace everything with):

@tailwind base;
@tailwind components;
@tailwind utilities;