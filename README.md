# Hovedbanegård 🚆

Et spil hvor spilleren og computeren skiftes til at nævne en station på S-togsnettet i København. Først til **Hovedbanegård** vinder. Siger man en station der ikke er på S-togsnettet, taber man med det samme.

## Regler
- Sværhedsgrad 0–100 ved start = computerens % chance for at sige Hovedbanegård
- Hvis sværhedsgrad < 20: (20 − grad)% chance for at computeren siger en ugyldig station og taber

## Versioner
- `hovedbanegård.py` — command-line udgave: `python3 hovedbanegård.py`
- `web/` — Node.js webapp med klikbart S-tog kort: `cd web && node server.js` → http://localhost:3000
