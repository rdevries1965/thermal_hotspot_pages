# Thermal Hotspot — openbare kaartschil

Deze repository is **uitsluitend** bedoeld voor de openbare, statische website van het Thermal Hotspot-project rond EHHV. Broncode, IGC-bestanden, vliegidentiteiten, routes en exacte privé-hotspotcoördinaten staan **niet** in deze repository.

## Wat staat er nu online na activering van GitHub Pages?

Alleen `index.html`: Kadaster/PDOK-achtergrond, publieke EHHV-marker en de 15-km-onderzoeksradius. **Geen** 113 private GoZC-clusters, geen werkelijk gedetecteerde thermiekbronlocaties, geen navigatieadvies.

## GitHub Pages activeren

1. Open [Settings → Pages](https://github.com/rdevries1965/thermal_hotspot_pages/settings/pages).
2. Onder **Build and deployment**, kies **Deploy from a branch**.
3. Kies branch **main**, folder **/(root)** en klik **Save**.
4. De standaard URL wordt `https://rdevries1965.github.io/thermal_hotspot_pages/`. Controleer eerst of de kaart goed opent.
5. Het `CNAME`-bestand met `thermal-hotspot.rdevries.info` is al opgenomen in deze repository. Controleer in de Pages-instellingen dat dit als **Custom domain** verschijnt; zo niet, vul de hostnaam daar alsnog in en sla hem op.
6. Voeg in **STRATO DNS** uitsluitend het CNAME-record voor host `thermal-hotspot` toe met doel `rdevries1965.github.io`. Raak NS/MX of andere bestaande webapp-records niet aan.
7. Controleer het GitHub Pages DNS-statusscherm, geldige TLS-certificaat en schakel **Enforce HTTPS** in. Daarna controleer de kaart op desktop en Android.

**Privacy:** GitHub Pages is een **publieke** website, ook wanneer de bron elders privé is. Nooit rechtstreeks private GoZC-rapporten, `hotspots.geojson`, IGC's of pilotnamen in deze repository plaatsen. Echte locaties pas publiceren na een afzonderlijke privacyreview en een uitdrukkelijk goedgekeurde publieke, voldoende geaggregeerde export.

De geautoriseerde private analyse en programmabronnen blijven in de afzonderlijke privé-repository `rdevries1965/thermal_hotspot`.
