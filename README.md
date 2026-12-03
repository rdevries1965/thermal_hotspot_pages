# Thermal Hotspot v5.0 Stable — openbare onderzoekskaart

De website https://thermal-hotspot.rdevries.info/ toont de uitdrukkelijk namens GoZC vrijgegeven fase-4e-snapshot: 113 geaggregeerde klimcirkelclusters, 1.327 kaart-episodes, historische analyse van 9.419 IGC-bestanden (2024–2026). De kaart bevat uitsluitend numerieke clustercoördinaten, episodes, aantallen verschillende vluchten en dagen, gemiddelde stijgsnelheid en clusterdiameter. Geen individuele IGC-bestanden, routes, datums, registraties, piloot- of vluchtidentiteiten, toegangstokens of private analysecode.

## v5.0 Stable — 3 december 2026

Technisch geaccepteerde onderzoeksversie; [live acceptatietest (poging 2)](https://github.com/rdevries1965/thermal_hotspot_pages/actions/runs/47068050163/attempts/2) geslaagd. Zie [release notes](RELEASE_NOTES.md). De term Stable betreft uitsluitend de techniek, niet wetenschappelijke validatie of navigatie.

## Website

- `index.html`: interactieve kaart met filters voor stijgen, episodes, verschillende vluchten en dagen, zoek- en sorteerfuncties en PDOK/Kadaster-topografie.
- `onderzoek.html`: onderzoeksdashboard en beperkingen van de methodiek.
- `CNAME`: bestaande domeinnaam. GitHub Pages vanaf `main`, root. Geen Render-server of login nodig.

## Vrijgavegrens

Uitsluitend deze bestaande geaggregeerde dataset is vrijgegeven voor openbare weergave. Geen toestemming voor toekomstige datasets of publicatie van individuele vluchtgegevens. De kaart toont historische waarnemingen en geen gevalideerde thermiekbronnen of thermiekkansen. Winddrift, vliegdichtheid en pilotdiversiteit zijn niet afzonderlijk gecorrigeerd. Verschillende vluchten zijn niet noodzakelijk verschillende vliegers. **Experimenteel — niet voor navigatie.** Het feit dat de export geen directe identificatoren bevat, is geen onafhankelijke garantie tegen heridentificatie.

Beheer de onderzoekssoftware en brondata in de private repository. Geen automatische publicatie vanuit private analyseworkflows. Nieuwe geografische exports vereisen een afzonderlijke vrijgavecontrole.

## Fase 5e — gebruikersinterface en regressietest

De kaart behoudt de oorspronkelijke goedgekeurde aggregaten. De windscenario's zijn optioneel en standaard uit. Extra filters en grafieken zijn inklapbaar; één keuzemenu bepaalt de windlaag. De browser-regressietest in `.github/tests/smoke.mjs` gebruikt lokaal geladen Leaflet en gesimuleerde tegel- en meteoresponses. Hij test de bediening, niet de live beschikbaarheid van externe diensten of de wetenschappelijke validiteit. Geen extra hosting, server of API-sleutel.
