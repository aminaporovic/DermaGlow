const bcrypt = require('bcryptjs');

// Redni broj u nizu (počinje od 1) je ujedno i id u bazi.
const korisnici = [
  { ime: 'Sara Ilić', email: 'admin@dermaglow.rs', lozinka: 'admin123', uloga: 'admin' },
  { ime: 'dr Jelena Marković', email: 'jelena@dermaglow.rs', lozinka: 'strucnjak123', uloga: 'strucnjak' },
  { ime: 'dr Ivan Kostić', email: 'ivan@dermaglow.rs', lozinka: 'strucnjak123', uloga: 'strucnjak' },
  { ime: 'Ana Petrović', email: 'ana@gmail.com', lozinka: 'kupac123', uloga: 'kupac' },
  { ime: 'Marko Nikolić', email: 'marko@gmail.com', lozinka: 'kupac123', uloga: 'kupac' }
];

const proizvodi = [
  {
    naziv: 'Nežni gel za umivanje',
    opis: 'Blag gel bez sapuna koji čisti kožu i ne isušuje je. Za jutarnju i večernju upotrebu.',
    sastav: 'Aqua, Glycerin, Coco-Glucoside, Cocamidopropyl Betaine, Panthenol, Allantoin, Citric Acid, Sodium Benzoate',
    kategorija: 'ciscenje',
    tipKoze: 'sve',
    namena: 'hidratacija',
    cena: 1190,
    zalihe: 40
  },
  {
    naziv: 'Pena za čišćenje sa salicilnom kiselinom',
    opis: 'Pena koja uklanja višak sebuma i otpušava pore.',
    sastav: 'Aqua, Cocamidopropyl Betaine, Salicylic Acid, Niacinamide, Zinc PCA, Glycerin, Sodium Cocoyl Glutamate, Phenoxyethanol',
    kategorija: 'ciscenje',
    tipKoze: 'masna',
    namena: 'akne',
    cena: 1390,
    zalihe: 25
  },
  {
    naziv: 'Mleko za čišćenje osetljive kože',
    opis: 'Kremasto mleko koje skida šminku i nečistoće bez trljanja.',
    sastav: 'Aqua, Caprylic/Capric Triglyceride, Glycerin, Avena Sativa Kernel Extract, Bisabolol, Cetearyl Alcohol, Tocopherol',
    kategorija: 'ciscenje',
    tipKoze: 'osetljiva',
    namena: 'crvenilo',
    cena: 1290,
    zalihe: 18
  },
  {
    naziv: 'Hidratantni tonik sa hijaluronom',
    opis: 'Tonik koji posle umivanja vraća koži vlagu i priprema je za serum.',
    sastav: 'Aqua, Glycerin, Sodium Hyaluronate, Panthenol, Rosa Damascena Flower Water, Betaine, Sodium Benzoate',
    kategorija: 'tonik',
    tipKoze: 'sve',
    namena: 'hidratacija',
    cena: 1490,
    zalihe: 30
  },
  {
    naziv: 'Tonik sa niacinamidom',
    opis: 'Tonik koji sužava pore i smanjuje sjaj u T zoni.',
    sastav: 'Aqua, Niacinamide, Zinc PCA, Hamamelis Virginiana Water, Glycerin, Propanediol, Phenoxyethanol',
    kategorija: 'tonik',
    tipKoze: 'mesovita',
    namena: 'akne',
    cena: 1590,
    zalihe: 22
  },
  {
    naziv: 'Umirujući tonik sa kamilicom',
    opis: 'Tonik bez alkohola i mirisa za kožu sklonu crvenilu.',
    sastav: 'Aqua, Chamomilla Recutita Flower Extract, Allantoin, Bisabolol, Glycerin, Panthenol',
    kategorija: 'tonik',
    tipKoze: 'osetljiva',
    namena: 'crvenilo',
    cena: 1390,
    zalihe: 15
  },
  {
    naziv: 'Serum sa hijaluronskom kiselinom',
    opis: 'Lagan serum koji vezuje vlagu u koži i daje joj puniji izgled.',
    sastav: 'Aqua, Sodium Hyaluronate, Panthenol, Glycerin, Trehalose, Pentylene Glycol, Phenoxyethanol',
    kategorija: 'serum',
    tipKoze: 'sve',
    namena: 'hidratacija',
    cena: 2490,
    zalihe: 28
  },
  {
    naziv: 'Serum sa vitaminom C',
    opis: 'Antioksidativni serum za ujednačen ten i manje vidljive bore.',
    sastav: 'Aqua, Ascorbic Acid, Ferulic Acid, Tocopherol, Glycerin, Sodium Hyaluronate, Propanediol',
    kategorija: 'serum',
    tipKoze: 'sve',
    namena: 'bore',
    cena: 2890,
    zalihe: 20
  },
  {
    naziv: 'Serum sa niacinamidom i cinkom',
    opis: 'Serum koji reguliše lučenje sebuma i ublažava tragove akni.',
    sastav: 'Aqua, Niacinamide, Zinc PCA, Pentylene Glycol, Tamarindus Indica Seed Gum, Phenoxyethanol',
    kategorija: 'serum',
    tipKoze: 'masna',
    namena: 'akne',
    cena: 1990,
    zalihe: 32
  },
  {
    naziv: 'Serum sa centelom',
    opis: 'Serum koji umiruje iritiranu kožu i jača njenu zaštitnu barijeru.',
    sastav: 'Aqua, Centella Asiatica Extract, Madecassoside, Panthenol, Glycerin, Beta-Glucan, Allantoin',
    kategorija: 'serum',
    tipKoze: 'osetljiva',
    namena: 'crvenilo',
    cena: 2290,
    zalihe: 14
  },
  {
    naziv: 'Bogata hranljiva krema',
    opis: 'Gusta krema koja hrani suvu kožu i sprečava perutanje.',
    sastav: 'Aqua, Butyrospermum Parkii Butter, Glycerin, Squalane, Ceramide NP, Cetearyl Alcohol, Tocopherol',
    kategorija: 'krema',
    tipKoze: 'suva',
    namena: 'hidratacija',
    cena: 2190,
    zalihe: 24
  },
  {
    naziv: 'Lagana gel-krema',
    opis: 'Gel-krema koja hidrira kožu, a ne ostavlja mastan trag.',
    sastav: 'Aqua, Niacinamide, Glycerin, Dimethicone, Zinc PCA, Sodium Hyaluronate, Carbomer',
    kategorija: 'krema',
    tipKoze: 'masna',
    namena: 'akne',
    cena: 1890,
    zalihe: 26
  },
  {
    naziv: 'Krema sa peptidima',
    opis: 'Krema za zrelu kožu koja ublažava sitne bore i vraća čvrstinu.',
    sastav: 'Aqua, Glycerin, Squalane, Palmitoyl Tripeptide-1, Palmitoyl Tetrapeptide-7, Ceramide NP, Tocopherol',
    kategorija: 'krema',
    tipKoze: 'sve',
    namena: 'bore',
    cena: 3290,
    zalihe: 12
  },
  {
    naziv: 'Umirujuća krema sa ceramidima',
    opis: 'Krema bez mirisa koja obnavlja zaštitnu barijeru osetljive kože.',
    sastav: 'Aqua, Glycerin, Ceramide NP, Ceramide AP, Cholesterol, Avena Sativa Kernel Oil, Panthenol',
    kategorija: 'krema',
    tipKoze: 'osetljiva',
    namena: 'crvenilo',
    cena: 2390,
    zalihe: 16
  },
  {
    naziv: 'Hidratantna krema SPF 50',
    opis: 'Dnevna krema sa visokom zaštitom od sunca koja ne ostavlja beli trag.',
    sastav: 'Aqua, Ethylhexyl Triazone, Bis-Ethylhexyloxyphenol Methoxyphenyl Triazine, Glycerin, Sodium Hyaluronate, Tocopherol',
    kategorija: 'spf',
    tipKoze: 'sve',
    namena: 'hidratacija',
    cena: 2090,
    zalihe: 30
  },
  {
    naziv: 'Mat fluid SPF 50',
    opis: 'Tečna zaštita od sunca sa mat završnicom za masnu kožu.',
    sastav: 'Aqua, Ethylhexyl Triazone, Diethylamino Hydroxybenzoyl Hexyl Benzoate, Niacinamide, Silica, Glycerin',
    kategorija: 'spf',
    tipKoze: 'masna',
    namena: 'akne',
    cena: 1990,
    zalihe: 35
  },
  {
    naziv: 'Mineralna krema SPF 30',
    opis: 'Zaštita od sunca sa mineralnim filterima za kožu koja lako reaguje.',
    sastav: 'Aqua, Zinc Oxide, Titanium Dioxide, Caprylic/Capric Triglyceride, Glycerin, Bisabolol, Tocopherol',
    kategorija: 'spf',
    tipKoze: 'osetljiva',
    namena: 'crvenilo',
    cena: 2290,
    zalihe: 0
  }
];

// proizvod i strucnjak su redni brojevi iz nizova iznad
const recenzije = [
  {
    proizvod: 1,
    strucnjak: 2,
    ocena: 4,
    komentar: 'Blagi surfaktanti ne narušavaju zaštitnu barijeru kože. Pantenol i alantoin dodatno umiruju.'
  },
  {
    proizvod: 2,
    strucnjak: 2,
    ocena: 5,
    komentar: 'Salicilna kiselina uz niacinamid i cink dobro reguliše sebum. Formula je bez alkohola i mirisa.'
  },
  {
    proizvod: 2,
    strucnjak: 3,
    ocena: 4,
    komentar: 'Dobar izbor aktivnih sastojaka za masnu kožu. Suva koža treba da je koristi najviše jednom dnevno.'
  },
  {
    proizvod: 7,
    strucnjak: 3,
    ocena: 5,
    komentar: 'Jednostavan sastav bez mirisa. Hijaluronska kiselina i pantenol odgovaraju svim tipovima kože.'
  },
  {
    proizvod: 8,
    strucnjak: 2,
    ocena: 4,
    komentar: 'Vitamin C je stabilizovan ferulnom kiselinom i vitaminom E. Osetljiva koža treba da ga uvodi postepeno.'
  },
  {
    proizvod: 11,
    strucnjak: 3,
    ocena: 4,
    komentar: 'Ši puter i skvalan dobro hrane suvu kožu. Za masnu kožu je formula preteška.'
  },
  {
    proizvod: 13,
    strucnjak: 2,
    ocena: 5,
    komentar: 'Peptidi, skvalan i ceramidi obnavljaju zaštitnu barijeru kože i ublažavaju sitne bore.'
  },
  {
    proizvod: 14,
    strucnjak: 3,
    ocena: 5,
    komentar: 'Odnos ceramida i holesterola prati prirodan sastav kože. Pogodna i za kožu sklonu crvenilu.'
  },
  {
    proizvod: 16,
    strucnjak: 2,
    ocena: 4,
    komentar: 'Savremeni UV filteri daju visoku zaštitu, a silika matira kožu. Niacinamid je dodatna prednost.'
  }
];

// stavke su parovi [redni broj proizvoda, količina]
const porudzbine = [
  {
    kupac: 4,
    status: 'isporucena',
    adresa: 'Bulevar kralja Aleksandra 73, Beograd',
    pre: 10,
    stavke: [[1, 1], [7, 1], [15, 1]]
  },
  {
    kupac: 4,
    status: 'poslata',
    adresa: 'Bulevar kralja Aleksandra 73, Beograd',
    pre: 3,
    stavke: [[8, 1], [11, 2]]
  },
  {
    kupac: 5,
    status: 'primljena',
    adresa: 'Zmaj Jovina 12, Novi Sad',
    pre: 1,
    stavke: [[2, 1], [12, 1], [16, 1]]
  }
];

function danaPre(brojDana) {
  const datum = new Date();
  datum.setDate(datum.getDate() - brojDana);
  return datum;
}

module.exports = {
  async up(queryInterface) {
    const sada = new Date();

    await queryInterface.bulkInsert(
      'korisnici',
      korisnici.map((k, i) => ({
        id: i + 1,
        ime: k.ime,
        email: k.email,
        lozinka: bcrypt.hashSync(k.lozinka, 10),
        uloga: k.uloga,
        createdAt: sada,
        updatedAt: sada
      }))
    );

    await queryInterface.bulkInsert(
      'proizvodi',
      proizvodi.map((p, i) => ({ id: i + 1, ...p, createdAt: sada, updatedAt: sada }))
    );

    await queryInterface.bulkInsert(
      'recenzije',
      recenzije.map((r) => ({
        ocena: r.ocena,
        komentar: r.komentar,
        proizvodId: r.proizvod,
        strucnjakId: r.strucnjak,
        createdAt: sada,
        updatedAt: sada
      }))
    );

    const redoviPorudzbina = [];
    const redoviStavki = [];

    porudzbine.forEach((p, i) => {
      const datum = danaPre(p.pre);
      let ukupno = 0;

      for (const [redniBroj, kolicina] of p.stavke) {
        const cena = proizvodi[redniBroj - 1].cena;
        ukupno += cena * kolicina;
        redoviStavki.push({
          porudzbinaId: i + 1,
          proizvodId: redniBroj,
          kolicina,
          cena,
          createdAt: datum,
          updatedAt: datum
        });
      }

      redoviPorudzbina.push({
        id: i + 1,
        status: p.status,
        adresa: p.adresa,
        ukupno,
        kupacId: p.kupac,
        createdAt: datum,
        updatedAt: datum
      });
    });

    await queryInterface.bulkInsert('porudzbine', redoviPorudzbina);
    await queryInterface.bulkInsert('stavke_porudzbine', redoviStavki);
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('stavke_porudzbine', null, {});
    await queryInterface.bulkDelete('porudzbine', null, {});
    await queryInterface.bulkDelete('recenzije', null, {});
    await queryInterface.bulkDelete('proizvodi', null, {});
    await queryInterface.bulkDelete('korisnici', null, {});
  }
};
