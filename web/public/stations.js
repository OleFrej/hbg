/* Data for S-togsnettet: stationer (med kort-koordinater), linjer, aliaser.
   Bruges både af serveren (game.js) og browseren (app.js). */
(function (root, factory) {
  const data = factory();
  if (typeof module !== "undefined" && module.exports) module.exports = data;
  else root.S_TOG_DATA = data;
})(typeof self !== "undefined" ? self : this, function () {
  // id = normaliseret navn (små bogstaver)
  const stations = [
    // Centrum / Boulevardbanen
    { id: "vesterport", name: "Vesterport", x: 400, y: 300 },
    { id: "nørreport", name: "Nørreport", x: 480, y: 300 },
    { id: "østerport", name: "Østerport", x: 560, y: 300 },
    { id: "nordhavn", name: "Nordhavn", x: 640, y: 300 },
    { id: "svanemøllen", name: "Svanemøllen", x: 725, y: 295 },
    { id: "københavn h", name: "København H (Hovedbanegård)", x: 480, y: 378, star: true },
    // Høje Taastrup-banen (vest)
    { id: "carlsberg", name: "Carlsberg", x: 405, y: 392 },
    { id: "valby", name: "Valby", x: 335, y: 407 },
    { id: "danshøj", name: "Danshøj", x: 262, y: 422 },
    { id: "hvidovre", name: "Hvidovre", x: 205, y: 442 },
    { id: "rødovre", name: "Rødovre", x: 155, y: 467 },
    { id: "brøndbyøster", name: "Brøndbyøster", x: 120, y: 497 },
    { id: "glostrup", name: "Glostrup", x: 95, y: 532 },
    { id: "albertslund", name: "Albertslund", x: 80, y: 567 },
    { id: "taastrup", name: "Taastrup", x: 70, y: 607 },
    { id: "høje taastrup", name: "Høje Taastrup", x: 65, y: 652 },
    // Frederikssundbanen (vest/nordvest)
    { id: "langgade", name: "Langgade", x: 305, y: 357 },
    { id: "peter bangs vej", name: "Peter Bangs Vej", x: 280, y: 307 },
    { id: "flintholm", name: "Flintholm", x: 265, y: 255 },
    { id: "vanløse", name: "Vanløse", x: 250, y: 205 },
    { id: "jyllingevej", name: "Jyllingevej", x: 245, y: 165 },
    { id: "husum", name: "Husum", x: 248, y: 130 },
    { id: "islev", name: "Islev", x: 255, y: 100 },
    { id: "herlev", name: "Herlev", x: 270, y: 70 },
    { id: "ballerup", name: "Ballerup", x: 320, y: 58 },
    { id: "malmparken", name: "Malmparken", x: 375, y: 62 },
    { id: "skovlunde", name: "Skovlunde", x: 425, y: 72 },
    { id: "måløv", name: "Måløv", x: 470, y: 82 },
    { id: "kildedal", name: "Kildedal", x: 515, y: 92 },
    { id: "stenløse", name: "Stenløse", x: 560, y: 97 },
    { id: "egedal", name: "Egedal", x: 610, y: 97 },
    { id: "veksø", name: "Veksø", x: 660, y: 92 },
    { id: "ølstykke", name: "Ølstykke", x: 710, y: 82 },
    { id: "vinge", name: "Vinge", x: 755, y: 67 },
    { id: "frederikssund", name: "Frederikssund", x: 802, y: 52 },
    // Ringbanen + Hareskovbanen
    { id: "nørrebro", name: "Nørrebro", x: 480, y: 232 },
    { id: "fuglebakken", name: "Fuglebakken", x: 428, y: 246 },
    { id: "grøndal", name: "Grøndal", x: 366, y: 252 },
    { id: "kb hallen", name: "KB Hallen", x: 250, y: 305 },
    { id: "ålholm", name: "Ålholm", x: 256, y: 360 },
    { id: "vigerslev allé", name: "Vigerslev Allé", x: 302, y: 405 },
    { id: "dybbølsbro", name: "Dybbølsbro", x: 393, y: 440 },
    { id: "københavn syd", name: "København Syd", x: 448, y: 470 },
    { id: "bispebjerg", name: "Bispebjerg", x: 525, y: 262 },
    { id: "ryparken", name: "Ryparken", x: 565, y: 242 },
    { id: "emdrup", name: "Emdrup", x: 612, y: 256 },
    { id: "dyssegård", name: "Dyssegård", x: 648, y: 286 },
    { id: "vangede", name: "Vangede", x: 668, y: 322 },
    { id: "stengården", name: "Stengården", x: 682, y: 357 },
    { id: "buddinge", name: "Buddinge", x: 692, y: 392 },
    { id: "bagsværd", name: "Bagsværd", x: 692, y: 427 },
    { id: "skovbrynet", name: "Skovbrynet", x: 672, y: 458 },
    { id: "kildebakke", name: "Kildebakke", x: 622, y: 464 },
    { id: "hareskov", name: "Hareskov", x: 567, y: 472 },
    { id: "farum", name: "Farum", x: 517, y: 478 },
    { id: "furesø", name: "Furesø", x: 470, y: 484 },
    { id: "værløse", name: "Værløse", x: 430, y: 490 },
    // Køge Bugt-banen (syd)
    { id: "sydhavn", name: "Sydhavn", x: 412, y: 520 },
    { id: "sjælør", name: "Sjælør", x: 430, y: 572 },
    { id: "åmarken", name: "Åmarken", x: 452, y: 622 },
    { id: "friheden", name: "Friheden", x: 466, y: 662 },
    { id: "avedøre", name: "Avedøre", x: 470, y: 700 },
    { id: "brøndby strand", name: "Brøndby Strand", x: 438, y: 730 },
    { id: "vallensbæk", name: "Vallensbæk", x: 392, y: 748 },
    { id: "ishøj", name: "Ishøj", x: 343, y: 755 },
    { id: "hundige", name: "Hundige", x: 294, y: 752 },
    { id: "greve", name: "Greve", x: 244, y: 742 },
    { id: "karlslunde", name: "Karlslunde", x: 195, y: 726 },
    { id: "jersie", name: "Jersie", x: 150, y: 705 },
    { id: "solrød strand", name: "Solrød Strand", x: 115, y: 678 },
    { id: "ølby", name: "Ølby", x: 95, y: 645 },
    { id: "køge nord", name: "Køge Nord", x: 85, y: 608 },
    { id: "køge", name: "Køge", x: 85, y: 570 },
    // Nordbanen + Klampenborgbanen (nord, loop)
    { id: "hellerup", name: "Hellerup", x: 770, y: 288 },
    { id: "bernstorffsvej", name: "Bernstorffsvej", x: 800, y: 279 },
    { id: "gentofte", name: "Gentofte", x: 826, y: 268 },
    { id: "charlottenlund", name: "Charlottenlund", x: 850, y: 250 },
    { id: "ordrup", name: "Ordrup", x: 858, y: 238 },
    { id: "klampenborg", name: "Klampenborg", x: 872, y: 198 },
    { id: "vedbæk", name: "Vedbæk", x: 858, y: 158 },
    { id: "rungsted kyst", name: "Rungsted Kyst", x: 825, y: 132 },
    { id: "hørsholm", name: "Hørsholm", x: 783, y: 118 },
    { id: "birkerød", name: "Birkerød", x: 738, y: 112 },
    { id: "holte", name: "Holte", x: 692, y: 118 },
    { id: "virum", name: "Virum", x: 657, y: 142 },
    { id: "sorgenfri", name: "Sorgenfri", x: 632, y: 168 },
    { id: "jægersborg", name: "Jægersborg", x: 608, y: 192 },
    { id: "lyngby", name: "Lyngby", x: 592, y: 228 },
    { id: "nærum", name: "Nærum", x: 645, y: 96 },
    { id: "allerød", name: "Allerød", x: 605, y: 76 },
    { id: "hillerød", name: "Hillerød", x: 565, y: 56 },
    { id: "favrholm", name: "Favrholm", x: 545, y: 30 },
    { id: "fredensborg", name: "Fredensborg", x: 524, y: 12 },
    // Nordbanen fortsætter fra Hellerup mod nordvest via Lyngby (loop lukkes ved Hellerup)
  ];

  // Linjer (simplificeret skematisk kort). Farver efter bane.
  const lines = [
    { name: "Boulevardbanen", color: "#888", stops: ["vesterport", "nørreport", "østerport", "nordhavn", "svanemøllen"] },
    { name: "Forbindelse til København H", color: "#888", stops: ["nørreport", "københavn h"] },
    { name: "Høje Taastrup-banen", color: "#e2001a", stops: ["københavn h", "carlsberg", "valby", "danshøj", "hvidovre", "rødovre", "brøndbyøster", "glostrup", "albertslund", "taastrup", "høje taastrup"] },
    { name: "Frederikssundbanen", color: "#0065bd", stops: ["valby", "langgade", "peter bangs vej", "flintholm", "vanløse", "jyllingevej", "husum", "islev", "herlev", "ballerup", "malmparken", "skovlunde", "måløv", "kildedal", "stenløse", "egedal", "veksø", "ølstykke", "vinge", "frederikssund"] },
    { name: "Ringbanen", color: "#f7a600", stops: ["nørrebro", "fuglebakken", "grøndal", "flintholm", "kb hallen", "ålholm", "vigerslev allé", "danshøj", "dybbølsbro", "københavn syd", "bispebjerg", "ryparken", "emdrup", "dyssegård", "vangede", "stengården", "buddinge", "bagsværd", "skovbrynet", "kildebakke", "hareskov", "farum", "furesø", "værløse", "nørrebro"] },
    { name: "Køge Bugt-banen", color: "#00a94f", stops: ["københavn h", "dybbølsbro", "sydhavn", "sjælør", "københavn syd", "åmarken", "friheden", "avedøre", "brøndby strand", "vallensbæk", "ishøj", "hundige", "greve", "karlslunde", "jersie", "solrød strand", "ølby", "køge nord", "køge"] },
    { name: "Klampenborgbanen", color: "#e2001a", stops: ["svanemøllen", "hellerup", "bernstorffsvej", "gentofte", "charlottenlund", "ordrup", "klampenborg", "vedbæk", "rungsted kyst", "hørsholm", "birkerød", "holte"] },
    { name: "Nordbanen", color: "#7d4e9e", stops: ["hellerup", "lyngby", "jægersborg", "sorgenfri", "virum", "holte", "nærum", "allerød", "hillerød", "favrholm", "fredensborg"] },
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

  return { stations, lines, ikkeS, hovedbanegårdAlias, alias };
});
