const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));

function loeAndmed() {
  const tekst = fs.readFileSync(path.join(__dirname, 'data', 'cvData.json'), 'utf8');
  return JSON.parse(tekst);
}

app.get('/', (req, res) => {
  const cv = loeAndmed();
  res.render('index', { cv });  
});

app.listen(PORT, () => {
  console.log(`Server töötab: http://localhost:${PORT}`);
});