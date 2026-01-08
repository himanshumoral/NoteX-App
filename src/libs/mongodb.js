// src/libs/mongodb.js
import mongoose from "mongoose";

const connectMongoDB = async () => {
  try {
    await mongoose.connect("mongodb+srv://notesuser:Notesuser9027@noteapp.pkjy23k.mongodb.net/?appName=Noteapp");
    console.log("Connected to MongoDB");
  } catch (error) {
    console.log("Error connecting to MongoDB: ", error);
  }
};

export default connectMongoDB;