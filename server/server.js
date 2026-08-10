const express = require("express");
const mongoose = require("mongoose");

const app = express();

// db connection 

mongoose
  .connect("mongodb://mongodb:27017/dockerdb")
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.log(err));




app.get("/", (req, res) => {
  res.send("Node Docker App Running");
});



app.listen(5000, () => {
  console.log("Server running on port 5000");
});