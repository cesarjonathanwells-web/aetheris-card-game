const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;

// Serve static files from public directory
app.use(express.static(path.join(__dirname, 'public')));

// API endpoint to get all card data
app.get('/api/cards', (req, res) => {
  const cardsDir = path.join(__dirname, 'public', 'cards');
  const files = fs.readdirSync(cardsDir).filter(f => f.endsWith('.json'));
  const allCards = [];

  for (const file of files) {
    const data = JSON.parse(fs.readFileSync(path.join(cardsDir, file), 'utf8'));
    if (data.cards) {
      allCards.push(...data.cards);
    }
  }

  res.json({ total: allCards.length, cards: allCards });
});

app.listen(PORT, () => {
  console.log(`AETHERIS server running on port ${PORT}`);
});
