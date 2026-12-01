# 🏠 StayNest

StayNest is a full-stack property rental web application where users can explore available homes, view property details, register their own properties, manage listings, and save their favorite stays.

The project was built to practice and demonstrate full-stack web development using **React, Node.js, Express.js, MongoDB, Mongoose, and JavaScript**.

## 🚀 Live Demo
🔗 https://staynest-world.vercel.app/

## 🚀 Features

* 🔐 User registration and login
* 🏠 Browse available properties
* 🔎 View detailed property information
* ➕ Add new property listings
* ✏️ Edit property listings
* 🗑️ Delete property listings
* ❤️ Add properties to favorites
* 📷 Upload property images
* 📱 Responsive user interface
* 🔒 Session-based authentication
* 💾 MongoDB database integration
* ⚡ React frontend (Vite + React Router)
* 🛡️ Form validation and error handling

## 🛠️ Tech Stack

### Frontend

* HTML5
* CSS3
* JavaScript
* React
* React Router
* Vite
* Tailwind CSS

### Backend

* Node.js
* Express.js
* Mongoose

### Database

* MongoDB

### Other Tools & Libraries

* Multer
* Express Session
* Connect MongoDB Session
* dotenv
* Git
* GitHub


## 📁 Project Structure

```text
client/                 React frontend
  index.html
  src/
    main.jsx            starts React
    App.jsx             all page URLs (routes)
    api.js              sends requests to the backend
    components/         Navbar, HomeCard, buttons, error box
    pages/              one file for each page
controllers/            backend logic (sends JSON)
routes/                 backend URLs (all start with /api)
models/  middleware/  config/  utils/
public/output.css       compiled Tailwind styles
app.js                  Express server
api/index.js            used only by Vercel
vercel.json             Vercel settings
```

## ⚙️ Installation

You need Node.js 22.12 or newer, a MongoDB database and a Cloudinary account.

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Copy `.env.example` to a new file named `.env` and fill it in:

```env
MONGODB_URI=your_mongodb_connection_string
SESSION_SECRET=any_long_random_text
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

Do not upload your real `.env` file to GitHub.

### 3. Run the project

```bash
npm run build
npm start
```

Then open http://localhost:3004

### Development mode (auto refresh)

```bash
npm run dev
```

Then open http://localhost:5173 (React). The backend runs on port 3004.

If you add new Tailwind classes, run `npm run tailwind` to update `public/output.css`.

## 🌐 Deployment

### Vercel

1. Push this project to a GitHub repository.
2. Import the repository in Vercel (or use your existing project).
3. Add the five environment variables above in the project settings.
4. Deploy. `vercel.json` already contains the build settings.
5. In MongoDB Atlas, Network Access must allow Vercel (for testing: `0.0.0.0/0`).

### Render

1. Create a new Web Service from your GitHub repository.
2. Build command: `npm install && npm run build`
3. Start command: `npm start`
4. Add the five environment variables, plus `PORT` = `3004`.

## 🎯 Learning Objectives

This project helped me strengthen my understanding of:

* Node.js
* Express.js
* MongoDB
* Mongoose
* RESTful routing
* MVC architecture
* Authentication
* Sessions
* File uploads
* CRUD operations
* React components, state and routing
* Middleware
* Form handling
* Git and GitHub

## 🔮 Future Improvements

* Online booking system
* Payment integration
* Advanced property search
* Location-based search
* Reviews and ratings
* Google Maps integration
* Admin dashboard
* Email notifications
* Improved image optimization

## 👨‍💻 Author

**Ashish Mutkule**

BCA Computer Science | MCA

### Connect with me

* GitHub: https://github.com/Ashmk04
* LinkedIn: https://www.linkedin.com/in/ashish-mutkule

---

