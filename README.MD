# ⚙️ Event Discovery Backend

A simple yet powerful **Node.js + Express + MongoDB** backend API for managing and serving event data to the **Event Discovery Frontend**.  
Supports CRUD operations and returns clean, structured JSON responses.

---

## 🚀 Features

### 📅 1. Event Management
- Full CRUD API for events:
  - ➕ Create new events  
  - 📖 Get all events  
  - 🔍 Get single event by ID  


Each event has:
```json
{
  "_id": "6742bfa96f9d7c37f849dc12",
  "title": "Tech Innovators Meetup",
  "description": "A meetup for tech enthusiasts.",
  "location": "Bangalore, India",
  "date": "2025-11-11T00:00:00.000Z",

}

🌍 2. RESTful API Endpoints
| Method   | Endpoint          | Description           |
| -------- | ----------------- | --------------------- |
| `GET`    | `/api/events`     | Get all events        |
| `GET`    | `/api/events/:id` | Get event by ID       |
| `POST`   | `/api/events`     | Create new event      |


🧱 3. Technologies Used

| Layer      | Tech                             |
| ---------- | -------------------------------- |
| Runtime    | Node.js                          |
| Framework  | Express                          |
| Database   | MongoDB (Mongoose ODM)           |
| CORS       | Enabled for frontend integration |
| Env Config | dotenv                           |
| Logger     | morgan (optional)                |


🗂️ Folder Structure

backend/
├── server.js             # Main entry point
├── .env                  # Environment variables
├── package.json
├── config/
│   └── db.js             # MongoDB connection logic
├── models/
│   └── Event.js          # Mongoose schema for events
├── routes/
│   └── eventRoutes.js    # All /api/events routes
└── controllers/
    └── eventController.js # Controller logic for CRUD


🔧 Installation & Setup
1️⃣ Clone repository
git clone  https://github.com/kushkrrish/slanup-test-backned.git


2️⃣ Install dependencies
npm install

3️⃣ Create .env file

Create a .env file in your backend root and add:

PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/eventdb

4️⃣ Start server
npm run dev