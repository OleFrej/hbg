/* Spildata + kort-koordinater (i S-tog_Kopenhagen.svg's viewBox 0 0 595.279 692.705).
   Kortet selv ligger i map.svg; denne fil angiver klikbare stationer ovenpå.
   Bruges både af serveren (game.js) og browseren (app.js). */
(function (root, factory) {
  const data = factory();
  if (typeof module !== "undefined" && module.exports) module.exports = data;
  else root.S_TOG_DATA = data;
})(typeof self !== "undefined" ? self : this, function () {
  // id = normaliseret navn (små bogstaver); x/y i SVG-enheder
  const stations = [
    // Nordbanen (øverst)
    { id: "hillerød", name: "Hillerød", x: 278.1, y: 42.4 },
    { id: "favrholm", name: "Favrholm", x: 268, y: 33 },
    { id: "fredensborg", name: "Fredensborg", x: 256, y: 26 },
    { id: "allerød", name: "Allerød", x: 291.1, y: 55.6 },
    { id: "nærum", name: "Nærum", x: 297, y: 62 },
    { id: "birkerød", name: "Birkerød", x: 304.2, y: 68.7 },
    { id: "holte", name: "Holte", x: 317.5, y: 81.8 },
    { id: "virum", name: "Virum", x: 323.3, y: 102.3 },
    { id: "sorgenfri", name: "Sorgenfri", x: 336.4, y: 115.4 },
    { id: "lyngby", name: "Lyngby", x: 349.7, y: 128.5 },
    { id: "jægersborg", name: "Jægersborg", x: 362.8, y: 141.7 },
    { id: "gentofte", name: "Gentofte", x: 375.9, y: 154.8 },
    { id: "bernstorffsvej", name: "Bernstorffsvej", x: 389.0, y: 167.8 },
    // Klampenborgbanen (højre, øverst)
    { id: "klampenborg", name: "Klampenborg", x: 440.1, y: 139.0 },
    { id: "vedbæk", name: "Vedbæk", x: 455, y: 126 },
    { id: "rungsted kyst", name: "Rungsted Kyst", x: 462, y: 110 },
    { id: "hørsholm", name: "Hørsholm", x: 432, y: 108 },
    { id: "ordrup", name: "Ordrup", x: 440.1, y: 155.8 },
    { id: "charlottenlund", name: "Charlottenlund", x: 440.1, y: 172.6 },
    // Stamlinje (lodret, højre side)
    { id: "hellerup", name: "Hellerup", x: 439.8, y: 224.1 },
    { id: "svanemøllen", name: "Svanemøllen", x: 450.2, y: 267.6 },
    { id: "nordhavn", name: "Nordhavn", x: 450.2, y: 289.2 },
    { id: "østerport", name: "Østerport", x: 450.2, y: 309.5 },
    { id: "nørreport", name: "Nørreport", x: 450.2, y: 329.9 },
    { id: "vesterport", name: "Vesterport", x: 450.2, y: 350.4 },
    { id: "københavn h", name: "København H (Hovedbanegård)", x: 450.2, y: 369.6, star: true },
    // Vestpå (vandret, venstre)
    { id: "carlsberg", name: "Carlsberg", x: 386.7, y: 374.3 },
    { id: "valby", name: "Valby", x: 369.6, y: 405.7 },
    { id: "danshøj", name: "Danshøj", x: 352.8, y: 405.7 },
    { id: "hvidovre", name: "Hvidovre", x: 256.2, y: 405.6 },
    { id: "rødovre", name: "Rødovre", x: 237.6, y: 405.6 },
    { id: "brøndbyøster", name: "Brøndbyøster", x: 218.9, y: 405.6 },
    { id: "glostrup", name: "Glostrup", x: 200.3, y: 405.6 },
    { id: "albertslund", name: "Albertslund", x: 181.7, y: 405.6 },
    { id: "taastrup", name: "Taastrup", x: 163.1, y: 405.6 },
    { id: "høje taastrup", name: "Høje Taastrup", x: 145.1, y: 405.6 },
    // Frederikssundbanen (diagonal op mod venstre)
    { id: "langgade", name: "Langgade", x: 294.0, y: 318.9 },
    { id: "peter bangs vej", name: "Peter Bangs Vej", x: 276.3, y: 301.3 },
    { id: "flintholm", name: "Flintholm", x: 225.1, y: 250.1 },
    { id: "vanløse", name: "Vanløse", x: 216.2, y: 242.2 },
    { id: "jyllingevej", name: "Jyllingevej", x: 207.4, y: 234.3 },
    { id: "husum", name: "Husum", x: 198.5, y: 226.4 },
    { id: "islev", name: "Islev", x: 189.7, y: 218.5 },
    { id: "herlev", name: "Herlev", x: 180.8, y: 210.6 },
    { id: "ballerup", name: "Ballerup", x: 172.0, y: 202.8 },
    { id: "malmparken", name: "Malmparken", x: 163.1, y: 194.9 },
    { id: "skovlunde", name: "Skovlunde", x: 154.3, y: 187.0 },
    { id: "måløv", name: "Måløv", x: 145.4, y: 179.1 },
    { id: "kildedal", name: "Kildedal", x: 136.6, y: 171.2 },
    { id: "stenløse", name: "Stenløse", x: 127.7, y: 163.3 },
    { id: "egedal", name: "Egedal", x: 118.9, y: 155.5 },
    { id: "veksø", name: "Veksø", x: 110.0, y: 147.6 },
    { id: "ølstykke", name: "Ølstykke", x: 101.2, y: 139.7 },
    { id: "vinge", name: "Vinge", x: 92.3, y: 131.8 },
    { id: "frederikssund", name: "Frederikssund", x: 83.2, y: 123.7 },
    // Ringbanen + Hareskov-grenen
    { id: "ryparken", name: "Ryparken", x: 349.7, y: 246.2 },
    { id: "emdrup", name: "Emdrup", x: 338.7, y: 235.3 },
    { id: "dyssegård", name: "Dyssegård", x: 326.0, y: 222.5 },
    { id: "vangede", name: "Vangede", x: 313.3, y: 209.9 },
    { id: "kildebakke", name: "Kildebakke", x: 300.6, y: 197.2 },
    { id: "buddinge", name: "Buddinge", x: 287.8, y: 184.4 },
    { id: "stengården", name: "Stengården", x: 275.1, y: 171.8 },
    { id: "bagsværd", name: "Bagsværd", x: 262.5, y: 159.0 },
    { id: "skovbrynet", name: "Skovbrynet", x: 249.8, y: 146.4 },
    { id: "hareskov", name: "Hareskov", x: 237.1, y: 133.7 },
    { id: "værløse", name: "Værløse", x: 224.5, y: 121.0 },
    { id: "farum", name: "Farum", x: 211.7, y: 108.3 },
    { id: "furesø", name: "Furesø", x: 218, y: 115 },
    { id: "bispebjerg", name: "Bispebjerg", x: 346.9, y: 265.8 },
    { id: "nørrebro", name: "Nørrebro", x: 332.2, y: 280.4 },
    { id: "fuglebakken", name: "Fuglebakken", x: 318.0, y: 294.6 },
    { id: "grøndal", name: "Grøndal", x: 304.2, y: 308.5 },
    { id: "kb hallen", name: "KB Hallen", x: 277.3, y: 366.2 },
    { id: "ålholm", name: "Ålholm", x: 277.3, y: 381.9 },
    { id: "vigerslev allé", name: "Vigerslev Allé", x: 279.7, y: 413.5 },
    { id: "københavn syd", name: "København Syd", x: 316.3, y: 450.4 },
    // Køge Bugt-banen (ned mod sydvest)
    { id: "dybbølsbro", name: "Dybbølsbro", x: 386.7, y: 416.1 },
    { id: "sydhavn", name: "Sydhavn", x: 347.6, y: 431.5 },
    { id: "sjælør", name: "Sjælør", x: 334.6, y: 444.4 },
    { id: "åmarken", name: "Åmarken", x: 307, y: 461 },
    { id: "friheden", name: "Friheden", x: 298, y: 471 },
    { id: "avedøre", name: "Avedøre", x: 289, y: 482 },
    { id: "brøndby strand", name: "Brøndby Strand", x: 280, y: 493 },
    { id: "vallensbæk", name: "Vallensbæk", x: 271, y: 503 },
    { id: "ishøj", name: "Ishøj", x: 262, y: 514 },
    { id: "hundige", name: "Hundige", x: 252, y: 524 },
    { id: "greve", name: "Greve", x: 243, y: 535 },
    { id: "karlslunde", name: "Karlslunde", x: 234, y: 546 },
    { id: "jersie", name: "Jersie", x: 225, y: 556 },
    { id: "solrød strand", name: "Solrød Strand", x: 216, y: 567 },
    { id: "ølby", name: "Ølby", x: 207, y: 577 },
    { id: "køge nord", name: "Køge Nord", x: 198, y: 588 },
    { id: "køge", name: "Køge", x: 188, y: 599 },
  ];

  // Stationer der IKKE er på S-togsnettet (metro, regionaltog, andre byer).
  const ikkeS = [
    "Fasanvej", "Frederiksberg", "Lindevang", "Solbjerg", "Forum",
    "Kongens Nytorv", "Lufthavnen", "Kastrup", "Tårnby", "Ørestad",
    "Amager Strand", "Islands Brygge", "DR Byen", "Bella Center", "Enghave",
    "Roskilde", "Helsingør", "Odense", "Aarhus", "Aalborg", "Esbjerg",
    "Slagelse", "Ringsted", "Næstved", "Holbæk", "Malmö C",
  ];

  const hovedbanegårdAlias = [
    "hovedbanegård", "hovedbanen", "hovedbanegården",
    "københavn h", "kbh h", "copenhagen h", "københavn hovedbanegård",
  ];

  const alias = { "ny ellebjerg": "københavn syd" };

  return { stations, ikkeS, hovedbanegårdAlias, alias };
});
