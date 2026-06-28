import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
// import { ObjectID } from "mongoodb";

const app = express();
app.use(cors());
app.use(express.json());

// Connect to the database
mongoose.connect("mongodb://127.0.0.1:27017/DailyMoodTracker");

// Model used by the routes below
const Mood = mongoose.model("Mood", { mood: String, note: String, date: String });

// ==========================================
// 3. CREATE THE APIs (CRUD ROUTES)
// ==========================================

// --- 1. CREATE (POST) ---
// Route to add a new mood entry
app.post("/api/moods", async (req, res) => {
  try {
    const newMood = new Mood({
      mood: req.body.mood,
      note: req.body.note,
      date: req.body.date
    });
    const savedMood = await newMood.save();
    res.status(201).json(savedMood);
  } catch (error) {
    res.status(500).json({ error: "Failed to create mood entry" });
  }
});

// --- 2. READ (GET) ---
// Route to fetch all mood entries from the database
app.get("/api/moods", async (req, res) => {
  try {
    const allMoods = await Mood.find();
    res.status(200).json(allMoods);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch moods" });
  }
});

// --- 3. UPDATE (PUT) ---
// Route to update a specific mood entry by its database ID
app.put("/api/moods/:id", async (req, res) => {
  try {
    const updatedMood = await Mood.findByIdAndUpdate(
      req.params.id, 
      {
        mood: req.body.mood,
        note: req.body.note,
        date: req.body.date
      },
      { new: true } // This option returns the updated document instead of the old one
    );
    res.status(200).json(updatedMood);
  } catch (error) {
    res.status(500).json({ error: "Failed to update mood entry" });
  }
});

// --- 4. DELETE (DELETE) ---
// Route to delete a specific mood entry by its database ID
app.delete("/api/moods/:id", async (req, res) => {
  try {
    await Mood.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "Mood entry successfully deleted" });
  } catch (error) {
    res.status(500).json({ error: "Failed to delete mood entry" });
  }
});

// --- START SERVER ---
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server is running smoothly on port ${PORT}`);
});