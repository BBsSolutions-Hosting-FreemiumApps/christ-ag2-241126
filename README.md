# Christenen in Nederland

Vernieuwde, statische en redactionele uitvoering van [christeneninnederland.nl](https://christeneninnederland.nl), opgebouwd met schone semantische HTML5, modulaire CSS en lichte vanilla JavaScript zonder externe frameworks.

## Kenmerken

![Preview](preview.png)


- **1-op-1 behoud van inhoud:** Alle bestaande koppen, teksten, citaten, tijdlijnen, berichten en interne/externe verwijzingen zijn ongewijzigd overgenomen.
- **Tijdloos redactioneel ontwerp:** Gezet in *Newsreader* (koppen en citaten) en *Inter* (broodtekst en navigatie) op een warm papieren kleurenpalet met subtiele haarlijnen en rustige leesbreedtes.
- **Direct geschikt voor GitHub Pages:** Alle HTML-pagina's staan in de hoofdmap en gebruiken uitsluitend relatieve paden zonder leidende slashes.

## Mappenstructuur

```text
.
├── index.html                                    # Startpagina
├── over.html                                     # Over ons, missie, waarden & geschiedenis
├── berichten.html                                # Berichtenoverzicht met rubrieksfilter
├── netwerk.html                                  # Netwerk & Bijbel onderzoek
├── my-timeline.html                              # Tijdlijnoverzicht (My Timeline)
├── claude-timeline.html                          # Chronologie Sumer, Babylon & de Bijbel
├── contact.html                                  # Contactgegevens, formulier & veelgestelde vragen
├── herstart-van-christenen-in-nederland.html     # Artikelpagina
├── zo-heb-je-de-bijbel-nog-nooit-gelezen.html    # Artikelpagina
├── elohim-yhwh-studiebijbel.html                 # Artikelpagina
├── css/
│   ├── base.css                                  # Ontwerptokens, typografie, masthead & colofon
│   └── editorial.css                             # Redactionele secties, stramienen & componenten
└── js/
    └── main.js                                   # Mobiel menu, foto-lightbox, filters & formulieren
```

## Publiceren via GitHub Pages

1. Push deze repository naar GitHub.
2. Ga in GitHub naar **Settings → Pages**.
3. Kies onder **Source** voor **Deploy from a branch**, selecteer `main` (of `master`) en de map `/ (root)`.
4. Sla op; de website werkt direct zonder extra build-stap.
