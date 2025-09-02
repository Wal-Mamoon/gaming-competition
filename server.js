const express = require("express");
const bodyParser = require("body-parser");
const app = express();
const port = 3000;

let players = [];
let bracket = [];

app.use(bodyParser.json());
app.use(express.static("public"));

// Register a player
app.post("/api/register", (req, res) => {
  const { gamertag } = req.body;
  if (gamertag && !players.includes(gamertag)) {
    players.push(gamertag);
  }
  res.json(players);
});

// Get all players
app.get("/api/players", (req, res) => {
  res.json(players);
});

// Generate bracket
app.get("/api/bracket", (req, res) => {
  let shuffled = [...players].sort(() => Math.random() - 0.5);
  bracket = [];
  for (let i = 0; i < shuffled.length; i += 2) {
    if (i + 1 < shuffled.length) {
      bracket.push([shuffled[i], shuffled[i + 1]]);
    } else {
      bracket.push([shuffled[i], "BYE"]);
    }
  }
  res.json(bracket);
});

// Reset tournament (but keep players)
app.post("/api/reset", (req, res) => {
  bracket = [];
  res.json({ success: true });
});

// Clear all players and reset tournament
app.post("/api/clear", (req, res) => {
  players = [];
  bracket = [];
  res.json({ success: true, message: "All players and tournament reset." });
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
