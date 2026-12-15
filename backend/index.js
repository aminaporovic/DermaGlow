const express = require('express');
const cors = require('cors');
const { sequelize } = require('./models');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// zahtev ka adresi koja ne postoji
app.use((req, res) => {
  res.status(404).json({ poruka: 'Ruta nije pronađena' });
});

// ovde stižu sve greške koje se dogode tokom obrade zahteva
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ poruka: 'Greška na serveru' });
});

sequelize
  .authenticate()
  .then(() => {
    app.listen(PORT, () => {
      console.log('DermaGlow API je pokrenut na portu ' + PORT);
    });
  })
  .catch((err) => {
    console.error('Nije uspelo povezivanje sa bazom: ' + err.message);
  });
