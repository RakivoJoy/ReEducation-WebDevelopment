# Exercise 01 — Flexbox Garage

Use Flexbox to park eight vehicles in rows that adapt to the available width.

Open [övning1.html](övning1.html) in a browser and resize the window to see how the rows wrap. The layout is defined in [garage-flex.css](garage-flex.css).

## Assignment

The [original instructions (PDF, Swedish)](Övning%201%20-%20Flexbox%20Garaget.PDF) specify five requirements.

1. Center the garage horizontally and limit its width to 800px.
2. Arrange the parking spaces side by side in rows.
3. Use `flex-wrap` to move spaces onto a new row when they no longer fit.
4. Keep the gaps between parking spaces even.
5. Center each vehicle horizontally and vertically inside its space.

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

## Rendered example

![Eight vehicles in two rows of four evenly spaced parking spaces](render-garage-flex.png)
