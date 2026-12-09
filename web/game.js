/* Spillogik for HOVEDBANEGÅRD (webudgaven) — samme regler som Python-versionen. */
const DATA = require("./public/stations.js");

const VALID = new Set(DATA.stations.map(s => s.id));
const ALIAS = DATA.alias;
const HOVED = new Set(DATA.hovedbanegårdAlias);

function normaliser(navn) {
  return String(navn || "").trim().toLowerCase().replace(/\s+/g, " ");
}

function erHovedbanegård(navn) {
  return HOVED.has(normaliser(navn));
}

function erSTogStation(navn) {
  let n = normaliser(navn);
  n = normaliser(ALIAS[n] || n);
  return VALID.has(n);
}

function canonical(navn) {
  let n = normaliser(navn);
  n = normaliser(ALIAS[n] || n);
  const s = DATA.stations.find(st => st.id === n);
  return s ? s.name : String(navn).trim();
}

function createGame(difficulty) {
  return {
    difficulty,
    over: false,
    winner: null,          // "player" | "computer"
    lastPlayer: null,      // navn på sidste station spilleren sagde
    lastComputer: null,    // navn på sidste station computeren sagde
    lastComputerInvalid: false,
    log: [`Sværhedsgrad ${difficulty}. Du starter!`],
  };
}

function computerSiger(state) {
  const grad = state.difficulty;
  if (grad < 20 && Math.random() * 100 < (20 - grad)) {
    return { navn: DATA.ikkeS[Math.floor(Math.random() * DATA.ikkeS.length)], invalid: true };
  }
  if (Math.random() * 100 < grad) {
    return { navn: "Hovedbanegård", invalid: false, hoved: true };
  }
  const kandidater = DATA.stations.filter(
    s => s.id !== "københavn h" && s.name !== state.lastComputer
  );
  const valgt = kandidater[Math.floor(Math.random() * kandidater.length)];
  return { navn: valgt.name, invalid: false };
}

function playerMove(state, station) {
  if (state.over) return { state, events: ["Spillet er allerede slut"] };
  const events = [];
  const n = normaliser(station);
  if (!n) return { state, events: ["Skriv venligst en station"] };

  if (erHovedbanegård(n)) {
    state.over = true;
    state.winner = "player";
    state.lastPlayer = "Hovedbanegård";
    events.push("Du sagde Hovedbanegård — DU HAR VUNDET!");
    state.log.push("Du: Hovedbanegård — DU HAR VUNDET!");
    return { state, events };
  }
  if (!erSTogStation(n)) {
    state.over = true;
    state.winner = "computer";
    state.lastPlayer = canonical(n);
    events.push(`'${canonical(n)}' er ikke på S-togsnettet — DU HAR TABT!`);
    state.log.push(`Du: ${canonical(n)} — ikke en S-togsstation. DU HAR TABT!`);
    return { state, events };
  }

  state.lastPlayer = canonical(n);
  events.push(`Du sagde: ${canonical(n)}`);
  state.log.push(`Du: ${canonical(n)}`);

  // Computerens tur
  const c = computerSiger(state);
  state.lastComputer = c.navn;
  state.lastComputerInvalid = !!c.invalid;
  if (c.hoved) {
    state.over = true;
    state.winner = "computer";
    events.push("Computeren sagde Hovedbanegård — DU HAR TABT!");
    state.log.push("Computer: Hovedbanegård — DU HAR TABT!");
  } else if (c.invalid) {
    state.over = true;
    state.winner = "player";
    events.push(`Computeren sagde '${c.navn}', som ikke er på S-togsnettet — DU HAR VUNDET!`);
    state.log.push(`Computer: ${c.navn} — ikke en S-togsstation. DU HAR VUNDET!`);
  } else {
    events.push(`Computeren siger: ${c.navn}`);
    state.log.push(`Computer: ${c.navn}`);
  }
  return { state, events };
}

module.exports = { createGame, playerMove, erSTogStation, erHovedbanegård, canonical, normaliser };
