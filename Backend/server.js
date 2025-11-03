import express from "express";
import cors from "cors";
import connectDB from "./db.js";
import Product from "./models/Product.js";

const app = express();
app.use(cors());
app.use(express.json());
connectDB();

app.get("/products", async (req, res) => {
  const { search, startDate, endDate, sort, page = 1, limit = 5 } = req.query;

  let query = {};

  if (search) {
    query.name = { $regex: search, $options: "i" };
  }

  if (startDate && endDate) {
    query.date = {
      $gte: new Date(startDate),
      $lte: new Date(endDate)
    };
  }

  const sortOption =
    sort === "price" ? { price: 1 } : { date: -1 };

  const products = await Product.find(query)
    .sort(sortOption)
    .skip((page - 1) * limit)
    .limit(Number(limit));

  const total = await Product.countDocuments(query);

  res.json({ data: products, total });
});

app.listen(5000, () => console.log("Server running on port 5000"));
