/* Frontend: tegner S-tog kortet og håndterer spillet mod serverens API. */
(function () {
  const D = window.S_TOG_DATA;
  const byId = {};
  D.stations.forEach(s => (byId[s.id] = s));

  const mapEl = document.getElementById("map");
  const statusEl = document.getElementById("status");
  const logEl = document.getElementById("log");
  const inputEl = document.getElementById("stationInput");
  const diffEl = document.getElementById("difficulty");

  let state = null;

  // --- Byg SVG-kortet ---
  function buildMap() {
    const NS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(NS, "svg");
    svg.setAttribute("viewBox", "40 0 900 1210");

    for (const line of D.lines) {
      const pts = line.stops.map(id => `${byId[id].x},${byId[id].y}`).join(" ");
      const poly = document.createElementNS(NS, "polyline");
      poly.setAttribute("points", pts);
      poly.setAttribute("fill", "none");
      poly.setAttribute("stroke", line.color);
      poly.setAttribute("stroke-width", 4);
      poly.setAttribute("stroke-linejoin", "round");
      poly.setAttribute("opacity", 0.85);
      svg.appendChild(poly);
    }

    for (const s of D.stations) {
      const g = document.createElementNS(NS, "g");
      g.setAttribute("class", "station" + (s.star ? " hoved" : ""));
      g.dataset.id = s.id;
      const c = document.createElementNS(NS, "circle");
      c.setAttribute("cx", s.x); c.setAttribute("cy", s.y);
      c.setAttribute("r", s.star ? 10 : 6);
      g.appendChild(c);
      const t = document.createElementNS(NS, "text");
      t.setAttribute("x", s.x + 9); t.setAttribute("y", s.y + 3);
      t.textContent = s.name;
      g.appendChild(t);
      const title = document.createElementNS(NS, "title");
      title.textContent = s.name;
      g.appendChild(title);
      g.addEventListener("click", () => {
        inputEl.value = s.name;
        sendMove(s.name);
      });
      svg.appendChild(g);
    }
    mapEl.appendChild(svg);
  }

  // --- Fremhæv valgte stationer på kortet ---
  function highlight() {
    document.querySelectorAll(".station").forEach(g => {
      g.classList.remove("last-player", "last-computer", "win-glow");
    });
    if (!state) return;
    const mark = (navn, cls) => {
      if (!navn) return;
      const id = Object.keys(byId).find(k => byId[k].name === navn);
      if (id) {
        const g = mapEl.querySelector(`[data-id="${CSS.escape(id)}"]`);
        if (g) { g.classList.add(cls); if (state.over) g.classList.add("win-glow"); }
      }
    };
    mark(state.lastPlayer, "last-player");
    if (!state.lastComputerInvalid) mark(state.lastComputer, "last-computer");
  }

  function render() {
    highlight();
    logEl.innerHTML = "";
    if (!state) { statusEl.textContent = "Start et spil for at begynde."; statusEl.className = "status"; return; }
    for (const line of state.log) {
      const li = document.createElement("li");
      li.textContent = line;
      if (line.startsWith("Du:")) li.className = line.includes("TABT") ? "bad" : "player";
      else if (line.startsWith("Computer:")) li.className = line.includes("VUNDET") ? "good" : "computer";
      logEl.appendChild(li);
    }
    logEl.scrollTop = logEl.scrollHeight;
    if (state.over) {
      if (state.winner === "player") {
        statusEl.textContent = "🎉 DU HAR VUNDET!";
        statusEl.className = "status win";
      } else {
        statusEl.textContent = "😞 DU HAR TABT!";
        statusEl.className = "status lose";
      }
    } else {
      statusEl.textContent = `Din tur — sværhedsgrad ${state.difficulty}`;
      statusEl.className = "status";
    }
  }

  async function api(path, body) {
    const res = await fetch(path, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body || {}),
    });
    return res.json();
  }

  async function startGame() {
    const grad = parseInt(diffEl.value, 10);
    if (isNaN(grad) || grad < 0 || grad > 100) {
      statusEl.textContent = "Sværhedsgrad skal være 0-100.";
      statusEl.className = "status lose";
      return;
    }
    const r = await api("/api/start", { difficulty: grad });
    if (r.error) { statusEl.textContent = r.error; return; }
    state = r.state;
    render();
  }

  async function sendMove(station) {
    if (!state || state.over) return;
    const r = await api("/api/move", { station });
    if (r.error) { statusEl.textContent = r.error; return; }
    state = r.state;
    render();
  }

  document.getElementById("startBtn").addEventListener("click", startGame);
  document.getElementById("moveBtn").addEventListener("click", () => {
    const v = inputEl.value.trim();
    if (v) { sendMove(v); inputEl.value = ""; }
  });
  inputEl.addEventListener("keydown", e => {
    if (e.key === "Enter") { const v = inputEl.value.trim(); if (v) { sendMove(v); inputEl.value = ""; } }
  });

  buildMap();
  render();
})();
