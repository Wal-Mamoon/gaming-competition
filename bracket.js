// bracket.js

function generateBracket(players) {
  const shuffled = [...players].sort(() => Math.random() - 0.5);
  const bracket = [];

  for (let i = 0; i < shuffled.length; i += 2) {
    if (i + 1 < shuffled.length) {
      bracket.push([shuffled[i], shuffled[i + 1]]);
    } else {
      bracket.push([shuffled[i], "BYE"]);
    }
  }

  return bracket;
}

module.exports = { generateBracket };
