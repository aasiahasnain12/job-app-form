import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log(err));

// Schema + Model (same file)
const JobApplicationSchema = new mongoose.Schema(
  {
    name: String,
    email: String,
    skills: String,
    experience: Number,
    resume: String,
  },
  { timestamps: true }
);


const JobApplication = mongoose.model(
  "JobApplication",
  JobApplicationSchema
);

// Route
app.post("/apply-job", async (req, res) => {
  try {
    await JobApplication.create(req.body);
    res.send("Application submitted successfully");
  } catch (error) {
    console.error(error);
    res.status(500).send("Server error");
  }
});

app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});
