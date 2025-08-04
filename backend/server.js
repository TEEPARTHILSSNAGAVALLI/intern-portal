const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

app.use(cors());

// Dummy intern data
const internData = {
  name: "Nagavalli Teeparthi",
  referralCode: "nagavalli2025",
  totalDonations: 1500
};

// API route for intern
app.get("/api/intern", (req, res) => {
  res.json(internData);
});

// ✅ NEW: Dummy users route (so frontend dashboard works)
app.get("/api/users", (req, res) => {
  res.json([
    { name: 'Nagavalli Teeparthi', referralCode: 'nagavalli2025', totalDonations: 1500 }
  ]);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
