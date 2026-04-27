🛍️ MyShop - Microservices E-Commerce Website
A beautiful, responsive online shopping website built with React, Node.js, and Microservices Architecture.
✨ Features
📱 Responsive Design - Works perfectly on Mobile, Tablet and PC
🔍 Search Functionality - Find products instantly
🎨 Modern UI - Clean design like professional stores
🔐 User Login System
🛒 Product Listings
⚡ Fast & Lightweight
🛠️ Technologies Used
Frontend: React + Vite + CSS
Backend: Node.js + Express
Architecture: Microservices
Communication: Axios & API Gateway
🚀 How to Run the Project
You need to open 4 terminals and run them one by one:
1️⃣ Start User Service
bash
cd user-service
node server.js
Runs on Port 3001
2️⃣ Start Product Service
bash
cd product-service
node server.js
Runs on Port 3002
3️⃣ Start API Gateway
bash
cd api-gateway
node server.js
Runs on Port 3003
4️⃣ Start Frontend Website
bash
cd frontend
npm run dev
Open: http://localhost:5173
📂 Project Structure
plaintext
my-microservice-site/
├── user-service/       # Handles users & login
├── product-service/    # Manages all products
├── api-gateway/        # Routes requests
└── frontend/           # The beautiful website
    ├── src/
    │   ├── App.jsx
    │   └── App.css
    └── index.html
👤 Test Login Details
Email: phyline@test.com
Password: 123456
🎨 Design Highlights
Dark Navigation Bar with Search
Smooth Hover Effects
Grid Layout for Products
Professional Colors & Fonts
📝 Notes
Make sure all services are running before opening the website
If products don't show, check terminals for errors
Press CTRL + C to stop a service
Built with ❤️ by Phyline
Save this file and you are done! 😊👍
