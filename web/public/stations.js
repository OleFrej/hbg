/* Data for S-togsnettet: stationer med kort-koordinater efter venstre figur
   på det officielle DSB linjekort (s-tog_linjekort_s26), linjer, aliaser.
   Bruges både af serveren (game.js) og browseren (app.js). */
(function (root, factory) {
  const data = factory();
  if (typeof module !== "undefined" && module.exports) module.exports = data;
  else root.S_TOG_DATA = data;
})(typeof self !== "undefined" ? self : this, function () {
  // Koordinater i "crop"-rum svarende til venstre figur på DSB-kortet.
  // id = normaliseret navn (små bogstaver)
  const stations = [
    // Nordbanen (øverst, blå linje mod Hillerød)
    { id: "hillerød", name: "Hillerød", x: 560, y: 30 },
    { id: "favrholm", name: "Favrholm", x: 578, y: 48 },
    { id: "fredensborg", name: "Fredensborg", x: 605, y: 25 },
    { id: "allerød", name: "Allerød", x: 598, y: 67 },
    { id: "birkerød", name: "Birkerød", x: 620, y: 87 },
    { id: "holte", name: "Holte", x: 657, y: 118 },
    { id: "nærum", name: "Nærum", x: 628, y: 95 },
    { id: "virum", name: "Virum", x: 680, y: 138 },
    { id: "sorgenfri", name: "Sorgenfri", x: 702, y: 156 },
    { id: "lyngby", name: "Lyngby", x: 724, y: 173 },
    { id: "jægersborg", name: "Jægersborg", x: 747, y: 191 },
    { id: "gentofte", name: "Gentofte", x: 770, y: 209 },
    { id: "bernstorffsvej", name: "Bernstorffsvej", x: 793, y: 231 },
    // Klampenborgbanen (orange gren øverst til højre)
    { id: "klampenborg", name: "Klampenborg", x: 858, y: 220 },
    { id: "vedbæk", name: "Vedbæk", x: 875, y: 185 },
    { id: "rungsted kyst", name: "Rungsted Kyst", x: 868, y: 150 },
    { id: "hørsholm", name: "Hørsholm", x: 840, y: 118 },
    { id: "ordrup", name: "Ordrup", x: 847, y: 248 },
    { id: "charlottenlund", name: "Charlottenlund", x: 830, y: 274 },
    // Højre stamlinje (lodret) + Hellerup
    { id: "hellerup", name: "Hellerup", x: 815, y: 375 },
    { id: "svanemøllen", name: "Svanemøllen", x: 708, y: 465 },
    { id: "nordhavn", name: "Nordhavn", x: 708, y: 490 },
    { id: "østerport", name: "Østerport", x: 708, y: 516 },
    { id: "nørreport", name: "Nørreport", x: 708, y: 541 },
    { id: "vesterport", name: "Vesterport", x: 708, y: 566 },
    { id: "københavn h", name: "København H (Hovedbanegård)", x: 708, y: 592, star: true },
    // Vestpå: Høje Taastrup-banen (vandret mod venstre)
    { id: "carlsberg", name: "Carlsberg", x: 645, y: 600 },
    { id: "valby", name: "Valby", x: 600, y: 612 },
    { id: "danshøj", name: "Danshøj", x: 425, y: 650 },
    { id: "hvidovre", name: "Hvidovre", x: 372, y: 658 },
    { id: "rødovre", name: "Rødovre", x: 328, y: 668 },
    { id: "brøndbyøster", name: "Brøndbyøster", x: 283, y: 678 },
    { id: "glostrup", name: "Glostrup", x: 238, y: 688 },
    { id: "albertslund", name: "Albertslund", x: 193, y: 698 },
    { id: "taastrup", name: "Taastrup", x: 148, y: 708 },
    { id: "høje taastrup", name: "Høje Taastrup", x: 103, y: 718 },
    // Frederikssundbanen (diagonal op mod venstre)
    { id: "langgade", name: "Langgade", x: 555, y: 585 },
    { id: "peter bangs vej", name: "Peter Bangs Vej", x: 512, y: 560 },
    { id: "flintholm", name: "Flintholm", x: 400, y: 545 },
    { id: "vanløse", name: "Vanløse", x: 378, y: 520 },
    { id: "jyllingevej", name: "Jyllingevej", x: 355, y: 497 },
    { id: "husum", name: "Husum", x: 333, y: 475 },
    { id: "islev", name: "Islev", x: 311, y: 453 },
    { id: "herlev", name: "Herlev", x: 290, y: 432 },
    { id: "ballerup", name: "Ballerup", x: 268, y: 412 },
    { id: "malmparken", name: "Malmparken", x: 247, y: 393 },
    { id: "skovlunde", name: "Skovlunde", x: 226, y: 374 },
    { id: "måløv", name: "Måløv", x: 206, y: 355 },
    { id: "kildedal", name: "Kildedal", x: 187, y: 337 },
    { id: "stenløse", name: "Stenløse", x: 169, y: 320 },
    { id: "egedal", name: "Egedal", x: 152, y: 304 },
    { id: "veksø", name: "Veksø", x: 136, y: 288 },
    { id: "ølstykke", name: "Ølstykke", x: 120, y: 273 },
    { id: "vinge", name: "Vinge", x: 104, y: 258 },
    { id: "frederikssund", name: "Frederikssund", x: 90, y: 243 },
    // Ringbanen (gult loop omkring centrum) + Hareskov-grenen mod Farum
    { id: "nørrebro", name: "Nørrebro", x: 445, y: 460 },
    { id: "fuglebakken", name: "Fuglebakken", x: 422, y: 485 },
    { id: "grøndal", name: "Grøndal", x: 402, y: 508 },
    { id: "kb hallen", name: "KB Hallen", x: 312, y: 608 },
    { id: "ålholm", name: "Ålholm", x: 314, y: 631 },
    { id: "vigerslev allé", name: "Vigerslev Allé", x: 425, y: 688 },
    { id: "københavn syd", name: "København Syd", x: 540, y: 843 },
    { id: "dybbølsbro", name: "Dybbølsbro", x: 618, y: 598 },
    { id: "bispebjerg", name: "Bispebjerg", x: 452, y: 438 },
    { id: "ryparken", name: "Ryparken", x: 562, y: 417 },
    { id: "emdrup", name: "Emdrup", x: 527, y: 392 },
    { id: "dyssegård", name: "Dyssegård", x: 497, y: 372 },
    { id: "vangede", name: "Vangede", x: 472, y: 354 },
    { id: "stengården", name: "Stengården", x: 447, y: 336 },
    { id: "buddinge", name: "Buddinge", x: 425, y: 320 },
    { id: "bagsværd", name: "Bagsværd", x: 400, y: 297 },
    { id: "skovbrynet", name: "Skovbrynet", x: 378, y: 280 },
    { id: "kildebakke", name: "Kildebakke", x: 430, y: 330 },
    { id: "hareskov", name: "Hareskov", x: 356, y: 263 },
    { id: "furesø", name: "Furesø", x: 330, y: 246 },
    { id: "farum", name: "Farum", x: 300, y: 228 },
    { id: "værløse", name: "Værløse", x: 315, y: 238 },
    // Køge Bugt-banen (lilla linje ned mod sydvest)
    { id: "sydhavn", name: "Sydhavn", x: 568, y: 790 },
    { id: "sjælør", name: "Sjælør", x: 555, y: 815 },
    { id: "åmarken", name: "Åmarken", x: 528, y: 873 },
    { id: "friheden", name: "Friheden", x: 515, y: 901 },
    { id: "avedøre", name: "Avedøre", x: 502, y: 926 },
    { id: "brøndby strand", name: "Brøndby Strand", x: 487, y: 951 },
    { id: "vallensbæk", name: "Vallensbæk", x: 472, y: 976 },
    { id: "ishøj", name: "Ishøj", x: 457, y: 1001 },
    { id: "hundige", name: "Hundige", x: 445, y: 1024 },
    { id: "greve", name: "Greve", x: 432, y: 1046 },
    { id: "karlslunde", name: "Karlslunde", x: 417, y: 1068 },
    { id: "jersie", name: "Jersie", x: 402, y: 1088 },
    { id: "solrød strand", name: "Solrød Strand", x: 387, y: 1108 },
    { id: "ølby", name: "Ølby", x: 367, y: 1130 },
    { id: "køge nord", name: "Køge Nord", x: 349, y: 1148 },
    { id: "køge", name: "Køge", x: 329, y: 1168 },
  ];

  // Linjer efter DSB-kortets venstre figur. Farver efter linje/bane.
  const lines = [
    { name: "Stamlinje (Boulevardbanen)", color: "#9aa0a6", stops: ["vesterport", "nørreport", "østerport", "nordhavn", "svanemøllen", "hellerup"] },
    { name: "Forbindelse til København H", color: "#9aa0a6", stops: ["nørreport", "københavn h"] },
    { name: "Linje A (Høje Taastrup-banen)", color: "#e2001a", stops: ["københavn h", "carlsberg", "valby", "danshøj", "hvidovre", "rødovre", "brøndbyøster", "glostrup", "albertslund", "taastrup", "høje taastrup"] },
    { name: "Frederikssundbanen", color: "#f7a600", stops: ["valby", "langgade", "peter bangs vej", "flintholm", "vanløse", "jyllingevej", "husum", "islev", "herlev", "ballerup", "malmparken", "skovlunde", "måløv", "kildedal", "stenløse", "egedal", "veksø", "ølstykke", "vinge", "frederikssund"] },
    { name: "Ringbanen (linje F)", color: "#ffd400", stops: ["nørrebro", "fuglebakken", "grøndal", "flintholm", "kb hallen", "ålholm", "vigerslev allé", "københavn syd", "dybbølsbro", "bispebjerg", "ryparken", "emdrup", "dyssegård", "vangede", "stengården", "buddinge", "bagsværd", "skovbrynet", "kildebakke", "hareskov", "furesø", "farum", "værløse", "grøndal", "nørrebro"] },
    { name: "Køge Bugt-banen (linje E)", color: "#7d4e9e", stops: ["københavn h", "dybbølsbro", "sydhavn", "sjælør", "københavn syd", "åmarken", "friheden", "avedøre", "brøndby strand", "vallensbæk", "ishøj", "hundige", "greve", "karlslunde", "jersie", "solrød strand", "ølby", "køge nord", "køge"] },
    { name: "Nordbanen (linje A mod Hillerød)", color: "#0065bd", stops: ["hellerup", "bernstorffsvej", "gentofte", "jægersborg", "lyngby", "sorgenfri", "virum", "holte", "nærum", "allerød", "birkerød", "favrholm", "hillerød", "fredensborg"] },
    { name: "Kystbanen/Klampenborgbanen (linje C)", color: "#f7a600", stops: ["hellerup", "charlottenlund", "ordrup", "klampenborg", "vedbæk", "rungsted kyst", "hørsholm", "birkerød"] },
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
