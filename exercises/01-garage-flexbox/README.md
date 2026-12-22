# Exercise 01 — Flexbox Garage

Use Flexbox to park eight vehicles in rows that adapt to the available width.

[Live demo](https://rakivojoy.github.io/ReEducation-WebDevelopment/exercises/01-garage-flexbox/) · [HTML](övning1.html) · [CSS](garage-flex.css) · [All exercises](https://rakivojoy.github.io/ReEducation-WebDevelopment/exercises/)

Open `övning1.html` locally and resize the window to see how the rows wrap.

## Assignment

The [original instructions (PDF, Swedish)](Övning%201%20-%20Flexbox%20Garaget.PDF) specify five requirements.

1. Center the garage horizontally and limit its width to 800px.
2. Arrange the parking spaces side by side in rows.
3. Use `flex-wrap` to move spaces onto a new row when they no longer fit.
4. Keep the gaps between parking spaces even.
5. Center each vehicle horizontally and vertically inside its space.

## Rendered example

![Eight vehicles in two rows of four evenly spaced parking spaces](render-garage-flex.png)

## Concepts learned

### Two levels of Flexbox

`.garage-floor` uses `display: flex`. Its eight direct children are flex items. Each
`.parking-spot` also uses `display: flex`, so it lays out its own `.car` span.
The floor positions the spaces. Each space positions just one vehicle.

```mermaid
flowchart TD
    floor[".garage-floor · flex container"] --> spot[".parking-spot · item and container"]
    floor --> others["Seven other parking spaces"]
    spot --> car[".car · flex item"]
```

Both containers use the default row direction. In this page's writing mode
the main axis runs right and the cross axis runs down. Inside a space,
`justify-content: center` centers the car along the main axis and
`align-items: center` centers it along the cross axis.

```mermaid
block-beta
    columns 3
    space top["Cross axis ↓"] space
    left["Main axis →"] car["Car"] right["Equal space"]
    space bottom["Equal space"] space
```

On the floor, `justify-content: center` instead centers each row of spaces,
including a partially filled last row.

### Same eight vehicles, different rows

Each space is 150px wide. With `gap: 16px`, four spaces need 648px of floor
content width (4 × 150 + 3 × 16). Two need 316px. The gap also separates
rows. The numbers follow HTML order.

```mermaid
block-beta
    columns 4
    wide["Wide · 648px"]:4
    a["1"] b["2"] c["3"] d["4"]
    e["5"] f["6"] g["7"] h["8"]
    narrow["Narrow · 316px"]:4
    space i["1"] j["2"] space
    space k["3"] l["4"] space
    space m["5"] n["6"] space
    space o["7"] p["8"] space
```

With `flex-wrap: wrap`, the browser makes this decision for each new space
after the first one on a line.

```mermaid
flowchart LR
    fits{"Room for 16px + 150px?"} -->|Yes| row["Continue this row"]
    fits -->|No| next["Start a new row"]
```

### Sizing the vehicle

`container-type: size` makes each space a size query container. The car's
`font-size: 100cqmin` uses the smaller content dimension. The 2px border on
each side of a 150 × 100px border box leaves 146 × 96px, giving a 96px font.
The visible emoji depends on the font.

**Try it in DevTools.** Change the shared `.parking-spot` height to 80px.
Inspect a `.car` and check that its computed font size falls to 76px.
Resize the window to watch rows wrap, then reload to reset the changes.
