const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(express.static(path.join(__dirname)));

app.get('/api/translate', async (req, res) => {
  const text = req.query.q;
  if (!text) return res.status(400).json({ error: 'Missing query parameter: q' });

  try {
    const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=en|es`;
    const response = await fetch(url);
    if (!response.ok) throw new Error('MyMemory API error');

    const data = await response.json();
    if (data.responseStatus !== 200) throw new Error(data.responseDetails || 'Translation failed');

    res.json({ translation: data.responseData.translatedText });
  } catch (err) {
    res.status(500).json({ error: err.message || 'Translation failed' });
  }
});

app.listen(PORT, () => {
  console.log(`Translator running at http://localhost:${PORT}`);
});
