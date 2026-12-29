const express = require("express");
const cors = require("cors");
require("dotenv").config();

const { testConnection } = require("./database");

const app = express();

app.use(cors({
    origin: "http://127.0.0.1:5500"
}));

app.use(express.json());

app.get("/", (req, res) => {
    res.send("Sweet Mart Backend is Running!");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, async () => {
    console.log(`Server running on port ${PORT}`);
    await testConnection();
});