const jwt = require('jsonwebtoken');

const JWT_TAJNA = process.env.JWT_TAJNA || 'dermaglow_tajna';

// Proverava token koji stiže u zaglavlju: Authorization: Bearer <token>
function obaveznaPrijava(req, res, next) {
  const zaglavlje = req.headers.authorization;

  if (!zaglavlje || !zaglavlje.startsWith('Bearer ')) {
    return res.status(401).json({ poruka: 'Za ovu akciju je potrebna prijava' });
  }

  try {
    // u tokenu su id i uloga korisnika
    req.korisnik = jwt.verify(zaglavlje.slice(7), JWT_TAJNA);
    next();
  } catch (err) {
    res.status(401).json({ poruka: 'Token nije ispravan ili je istekao' });
  }
}

// Propušta samo korisnike sa nekom od navedenih uloga, npr. samoZa('admin')
function samoZa(...uloge) {
  return (req, res, next) => {
    if (!uloge.includes(req.korisnik.uloga)) {
      return res.status(403).json({ poruka: 'Nemate dozvolu za ovu akciju' });
    }
    next();
  };
}

module.exports = { obaveznaPrijava, samoZa, JWT_TAJNA };
