import express from "express";
import fetch from "node-fetch";
import path from "path";
import { fileURLToPath } from "url";

const app = express();
const port = 3000;

// Middleware to parse JSON request bodies
app.use(express.json());
const API_KEY="12a566ac0fdd4361a1184bfa102b4ae5";
// dirname
const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

// Serve static files
app.use(express.static(path.join(dirname, "public")));

// GET
app.get("/imane", async (req, res) => {
  try {
    const response = await fetch("https://newsapi.org/v2");
    const data = await response.json();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: "Error fetching data" });
  }
});

// POST
app.post("/imane/add", async (req, res) => {
  try {
    const { name } = req.body;

    const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: name,
        body: "Created via Node.js",
        userId: 1
      })
    });

    const result = await response.json();
    res.json({ message: "POST created", result });
  } catch (err) {
    res.status(500).json({ error: "POST request failed" });
  }
});

// PUT — update a post
app.put("/imane/update/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { title, body } = req.body;

    const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, body, userId: 1 })
    });

    const result = await response.json();
    res.json({ message: "PUT updated", result });

  } catch (err) {
    res.status(500).json({ error: "PUT request failed" });
  }
});

// DELETE
app.delete("/imane/delete/:id", async (req, res) => {
  try {
    const { id } = req.params;

    await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`, {
      method: "DELETE"
    });

    res.json({ message: `Post ${id} deleted` });

  } catch (err) {
    res.status(500).json({ error: "DELETE request failed" });
  }
});

app.listen(port, async () => {
  console.log(`Server running at http://localhost:${port}`);

  try {
    const response = await fetch("https://newsapi.org/v2");
    const comments = await response.json();

    // Print first comment email
    console.log("First comment email:",comments);
    

  } catch (err) {
    console.error("Error fetching comments:", err);
  }
});
