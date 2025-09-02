function generateBracket(players) {
  const bracket = [];
  for (let i = 0; i < players.length; i += 2) {
    bracket.push([players[i], players[i + 1] || "BYE"]);
  }
  return bracket;
}

module.exports = { generateBracket };
