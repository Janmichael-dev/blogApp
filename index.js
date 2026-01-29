const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI);
mongoose.connection.once("open", () =>
  console.log("MongoDB Connected")
);

app.use("/writers", require("./routes/writerRoutes"));
app.use("/scripts", require("./routes/scriptRoutes"));
app.use("/comments", require("./routes/commentRoutes"));

app.listen(4000, () => console.log("Server running on port 4000"));
