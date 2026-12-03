# Thermal Hotspot v5.0 Stable
Release date: 3 december 2026

Eerste technisch geaccepteerde openbare onderzoeksversie (fase 5e).
Website: https://thermal-hotspot.rdevries.info/

## Inhoud
- 9.419 historische IGC-bestanden (2024–2026), 113 geaggregeerde klimcirkelclusters, 1.327 kaart-episodes. Ongewijzigde, afzonderlijk namens GoZC vrijgegeven fase-4e-snapshot.
- PDOK/Kadaster-kaart, drie filterpresets, exacte clusterzoekactie, selectie, sortering en onderzoeksdashboard.
- Handmatig windscenario of DWD ICON-EU via Open-Meteo, datum/UTC-tijd, windprofiel, hoogte-integratie en gevoeligheid voor 1–3 m/s verticale luchtsnelheid. Kaartscenario standaard uit.
- Statische GitHub Pages-hosting met geldig TLS-certificaat en Enforce HTTPS. Geen Render-server of login.

## Bewijs van technische acceptatie
- [Chromium-regressie](https://github.com/rdevries1965/thermal_hotspot_pages/actions/runs/47065974556): desktop/mobiele viewport, filters, selectie, windberekening, reset en gesimuleerde API-fouten.
- [Live acceptatie, tweede poging](https://github.com/rdevries1965/thermal_hotspot_pages/actions/runs/47068050163/attempts/2): 3 december 2026, 15:28 UTC. HTTPS, echte PDOK-tegels, historische en actuele ICON-EU-responses (HTTP 200), productiepresets en windscenario gecontroleerd.
- Geteste frontendcommit: [95f660a](https://github.com/rdevries1965/thermal_hotspot_pages/commit/95f660a46df0ac139455748431e48fb8d56be8d3). HTML-blob f5d4c1f28a2b0623f7283da27b74ae42bed6b555. Release verandert uitsluitend documentatie en releaseautomatisering; de geteste HTML blijft exact gelijk.

## Grenzen
Stable betekent technische acceptatie op de geteste momenten. Geen garantie voor toekomstige API-beschikbaarheid, alle apparaten of alle meteorologische omstandigheden. De windscenario's schatten geen empirisch gecorrigeerde individuele bronlocaties; episodegegevens ontbreken in de aggregaten. Geen vliegactiviteitsnormalisatie of gekalibreerde thermiekkans. Wetenschappelijke status NOT_VALIDATED; niet voor navigatie. Geen publicatie van ruwe IGC's of persoonsgegevens, geen automatische vrijgave van nieuwe datasets.
