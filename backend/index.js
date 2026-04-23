const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors({
  origin: "*"
}));
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

app.use("/api/users", require("./routes/userRoutes"));
app.use("/api/grievances", require("./routes/grievanceRoutes"));

app.listen(5000, () => console.log("Server running on port 5000"));