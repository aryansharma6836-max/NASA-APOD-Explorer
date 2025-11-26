const express = require("express");
const axios = require("axios");
require("dotenv").config();
const cors = require("cors");

const app = express();
app.use(cors());

const PORT = 5000;

// ----------------------
// SIMPLE CACHE
// ----------------------
let cache = {
  data: null,
  timestamp: null,
  date: null // store the date for which data is cached
};

const CACHE_EXPIRY = 60 * 60 * 1000; // 1 hour

app.get("/api/apod", async (req, res) => {
  try {
    const requestedDate = req.query.date || null; // optional ?date=YYYY-MM-DD
    const now = Date.now();

    // ----------------------
    // CHECK CACHE
    // ----------------------
    if (
      cache.data &&
      cache.timestamp &&
      now - cache.timestamp < CACHE_EXPIRY &&
      cache.date === requestedDate
    ) {
      console.log("Serving from cache");
      return res.json(cache.data);
    }

    // ----------------------
    // BUILD NASA API URL
    // ----------------------
    let nasaURL = `https://api.nasa.gov/planetary/apod?api_key=${process.env.NASA_API_KEY}`;
    if (requestedDate) {
      nasaURL += `&date=${requestedDate}`;
    }

    // ----------------------
    // FETCH FROM NASA API
    // ----------------------
    const response = await axios.get(nasaURL);

    // ----------------------
    // UPDATE CACHE
    // ----------------------
    cache.data = response.data;
    cache.timestamp = now;
    cache.date = requestedDate;

    console.log("Fetched from NASA API for date:", requestedDate || "today");

    res.json(response.data);
  } catch (error) {
    console.log(error.response?.data || error.message);
    res.status(500).json({ error: "NASA API failed" });
  }
});

app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});
