---
name: Racing Performance System
colors:
  surface: '#111414'
  surface-dim: '#111414'
  surface-bright: '#373a3a'
  surface-container-lowest: '#0c0f0f'
  surface-container-low: '#191c1c'
  surface-container: '#1d2020'
  surface-container-high: '#282a2b'
  surface-container-highest: '#333536'
  on-surface: '#e1e3e3'
  on-surface-variant: '#bcc9c7'
  inverse-surface: '#e1e3e3'
  inverse-on-surface: '#2e3131'
  outline: '#869392'
  outline-variant: '#3d4948'
  surface-tint: '#5fd9d3'
  primary: '#5fd9d3'
  on-primary: '#003735'
  primary-container: '#02a29d'
  on-primary-container: '#00302e'
  inverse-primary: '#006a66'
  secondary: '#c6c6c6'
  on-secondary: '#2f3131'
  secondary-container: '#454747'
  on-secondary-container: '#b5b5b5'
  tertiary: '#c4c7c7'
  on-tertiary: '#2d3131'
  tertiary-container: '#8e9191'
  on-tertiary-container: '#262a2a'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#7ef6ef'
  primary-fixed-dim: '#5fd9d3'
  on-primary-fixed: '#00201f'
  on-primary-fixed-variant: '#00504d'
  secondary-fixed: '#e2e2e2'
  secondary-fixed-dim: '#c6c6c6'
  on-secondary-fixed: '#1a1c1c'
  on-secondary-fixed-variant: '#454747'
  tertiary-fixed: '#e0e3e2'
  tertiary-fixed-dim: '#c4c7c7'
  on-tertiary-fixed: '#181c1c'
  on-tertiary-fixed-variant: '#434747'
  background: '#111414'
  on-background: '#e1e3e3'
  surface-variant: '#333536'
typography:
  headline-xl:
    fontFamily: Montserrat
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Montserrat
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Montserrat
    fontSize: 24px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Montserrat
    fontSize: 20px
    fontWeight: '600'
    lineHeight: '1.4'
  body-lg:
    fontFamily: Montserrat
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Montserrat
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-tech:
    fontFamily: JetBrains Mono
    fontSize: 14px
    fontWeight: '500'
    lineHeight: '1.0'
    letterSpacing: 0.05em
  label-sm:
    fontFamily: Montserrat
    fontSize: 12px
    fontWeight: '600'
    lineHeight: '1.2'
spacing:
  base: 4px
  xs: 8px
  sm: 16px
  md: 24px
  lg: 48px
  xl: 80px
  grid-margin: 24px
  grid-gutter: 16px
---

## Brand & Style

Tento dizajn systém stelesňuje precíznosť, rýchlosť a technologickú nadvládu vrcholového motoršportu. Vizuálna identita je postavená na konraste medzi hlbokými, technickými tmavými tónmi a luminiscenčnou energiou tyrkysovej farby.

Cieľovou skupinou sú profesionáli a nadšenci, ktorí vyžadujú výkon, analytickú presnosť a prémiovú kvalitu. Estetika kombinuje **minimalizmus** s prvkami **technického inžinierstva**. Výsledkom je rozhranie, ktoré pôsobí ako digitálny kokpit moderného pretekárskeho špeciálu — čisté, účelné a nekompromisné. Charakteristickým prvkom sú jemné mriežkové vzory a technické linky, ktoré definujú štruktúru informácií.

## Colors

Farebná paleta je optimalizovaná pre prostredie s nízkym osvetlením, čím maximalizuje vizuálny dopad primárneho akcentu.

*   **Primary (#00A19C):** Vibrantná tyrkysová (Petronas Teal). Používa sa výhradne na kľúčové interakcie, indikátory stavu a dôležité technické dáta.
*   **Surface Deep (#121414):** Primárne pozadie aplikácie. Hlboká grafitová, ktorá znižuje únavu očí a vytvára luxusný dojem.
*   **Surface Elevated (#1E2222):** Sekundárna vrstva pre karty a komponenty, definujúca hĺbku v tmavom režime.
*   **Typography High-Emphasis (#F8F9F9):** Čistá biela s jemným chladným nádychom pre maximálnu čitateľnosť kritických informácií.
*   **Accent Lines (#2A3030):** Tmavosivá pre mriežky a deliace čiary, ktoré evokujú technické výkresy.

## Typography

Typografia využíva geometrickú čistotu písma **Montserrat** pre hlavný obsah a nadpisy, čím evokuje moderné inžinierstvo. Doplnkové písmo **JetBrains Mono** (monospaced) sa používa pre telemetrické dáta, číselné hodnoty a technické štítky, čo pridáva autentický "data-driven" pocit.

Všetky nadpisy v slovenskom jazyku by mali dbať na správne umiestnenie diakritiky pri zachovaní tesnejšieho prekladu (kerning). Pre technické údaje používajte výhradne uppercase štýl s mierne zväčšeným prekladom znakov.

## Layout & Spacing

Tento dizajn systém využíva **8-pixelový grid systém** pre konzistentný rytmus. Layout je definovaný 12-stĺpcovou flexibilnou mriežkou pre desktop a 4-stĺpcovou pre mobilné zariadenia.

Kľúčovým vizuálnym prvkom sú horizontálne a vertikálne vodiace linky (hrúbka 1px, farba Accent Lines), ktoré vizuálne rozdeľujú sekcie a vytvárajú dojem technickej precíznosti. Odsadenia (padding/margin) by mali byť prísne zarovnané na násobky základnej jednotky (4px/8px), aby sa zachoval "inžiniersky" poriadok. Na desktope využívame štedrejšie biele (resp. tmavé) miesto na okrajoch pre prémiový pocit.

## Elevation & Depth

V prostredí s tmavým povrchom sa namiesto tieňov spoliehame na **tonálne vrstvenie** a **mikro-linky**.

1.  **Základná úroveň:** Surface Deep (#121414) – hlavné plátno.
2.  **Zvýšená úroveň:** Surface Elevated (#1E2222) – používa sa pre karty, modálne okná a bočné panely.
3.  **Ohraničenie:** Namiesto tieňov používame 1px border s farbou Accent Lines pre jasné oddelenie komponentov.
4.  **Interakcia:** Pri vznášaní (hover) nad prvkom sa využíva jemná žiara (glow) v primárnej tyrkysovej farbe s nízkou opacitou (10-15%), čo simuluje podsvietenie prístrojovej dosky.

## Shapes

Tento dizajn systém striktne využíva **ostré hrany (Sharp)**. Nulový rádius zaoblenia komunikuje precíznosť, technologickú nekompromisnosť a industriálny charakter.

Všetky tlačidlá, vstupné polia a kontajnery sú pravouhlé. Výnimkou môžu byť len kruhové indikátory pre stavové diódy alebo avatary. Táto voľba vizuálne odlišuje produkt od bežných spotrebiteľských aplikácií a radí ho do kategórie profesionálnych nástrojov (pro-grade tools).

## Components

*   **Buttons:** Primárne tlačidlá majú plnú tyrkysovú výplň (#00A19C) s čiernym textom pre maximálny kontrast. Sekundárne tlačidlá majú len 1px tyrkysový border a biely text.
*   **Input Fields:** Tmavé pozadie s jemným spodným ohraničením. Pri fokuse sa spodná linka zmení na tyrkysovú. Label je vždy v monospaced písme nad poľom.
*   **Cards:** Ostré hrany, pozadie Surface Elevated, jemný 1px border. V hornom rohu môže byť umiestnený technický identifikátor (napr. sériové číslo komponentu v monospaced písme).
*   **Chips / Badges:** Malé obdĺžnikové štítky s vysokým kontrastom. Používajte ich na kategorizáciu dát (napr. "SENSORS", "ENGINE", "TIRES").
*   **Technical Accents:** Použitie 45-stupňových skosených rohov v dekoratívnych prvkoch mriežky alebo v rohoch vybraných kontajnerov pre umocnenie aero-dynamického vzhľadu.
*   **Data Visualization:** Grafy používajú výhradne primárnu tyrkysovú farbu na tmavom pozadí s pomocnými linkami v nízkej opacite.