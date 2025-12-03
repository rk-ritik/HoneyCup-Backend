// importing the express module
const express = require("express");
const { default: mongoose } = require("mongoose");
const cors = require("cors");
const route = require("./route");

// creating an instance of express
const app = express();

app.use(cors());
// middleware to parse JSON request bodies
app.use(express.json());

app.use("/api/v1/products", route);

// start the server and listen on port 9065
app.listen(9065, () => {
  console.log("Server is running on http://localhost:9065");
});

// Database connection
const MONGO_URL = "mongodb+srv://viratritik010_db_user:r9iVOfZ6PsFqn5EN@cluster0.houoj1t.mongodb.net/?appName=Cluster0";

mongoose.connect(MONGO_URL)
        .then(() => console.log("MongoDB Connected"))
        
        .catch(err => console.log(err));