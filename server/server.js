import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import People from "./models/People.js";

const app = express();
const port = 5280;

app.use(express.json());
app.use(cors());

mongoose
  .connect("mongodb://127.0.0.1:27017/peopleDB")
  .then(() => {
    console.log("Connected to MongoDB");
  })
  .catch((err) => {
    console.error("Error connecting to MongoDB", err);
  });

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.get("/api/people", async (req, res) => {
  try {
    const people = await People.find();
    res.json(people);
  } catch (error) {
    res.status(500).json({ error: "Error fetching people" });
  }
});

app.post("/api/person", async (req, res) => {
  const { name, age } = req.body;
  const newPerson = new People({ name, age });
  try {
    const savedPerson = await newPerson.save();
    setTimeout(() => {
      res.status(201).json(savedPerson);
    }, 2000); // Simulate delay
  } catch (error) {
    res.status(500).json({ error: "Error saving person" });
  }
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
