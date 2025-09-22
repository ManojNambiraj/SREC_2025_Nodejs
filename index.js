const express = require("express");
const app = express();
const cors = require("cors");
const dotenv = require("dotenv");
const db = require("./config/db")
const userRouter = require("./router/userRouter")

app.use(express.json());
app.use(
  cors({
    origin: "*",
  })
);

db("mongodb+srv://admin:123@cluster0.cpybg.mongodb.net/demo")

app.use("/", userRouter)

app.listen(3000, () => {
  console.log("Server running in 3000");
});
