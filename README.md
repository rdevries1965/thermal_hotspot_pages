# Thermal Hotspot — openbare kaartschil

Deze repository is **uitsluitend** bedoeld voor de openbare, statische website van het Thermal Hotspot-project rond EHHV. Broncode, IGC-bestanden, vliegidentiteiten, routes en exacte privé-hotspotcoördinaten staan **niet** in deze repository.

## Huidige openbare website — onderzoeksdashboard fase 4e (30 november 2026)

De openbare `index.html` toont de Kadaster/PDOK-kaart rond EHHV, de 15-km-studiecirkel en uitsluitend **globale, niet-geografische cohortcijfers** uit fasen 4c/4d: historische IGC-aantallen, detector-A-episodetotalen, totaal aantal privékaartclusters en een histogram zonder cluster-ID's of coördinaten. Het is geen voorspelling van thermiekkans en niet voor navigatie.

De echte interactieve fase-4e-clusterkaart met filters voor episodes, verschillende vluchten en vliegdagen is **niet** op GitHub Pages gepubliceerd. De publieke site verwijst naar de GitHub Actions-run met de tijdelijke privépreview. Toegang tot dit artifact vereist autorisatie voor de privé-repository; de HTML moet lokaal worden uitgepakt en geopend. De link vervalt bij het verstrijken van de artifact-retentie.

**Geen** private GoZC-clustercoördinaten, individuele IGC-bestanden, vlieg-/pilootidentificaties, datums of exacte routes mogen aan deze openbare repository worden toegevoegd. Een noindex-tag schermt de publieke site niet af. [Private bronrepository](https://github.com/rdevries1965/thermal_hotspot) en [Draft PR #5](https://github.com/rdevries1965/thermal_hotspot/pull/5) blijven gescheiden van publieke hosting.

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
