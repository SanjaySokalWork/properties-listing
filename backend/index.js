const express = require("express");
const connect = require("./db/connection");
const userRoutes = require("./routes/User");
const propertiesRoutes = require("./routes/Properties");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();

app.use(cors());
app.use(bodyParser.json());

app.get("/", (req, res) => {
    res.send("Hello World");
})

app.use("/api/user", userRoutes);
app.use("/api/properties", propertiesRoutes);

app.listen(5000, () => {
    console.log("backend is running on port 5000")
    connect()
})
