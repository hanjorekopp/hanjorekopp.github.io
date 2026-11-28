/* =========================================================
   Alle Inhalte, die sich von Event zu Event ändern.
   Hier eintragen – die Seiten holen sich die Daten automatisch.
   Foto optional: z. B. foto: "assets/img/kuenstler/neon.jpg"
   ========================================================= */

const EVENT = {
  datum: "Samstag, 17. April 2027",
  uhrzeit: "16:30 Uhr",
  ort: "Marienhof, Günnigfelder Str. 34, Bochum‑Wattenscheid",
  preisSitzplatz: "25 €",
  preisStehplatz: "19 €",
  kontaktEmail: "starsundfans@web.de",
  praesentiertVon: "Gabi und Hanjo",
  kooperation: "Katholische Kirche Wattenscheid",
  // Social-Media-Links eintragen – leere Felder werden automatisch ausgeblendet
  instagram: "",   // z. B. "https://instagram.com/..."
  tiktok: "",      // z. B. "https://tiktok.com/@..."
  facebook: "https://www.facebook.com/profile.php?id=61596370866338"     // z. B. "https://facebook.com/..."
};

/* ---------- Kommendes Event ---------- */
const MODERATION = [
  { name: "Shanna Lucia Frings", rolle: "Moderation", foto: "assets/img/kuenstler/shanna-lucia-frings.jpg" }
];

const LINEUP = [
  { name: "Steffen Sturm", foto: "assets/img/kuenstler/steffen-sturm.jpg" },
  { name: "Claudia Adel", foto: "assets/img/kuenstler/claudia-adel.jpg" },
  { name: "Tim Berger", foto: "assets/img/kuenstler/tim-berger.jpg" },
  { name: "Unendlich", foto: "assets/img/kuenstler/unendlich.jpg" },
  { name: "Dirk Leandro", foto: "assets/img/kuenstler/dirk-leandro.jpg" },
  { name: "Sabrina Senger", foto: "assets/img/kuenstler/sabrina-senger.jpg" },
  { name: "Andy Frei", foto: "assets/img/kuenstler/andi-frei.jpg" },
  { name: "Fresh and Fun", foto: "assets/img/kuenstler/fresh-and-fun.jpg" },
  { name: "Julia Bender", foto: "assets/img/kuenstler/julia-bender.jpg" },
  { name: "AleSandro", foto: "assets/img/kuenstler/alesandro.jpg" }
];

// Logo optional: Datei in assets/img/partner/ ablegen und z. B.
// logo: "assets/img/partner/gig.png" eintragen; Link optional: link: "https://..."
const PARTNER = [
  { name: "GiG – Gemeinsam in Günnigfeld", logo: "assets/img/partner/gig.jpg" },
  { name: "Gabis Schlagerclub", logo: "assets/img/partner/gabis-schlagerclub.jpg", link: "https://gabis-schlager.club/" }
];

/* ---------- Rückblick: Event vom 18. April 2026 ---------- */
const RUECKBLICK = {
  datum: "18. April 2026",
  ort: "Marienhof, Günnigfelder Str. 34, Bochum‑Wattenscheid",
  praesentiertVon: "Gabi und Hanjo",
  kooperation: "Caritas Ruhr Mitte",
  moderation: [
    { name: "Shanna Lucia Frings", rolle: "Moderation" }
  ],
  lineup: [
    { name: "DJ Dustin", foto: "assets/img/kuenstler/dj-dustin.jpg", rolle: "DJ" },
    { name: "NEON", foto: "assets/img/kuenstler/neon.jpg", rolle: "Live-Act" },
    { name: "Steffen Sturm", rolle: "Live-Act" },
    { name: "AleSandro", rolle: "Live-Act" },
    { name: "Chriss Martin", foto: "assets/img/kuenstler/chriss-martin.jpg", rolle: "Live-Act" },
    { name: "Michael Kern", foto: "assets/img/kuenstler/michael-kern.jpg", rolle: "Live-Act" },
    { name: "Die Schlössers feat. Tanja Burkhardt", foto: "assets/img/kuenstler/die-schloessers.jpg", rolle: "Live-Act" },
    { name: "Anton Klopotek", foto: "assets/img/kuenstler/anton-klopotek.jpg", rolle: "Live-Act" },
    { name: "Dirk Leandro", rolle: "Live-Act" },
    { name: "Unendlich", rolle: "Live-Act" }
  ],
  // Fotos vom Abend: Dateien in assets/img/rueckblick/ ablegen und hier eintragen,
  // z. B. { datei: "assets/img/rueckblick/foto-1.jpg", text: "Bühne mit NEON" }
  fotos: [
    { datei: "assets/img/rueckblick/publikum.jpg", text: "Volles Haus im Publikum" },
    { datei: "assets/img/rueckblick/steffen-sturm-1.jpg", text: "Steffen Sturm auf der Bühne" },
    { datei: "assets/img/rueckblick/steffen-sturm-2.jpg", text: "Steffen Sturm mit Seifenblasen" },
    { datei: "assets/img/rueckblick/shanna.jpg", text: "Moderatorin Shanna Lucia Frings" },
    { datei: "assets/img/rueckblick/unendlich-1.jpg", text: "Unendlich live" },
    { datei: "assets/img/rueckblick/unendlich-2.jpg", text: "Unendlich live" },
    { datei: "assets/img/rueckblick/alesandro.jpg", text: "AleSandro auf der Bühne" },
    { datei: "assets/img/rueckblick/anton-klopotek.jpg", text: "Anton Klopotek" },
    { datei: "assets/img/rueckblick/chriss-martin.jpg", text: "Chriss Martin" },
    { datei: "assets/img/rueckblick/michael-kern.jpg", text: "Michael Kern" },
    { datei: "assets/img/rueckblick/dirk-leandro.jpg", text: "Dirk Leandro" },
    { datei: "assets/img/rueckblick/die-schloessers-1.jpg", text: "Die Schlössers feat. Tanja Burkhardt" },
    { datei: "assets/img/rueckblick/die-schloessers-2.jpg", text: "Die Schlössers" },
    { datei: "assets/img/rueckblick/neon-1.jpg", text: "NEON" },
    { datei: "assets/img/rueckblick/neon-2.jpg", text: "NEON" },
    { datei: "assets/img/rueckblick/neon-3.jpg", text: "NEON vor dem Publikum" },
    { datei: "assets/img/rueckblick/gabis-schlagerclub.jpg", text: "Gabis Schlagerclub im Gespräch mit Steffen Sturm" },
    { datei: "assets/img/rueckblick/abschluss.jpg", text: "Großes Abschlussfoto mit allen Künstlern" }
  ]
};
