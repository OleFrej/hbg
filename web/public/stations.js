/* Data for S-togsnettet: stationer med kort-koordinater i DSB-stil (skematisk),
   linjer, aliaser. Bruges både af serveren (game.js) og browseren (app.js). */
(function (root, factory) {
  const data = factory();
  if (typeof module !== "undefined" && module.exports) module.exports = data;
  else root.S_TOG_DATA = data;
})(typeof self !== "undefined" ? self : this, function () {
  // Layout inspireret af det officielle DSB S-tog kort (lodret, centrum midt på).
  // id = normaliseret navn (små bogstaver)
  const stations = [
    // Centrum / Boulevardbanen (vandret linje)
    { id: "vesterport", name: "Vesterport", x: 330, y: 420 },
    { id: "nørreport", name: "Nørreport", x: 410, y: 420 },
    { id: "østerport", name: "Østerport", x: 490, y: 420 },
    { id: "nordhavn", name: "Nordhavn", x: 570, y: 420 },
    { id: "svanemøllen", name: "Svanemøllen", x: 650, y: 420 },
    { id: "hellerup", name: "Hellerup", x: 730, y: 420 },
    { id: "københavn h", name: "København H (Hovedbanegård)", x: 410, y: 500, star: true },
    // Høje Taastrup-banen (vest, ned til venstre)
    { id: "carlsberg", name: "Carlsberg", x: 345, y: 525 },
    { id: "valby", name: "Valby", x: 270, y: 535 },
    { id: "danshøj", name: "Danshøj", x: 205, y: 550 },
    { id: "hvidovre", name: "Hvidovre", x: 150, y: 570 },
    { id: "rødovre", name: "Rødovre", x: 108, y: 595 },
    { id: "brøndbyøster", name: "Brøndbyøster", x: 80, y: 625 },
    { id: "glostrup", name: "Glostrup", x: 62, y: 660 },
    { id: "albertslund", name: "Albertslund", x: 50, y: 700 },
    { id: "taastrup", name: "Taastrup", x: 45, y: 745 },
    { id: "høje taastrup", name: "Høje Taastrup", x: 45, y: 795 },
    // Frederikssundbanen (op til venstre, tværs over toppen)
    { id: "langgade", name: "Langgade", x: 240, y: 495 },
    { id: "peter bangs vej", name: "Peter Bangs Vej", x: 215, y: 450 },
    { id: "flintholm", name: "Flintholm", x: 205, y: 405 },
    { id: "vanløse", name: "Vanløse", x: 198, y: 358 },
    { id: "jyllingevej", name: "Jyllingevej", x: 198, y: 312 },
    { id: "husum", name: "Husum", x: 208, y: 268 },
    { id: "islev", name: "Islev", x: 223, y: 232 },
    { id: "herlev", name: "Herlev", x: 250, y: 202 },
    { id: "ballerup", name: "Ballerup", x: 298, y: 182 },
    { id: "malmparken", name: "Malmparken", x: 348, y: 178 },
    { id: "skovlunde", name: "Skovlunde", x: 398, y: 188 },
    { id: "måløv", name: "Måløv", x: 443, y: 203 },
    { id: "kildedal", name: "Kildedal", x: 488, y: 218 },
    { id: "stenløse", name: "Stenløse", x: 538, y: 230 },
    { id: "egedal", name: "Egedal", x: 588, y: 236 },
    { id: "veksø", name: "Veksø", x: 638, y: 233 },
    { id: "ølstykke", name: "Ølstykke", x: 688, y: 223 },
    { id: "vinge", name: "Vinge", x: 733, y: 208 },
    { id: "frederikssund", name: "Frederikssund", x: 778, y: 188 },
    // Ringbanen + Hareskovbanen (stort loop omkring centrum)
    { id: "nørrebro", name: "Nørrebro", x: 410, y: 335 },
    { id: "fuglebakken", name: "Fuglebakken", x: 352, y: 342 },
    { id: "grøndal", name: "Grøndal", x: 295, y: 350 },
    { id: "kb hallen", name: "KB Hallen", x: 192, y: 455 },
    { id: "ålholm", name: "Ålholm", x: 198, y: 505 },
    { id: "vigerslev allé", name: "Vigerslev Allé", x: 240, y: 552 },
    { id: "københavn syd", name: "København Syd", x: 425, y: 745 },
    { id: "bispebjerg", name: "Bispebjerg", x: 470, y: 370 },
    { id: "ryparken", name: "Ryparken", x: 545, y: 345 },
    { id: "emdrup", name: "Emdrup", x: 605, y: 335 },
    { id: "dyssegård", name: "Dyssegård", x: 655, y: 350 },
    { id: "vangede", name: "Vangede", x: 695, y: 375 },
    { id: "stengården", name: "Stengården", x: 720, y: 410 },
    { id: "buddinge", name: "Buddinge", x: 735, y: 450 },
    { id: "bagsværd", name: "Bagsværd", x: 740, y: 490 },
    { id: "skovbrynet", name: "Skovbrynet", x: 730, y: 530 },
    { id: "kildebakke", name: "Kildebakke", x: 700, y: 565 },
    { id: "hareskov", name: "Hareskov", x: 655, y: 595 },
    { id: "farum", name: "Farum", x: 590, y: 615 },
    { id: "furesø", name: "Furesø", x: 525, y: 625 },
    { id: "værløse", name: "Værløse", x: 460, y: 625 },
    // Køge Bugt-banen (lige ned sydpå)
    { id: "dybbølsbro", name: "Dybbølsbro", x: 365, y: 565 },
    { id: "sydhavn", name: "Sydhavn", x: 390, y: 625 },
    { id: "sjælør", name: "Sjælør", x: 408, y: 685 },
    { id: "åmarken", name: "Åmarken", x: 435, y: 800 },
    { id: "friheden", name: "Friheden", x: 442, y: 855 },
    { id: "avedøre", name: "Avedøre", x: 446, y: 910 },
    { id: "brøndby strand", name: "Brøndby Strand", x: 420, y: 955 },
    { id: "vallensbæk", name: "Vallensbæk", x: 375, y: 985 },
    { id: "ishøj", name: "Ishøj", x: 325, y: 1005 },
    { id: "hundige", name: "Hundige", x: 275, y: 1010 },
    { id: "greve", name: "Greve", x: 225, y: 1000 },
    { id: "karlslunde", name: "Karlslunde", x: 180, y: 980 },
    { id: "jersie", name: "Jersie", x: 140, y: 950 },
    { id: "solrød strand", name: "Solrød Strand", x: 110, y: 910 },
    { id: "ølby", name: "Ølby", x: 90, y: 865 },
    { id: "køge nord", name: "Køge Nord", x: 82, y: 815 },
    { id: "køge", name: "Køge", x: 82, y: 765 },
    // Nordlige loop: Klampenborgbanen (kysten) + Nordbanen (via Lyngby) + Hillerød-grenen
    { id: "gentofte", name: "Gentofte", x: 745, y: 320 },
    { id: "bernstorffsvej", name: "Bernstorffsvej", x: 768, y: 225 },
    { id: "charlottenlund", name: "Charlottenlund", x: 782, y: 178 },
    { id: "ordrup", name: "Ordrup", x: 790, y: 130 },
    { id: "klampenborg", name: "Klampenborg", x: 785, y: 85 },
    { id: "vedbæk", name: "Vedbæk", x: 760, y: 100 },
    { id: "rungsted kyst", name: "Rungsted Kyst", x: 725, y: 118 },
    { id: "hørsholm", name: "Hørsholm", x: 685, y: 140 },
    { id: "birkerød", name: "Birkerød", x: 645, y: 165 },
    { id: "holte", name: "Holte", x: 610, y: 195 },
    { id: "virum", name: "Virum", x: 618, y: 240 },
    { id: "sorgenfri", name: "Sorgenfri", x: 630, y: 285 },
    { id: "jægersborg", name: "Jægersborg", x: 650, y: 330 },
    { id: "lyngby", name: "Lyngby", x: 680, y: 375 },
    { id: "nærum", name: "Nærum", x: 585, y: 150 },
    { id: "allerød", name: "Allerød", x: 565, y: 105 },
    { id: "hillerød", name: "Hillerød", x: 550, y: 60 },
    { id: "favrholm", name: "Favrholm", x: 580, y: 35 },
    { id: "fredensborg", name: "Fredensborg", x: 615, y: 20 },
  ];

  // Linjer i DSB-stil. Farver efter bane.
  const lines = [
    { name: "Boulevardbanen", color: "#888", stops: ["vesterport", "nørreport", "østerport", "nordhavn", "svanemøllen", "hellerup"] },
    { name: "Forbindelse til København H", color: "#888", stops: ["nørreport", "københavn h"] },
    { name: "Høje Taastrup-banen", color: "#e2001a", stops: ["københavn h", "carlsberg", "valby", "danshøj", "hvidovre", "rødovre", "brøndbyøster", "glostrup", "albertslund", "taastrup", "høje taastrup"] },
    { name: "Frederikssundbanen", color: "#0065bd", stops: ["valby", "langgade", "peter bangs vej", "flintholm", "vanløse", "jyllingevej", "husum", "islev", "herlev", "ballerup", "malmparken", "skovlunde", "måløv", "kildedal", "stenløse", "egedal", "veksø", "ølstykke", "vinge", "frederikssund"] },
    { name: "Ringbanen", color: "#f7a600", stops: ["nørrebro", "fuglebakken", "grøndal", "flintholm", "kb hallen", "ålholm", "vigerslev allé", "københavn syd", "bispebjerg", "ryparken", "emdrup", "dyssegård", "vangede", "stengården", "buddinge", "bagsværd", "skovbrynet", "kildebakke", "hareskov", "farum", "furesø", "værløse", "grøndal", "nørrebro"] },
    { name: "Køge Bugt-banen", color: "#00a94f", stops: ["københavn h", "dybbølsbro", "sydhavn", "sjælør", "københavn syd", "åmarken", "friheden", "avedøre", "brøndby strand", "vallensbæk", "ishøj", "hundige", "greve", "karlslunde", "jersie", "solrød strand", "ølby", "køge nord", "køge"] },
    { name: "Klampenborgbanen", color: "#e2001a", stops: ["hellerup", "gentofte", "bernstorffsvej", "charlottenlund", "ordrup", "klampenborg", "vedbæk", "rungsted kyst", "hørsholm", "birkerød", "holte"] },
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
