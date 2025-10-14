import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import dotenv from "dotenv";
import connectDB from "./server/config/db.js";
import contactRoutes from "./server/routes/contact.routes.js";
import userRoutes from "./server/routes/user.routes.js";

dotenv.config();
const app = express();

// connect to MongoDB
connectDB();

// middleware
app.use(cors());
app.use(bodyParser.json());

// assignment required message (screenshot this in browser: http://localhost:5000/)
app.get("/", (req, res) => {
  res.send("Message: Welcome to My Portfolio Application, Emily");
});

// API routes
app.use("/api/contacts", contactRoutes);
app.use("/api/users", userRoutes);

// start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
