# Övning 3: Det digitala parkeringsgaraget

**Frontend-utveckling (HTML5, CSS3, WCAG & SEO)**

## 📋 Introduktion & Bakgrund

Du har fått i uppdrag av kunden SmartParking AB att bygga klart deras digitala live-karta för ett parkeringsgarage. En tidigare utvecklare har påbörjat arbetet men har missat allt vad struktur, SEO och tillgänglighet heter. Sidan består just nu bara av anonyma `<div>`-boxar, saknar metadata och är helt omöjlig att navigera för en person som inte använder datormus.

Din uppgift är att städa upp källkoden så att den uppfyller moderna branschstandarder för Semantik, SEO, WCAG och ARIA.

## Din uppgift (Kravspecifikation)

### 1. Källkods-städning (Semantisk HTML5)

Kopiera "fulkoden" längst ner i detta dokument. Byt ut alla osäkra och anonyma `<div>`-taggar mot korrekta semantiska element där det passar:

- `<header>` (För sidans topp/titel)
- `<nav>` (För menyn)
- `<main>` (För garagets unika huvudinnehåll)
- `<section>` (För att dela upp kartan och informationsdelen)
- `<footer>` (För upphovsrätten längst ner)

### 2. Sökmotoroptimering (SEO)

Gör sidan sökbar för Google genom att konfigurera `<head>`-sektionen:

- Skapa en unik och beskrivande `<title>` som sätter ordet "Parkeringsgarage" tidigt.
- Lägg till en `<meta name="description">` på ca 150 tecken som sammanfattar applikationen.
- Se till att sidan har en logisk rubrikhierarki (gå från `<h1>` till `<h2>`, hoppa aldrig över en nivå).

### 3. Tillgänglighet & Interaktivitet (WCAG & ARIA)

Sidan måste gå att använda för alla, inklusive bilister med motoriska nedsättningar eller synskadade som använder skärmläsare:

- **Tangentbordsnavigation:** Byt ut parkeringsrutorna (som just nu är `<div>`) mot ett element som går att tabba till naturligt med tangentbordet utan att använda JavaScript.
- **Fokusindikering:** Se till i din CSS att det syns extremt tydligt (t.ex. med en kraftig kontrasterande outline) vilken parkeringsruta som är markerad när man använder Tab-tangenten.
- **ARIA-labels:** Eftersom bil-emojin inte förklarar allt, måste du använda `aria-label` för att skärmläsaren ska läsa upp om rutan är upptagen eller ledig (t.ex. "Parkeringsruta 1: Upptagen" eller "Parkeringsruta 2: Ledig").
- **Göm emojin:** Använd `aria-hidden="true"` på själva emojin så att skärmläsaren inte läser upp råa symboltecken.

### 4. Godkänt-kriterium: Lighthouse Audit

När du är klar ska du köra en analys av din sida:

1. Öppna Google Chrome DevTools (F12) och gå till fliken Lighthouse.
2. Välj kategorierna Accessibility och SEO (välj Desktop).
3. Klicka på Analyze page load.
4. Mål för godkänt: Du måste nå **100 poäng i både Accessibility och SEO**. Om roboten klagar på något (t.ex. för små klickytor eller dålig färgkontrast), måste du åtgärda det i din CSS och köra om testet.

## 📄 Startkod (Fulkoden som ska städas upp)

[`övning3.html`](övning3.html) och [`övning3.css`](övning3.css)

HTML filen är den enda som behöver städas
