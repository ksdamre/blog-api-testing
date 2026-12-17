const express = require("express");
const app = express();

require("dotenv").config();

const PORT = process.env.PORT || 3000;

// middleware
app.use(express.json());

// Import route
const blog = require("./routes/blog")

//mount
app.use("/api/v1",blog)

//start the server
app.listen(PORT,() => {
    console.log(`App is start at port Number ${PORT}`)
})

// default action
app.get("/",(req,res) => {
    res.send("<h1>This is our Home page</h1>");
})

// connect database
const connectWithD = require("./config/database")
connectWithD();