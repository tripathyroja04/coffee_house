const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const routes = require("./routes/AllRoutes");
const cors = require("cors");

dotenv.config();

connectDB();
const app = express();
app.use(express.json());
app.use(cors());

app.use("/api", routes);
app.get("/", (req, res) => {
  res.send("API is running...");
});

app.listen(process.env.PORT, () => {
  console.log(`App is running on port ${process.env.PORT}`);
});
