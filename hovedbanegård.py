#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
HOVEDBANEGÅRD — et command-line spil.

Regler:
  * Computeren og spilleren skiftes til at nævne navnet på en station
    på S-togsnettet i København.
  * Den første, der siger "Hovedbanegård", har vundet.
  * Siger man en station, der IKKE er på S-togsnettet, har man tabt med det samme.
  * Ved start vælger spilleren en sværhedsgrad (0-100), som er sandsynligheden
    for, at computeren siger "Hovedbanegård" på sin tur.
  * Hvis sværhedsgraden er mindre end 20, er der (20 - sværhedsgrad)% chance
    for, at computeren siger en station, der ikke er på S-togsnettet — og
    dermed taber.

Stationslisten følger de nuværende S-togsstationer på S-banen (jf. DSB/Wikipedia).
"""

import random
import sys

# Alle nuværende stationer på S-togsnettet i København (store og små bogstaver ignoreres).
S_TOG_STATIONER = [
    # Høje Taastrup-banen + Frederikssundbanen (vestgående)
    "Høje Taastrup", "Taastrup", "Albertslund", "Glostrup", "Brøndbyøster",
    "Rødovre", "Hvidovre", "Danshøj", "Valby", "Carlsberg", "Langgade",
    "Peter Bangs Vej", "Flintholm", "Vanløse", "Jyllingevej", "Husum", "Islev",
    "Herlev", "Ballerup", "Malmparken", "Skovlunde", "Måløv", "Kildedal",
    "Stenløse", "Egedal", "Veksø", "Ølstykke", "Vinge", "Frederikssund",
    # Ringbanen
    "Nørrebro", "Fuglebakken", "Grøndal", "KB Hallen", "Ålholm",
    "Vigerslev Allé", "Bispebjerg", "Ryparken", "Emdrup", "Dyssegård",
    "Vangede", "Stengården", "Buddinge", "Bagsværd", "Skovbrynet",
    "Kildebakke", "Hareskov", "Farum", "Furesø", "Værløse",
    # Boulevardbanen (centrum)
    "Vesterport", "Nørreport", "Østerport", "Nordhavn", "Svanemøllen",
    "København H", "Dybbølsbro",
    # Køge Bugt-banen (sydgående)
    "Sydhavn", "Sjælør", "København Syd", "Åmarken", "Friheden", "Avedøre",
    "Brøndby Strand", "Vallensbæk", "Ishøj", "Hundige", "Greve", "Karlslunde",
    "Jersie", "Solrød Strand", "Ølby", "Køge", "Køge Nord",
    # Nordbanen + Klampenborgbanen (nordgående)
    "Hellerup", "Gentofte", "Bernstorffsvej", "Charlottenlund", "Ordrup",
    "Klampenborg", "Vedbæk", "Rungsted Kyst", "Hørsholm", "Birkerød", "Holte",
    "Lyngby", "Jægersborg", "Sorgenfri", "Virum", "Allerød", "Nærum",
    "Hillerød", "Favrholm", "Fredensborg",
]

# Alternative navne der også gælder for Hovedbanegården.
HOVEDBANEGÅRD_ALIAS = {
    "hovedbanegård", "hovedbanen", "hovedbanegården",
    "københavn h", "kbh h", "copenhagen h", "københavn hovedbanegård",
}

# Alternative navne for et par velkendte stationer.
ALIAS = {
    "ny ellebjerg": "København Syd",
    "københavn syd": "København Syd",
}

# Stationer der IKKE er på S-togsnettet (metro, regionaltog, andre byer).
# Computeren kan komme til at sige en af disse ved lav sværhedsgrad.
IKKE_S_TOG_STATIONER = [
    "Fasanvej", "Frederiksberg", "Lindevang", "Solbjerg", "Forum",
    "Kongens Nytorv", "Lufthavnen", "Kastrup", "Tårnby", "Ørestad",
    "Amager Strand", "Islands Brygge", "DR Byen", "Bella Center", "Enghave",
    "Roskilde", "Helsingør", "Odense", "Aarhus", "Aalborg", "Esbjerg",
    "Slagelse", "Ringsted", "Næstved", "Holbæk", "Malmö C",
]

STATIONER_NORMALISERET = {" ".join(s.lower().split()) for s in S_TOG_STATIONER}


def normaliser(navn: str) -> str:
    """Gør et stationsnavn klar til sammenligning."""
    return " ".join(navn.strip().lower().split())


def er_hovedbanegård(navn: str) -> bool:
    n = normaliser(navn)
    return n in HOVEDBANEGÅRD_ALIAS


def er_s_tog_station(navn: str) -> bool:
    n = normaliser(navn)
    n = normaliser(ALIAS.get(n, n))
    return n in STATIONER_NORMALISERET


def canonical(navn: str) -> str:
    """Returner det 'pæne' navn på stationen (til visning)."""
    n = normaliser(navn)
    n = normaliser(ALIAS.get(n, n))
    for s in S_TOG_STATIONER:
        if normaliser(s) == n:
            return s
    return navn.strip()


def spørg(prompt: str) -> str:
    """input() der afslutter pænt ved EOF (f.eks. lukket stdin) i stedet for at crashe."""
    try:
        return input(prompt)
    except EOFError:
        print("\nInput lukket — spillet afsluttes. Farvel!")
        sys.exit(0)


def hent_sværhedsgrad() -> int:
    while True:
        raw = spørg("Vælg sværhedsgrad (0-100): ").strip()
        try:
            grad = int(raw)
        except ValueError:
            print("Det skal være et helt tal mellem 0 og 100. Prøv igen.")
            continue
        if 0 <= grad <= 100:
            return grad
        print("Sværhedsgraden skal være mellem 0 og 100. Prøv igen.")


def computer_siger(sværhedsgrad: int, sidst_sagt: str | None) -> str:
    """Computeren vælger en station.

    Med sandsynlighed grad/100 siger den Hovedbanegård.
    Hvis grad < 20, er der (20 - grad)% chance for, at den siger en station,
    der ikke er på S-togsnettet (og dermed taber).
    Ellers siger den en tilfældig gyldig S-togsstation.
    """
    if sværhedsgrad < 20 and random.random() * 100 < (20 - sværhedsgrad):
        return random.choice(IKKE_S_TOG_STATIONER)
    if random.random() * 100 < sværhedsgrad:
        return "Hovedbanegård"
    kandidater = [s for s in S_TOG_STATIONER
                  if normaliser(s) != "københavn h" and s != sidst_sagt]
    return random.choice(kandidater)


def spil_en_omgang() -> None:
    print("\n" + "=" * 60)
    print("  Velkommen til HOVEDBANEGÅRD!")
    print("  Skiftes til at nævne en S-togsstation. Først til")
    print("  Hovedbanegård vinder. En ukendt station = tabt!")
    print("  Skriv 'liste' for at se alle stationer, 'afslut' for at stoppe.")
    print("=" * 60)

    grad = hent_sværhedsgrad()
    print(f"\nSværhedsgrad: {grad} -> computeren siger Hovedbanegård med "
          f"{grad}% sandsynlighed på sin tur.")
    print("Du starter!\n")

    tur = 0
    sidst_sagt = None
    while True:
        tur += 1
        if tur % 2 == 1:
            # Spillerens tur
            gæt = spørg("Din tur — nævn en S-togsstation: ").strip()
            if gæt.lower() in ("afslut", "quit", "exit"):
                print("Spillet afsluttes. Tak for kampen!")
                sys.exit(0)
            if gæt.lower() in ("liste", "hjælp", "?"):
                print(f"S-togsstationer ({len(S_TOG_STATIONER)} stk.): " + ", ".join(S_TOG_STATIONER))
                continue
            if not gæt:
                print("Du skal skrive noget. Prøv igen.")
                continue
            if er_hovedbanegård(gæt):
                print(f"\n*** DU sagde Hovedbanegård og har VUNDET! ***")
                return
            if not er_s_tog_station(gæt):
                print(f"\n'{gæt}' er ikke en station på S-togsnettet. DU HAR TABT!")
                return
            print(f"Du sagde: {canonical(gæt)} — gyldig station. Min tur...")
            sidst_sagt = canonical(gæt)
        else:
            # Computerens tur
            svar = computer_siger(grad, sidst_sagt)
            print(f"Computeren siger: {svar}")
            if er_hovedbanegård(svar):
                print("\n*** Computeren sagde Hovedbanegård. DU HAR TABT! ***")
                return
            if not er_s_tog_station(svar):
                print(f"\n'{svar}' er ikke en station på S-togsnettet.")
                print("*** Computeren har TABT — DU HAR VUNDET! ***")
                return
            sidst_sagt = svar


def main() -> None:
    while True:
        spil_en_omgang()
        igen = spørg("\nVil du spille igen? (ja/nej): ").strip().lower()
        if igen not in ("ja", "j", "yes", "y"):
            print("Farvel og tak for spillet!")
            break


if __name__ == "__main__":
    main()
