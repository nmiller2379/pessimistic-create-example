import mongoose from "mongoose";
const { Schema } = mongoose;

const peopleSchema = new Schema({
  name: String,
  age: Number,
});

export default mongoose.model("People", peopleSchema);
