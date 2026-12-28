# Exercise 03 — Web quality

Explore four parking spaces using semantic HTML and CSS.

[Live demo](https://rakivojoy.github.io/ReEducation-WebDevelopment/exercises/03-web-quality/) · [All exercises](https://rakivojoy.github.io/ReEducation-WebDevelopment/exercises/)

[Swedish assignment](exercise03.md) · [HTML](övning3.html) · [CSS](övning3.css) · [Review checkpoint](../../docs/guides/web-quality-checkpoint.md)

Keep `övning3.html` and `övning3.css` in the same folder. Open the HTML file directly in Chrome. No server, extensions or build tools are needed to try the garage.

Tab through the links and spaces. Press Enter or Space to show or hide a space’s number and status. Close the tab when finished.

For a fresh Lighthouse audit, open the page over HTTP using any local web server. For example, with VS Code’s Live Server extension, right-click `övning3.html` and choose **Open with Live Server**. Use the resulting address in Chrome. The Desktop targets are 100 for Accessibility and 100 for SEO. See the [recorded results](reports/README.md).

## Rendered example

[![SmartParking garage with four parking spaces. Space 3 is free and the other three are occupied.](render-garage-web-quality-2.png)](render-garage-web-quality-2.png)

## Lesson Learned

Lighthouse gave the garage **90 for Accessibility** while Tab still skipped every parking space. I learned to check whether a driver can find a free space using only the keyboard and whether the screen reader gets the same information.

```mermaid
flowchart TD
    start["Tab to space 3"] --> focus["CSS shows a yellow focus outline"]
    start --> name["The accessible name is Parkeringsruta 3: Ledig"]
    focus --> open["Press Enter to expand the details"]
    open --> visible["The page shows Ruta 3 – Ledig"]
    visible --> check{"Do the number and status match?"}
    name --> check
    check -->|Yes| pass["Both identify space 3 as free"]
    check -->|No| fix["Correct the mismatch and test again"]
```

The browser handles Tab, Enter and Space for each `<summary>` inside `<details>`. CSS makes focus visible, and `aria-label` gives each space a name. On occupied spaces, `aria-hidden="true"` keeps the decorative car emoji out of the accessibility tree.

The page title and description helped the garage reach **100 for SEO**. The [audit history](reports/README.md) shows why I still needed to test the parking spaces separately.
