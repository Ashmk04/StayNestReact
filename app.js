require("dotenv").config()
const path = require("path");
const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);

const express = require("express");
const session = require("express-session")
const { default: mongoose } = require("mongoose");
const mongoDBstore = require("connect-mongodb-session")(session)

const authRouter = require("./routes/authRouter")
const storeRouter = require("./routes/storeRouter");
const hostRouter = require("./routes/hostRouter");
const controller = require('./controllers/errorController')
const User = require("./models/user");

const app = express()

const store = mongoDBstore({
    uri: process.env.MONGODB_URI,
    collection: "sessions"
})

app.use(express.static("public"))
// React app created by "npm run build"
app.use(express.static("dist"))

app.use(express.urlencoded({ extended: true }));


app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    store
}))

app.use((req, res, next) =>{
    req.isLoggedin = req.session.isLoggedin || false
    res.locals.isLoggedin = req.isLoggedin
    next()
})

app.use(async (req, res, next) => {
    try {
        req.user = null

        if (req.session.userId) {
            req.user = await User.findById(req.session.userId)
                .select("-password")
                .lean()
        }

        res.locals.user = req.user
        next()
    } catch (error) {
        next(error)
    }
});

app.use((req, res, next)=>{
    console.log(req.url, req.method)
    next()
})

// the React navbar uses this to know who is logged in
app.get("/api/me", (req, res) => {
    res.json({ isLoggedin: req.isLoggedin, user: req.user })
})

// all backend routes start with /api
app.use("/api", authRouter)
app.use("/api", storeRouter)
app.use("/api", hostRouter)

app.use("/api", controller.error404)

// every other URL opens the React app, and React Router shows the correct page
app.use((req, res) => {
    res.sendFile(path.join(__dirname, "dist", "index.html"))
})

const PORT = 3004;

mongoose.connect(process.env.MONGODB_URI)
    .then(()=>{
        console.log("connected to MongoDB")
        // Vercel runs the app itself, so listen only on a normal server
        if(!process.env.VERCEL){
            app.listen(PORT, ()=>{
                console.log(`http://localhost:${PORT}`)
            })
        }
    }).catch(error =>{
        console.log("error while connecting to MongoDB", error)
    })

module.exports = app
