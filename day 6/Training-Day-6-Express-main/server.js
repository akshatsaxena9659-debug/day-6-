require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
    res.send("Hello World!");
});
// when someone visits the home page ("/"), send back a message
app.get("/api/data", (req, res) => {
    res.send({
        "name": "redwood"
    });
});
//when someone visists the home page ("/"), send back a message
app.get("/api/userData",(req,res)=>{
    res.send({
        "name": "aditya"
    });
});

// For routes in API
const woodRoutes = require('./routes/woods');
app.use('/api/woods', woodRoutes);

const userRoutes = require('./routes/user');
app.use('/api/user', userRoutes);

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("Connected to MongoDB successfully");
    })
    .catch((err) => {
        console.error("Failed to connect to MongoDB", err);
    });

//start listening on port 5000.
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
