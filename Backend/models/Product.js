import mongoose from "mongoose";

const ProductSchema = new mongoose.Schema({
  name: String,
  category: String,
  price: Number,
  date: Date   // ✅ your own date field
});

export default mongoose.model("Product", ProductSchema);
