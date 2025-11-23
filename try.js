import express from "express";
import fetch from "node-fetch";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const port = 3000;


app.use(express.json());
const API_KEY="12a566ac0fdd4361a1184bfa102b4ae5";

// Route to fetch news
app.get("/imane", async (req, res) => {
  try {
    const response = await fetch(
      `https://newsapi.org/v2/top-headlines?country=us&apiKey=${API_KEY}`
    );
    

    const data = await response.json();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: "Error fetching data" });
  }
});

// On server start
app.listen(port, async () => {
  console.log(`Server running at http://localhost:${port}`);

  try {
    const response = await fetch(
      `https://newsapi.org/v2/top-headlines?country=us&apiKey=${API_KEY}`
    );

    const comments = await response.json();
    console.log("News API Response:", comments);
  } catch (err) {
    console.error("Error fetching news:", err);
  }
});
