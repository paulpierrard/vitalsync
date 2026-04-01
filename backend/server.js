const express = require("express");
const app = express();

app.get("/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date() });
});

app.get("/api/activities", (req, res) => {
  res.json([
    { id: 1, name: "Running" },
    { id: 2, name: "Pilates" }
  ]);
});

app.get("/api/new-endpoint", (req, res) => {
  res.json({ message: "Hello from new endpoint" });
});


app.listen(3000, () => console.log("VitalSync API on : 3000"));