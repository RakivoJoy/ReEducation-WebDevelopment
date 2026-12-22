# Exercise 02 — CSS Grid Garage

Use CSS Grid to park five vehicles on either side of a clear central roadway.

[Live demo](https://rakivojoy.github.io/ReEducation-WebDevelopment/exercises/02-garage-grid/) · [HTML](övning2.html) · [CSS](garage-grid.css) · [All exercises](https://rakivojoy.github.io/ReEducation-WebDevelopment/exercises/)

Open `övning2.html` locally to view the garage.

## Assignment

The [original instructions (PDF, Swedish)](Övning%202%20-%20CSS%20Grid%20Garaget.PDF) specify four requirements.

1. Create exactly three columns and three rows.
2. Use the outer columns for parking. Reserve the entire middle column for the roadway.
3. Position the vehicles using numbered grid lines with `grid-column` and `grid-row`.
4. Use `span` to give the VIP limousine two vertically adjacent spaces in one outer column without blocking the roadway.

## Rendered example

![Three vehicles on the left and a taxi above the two-row VIP space on the right, with a clear roadway between them](render-garage-grid.png)


## Concepts learned

### Reading the garage

`.grid-garage` uses `display: grid`. Its six direct children are grid items,
one roadway and five parking spaces. Both `grid-template-columns` and
`grid-template-rows` use `repeat(3, 1fr)`. Each axis has three tracks with
equal shares of the available space, subject to content minimums. The
`8px` gaps separate adjacent tracks.

A track is the strip between two neighboring lines. A column and a row
intersect in a cell. Count four vertical lines from left to right and four
horizontal lines from top to bottom. The labels below show line pairs.

```mermaid
block-beta
    columns 3
    block:left
        columns 1
        a["Spot 1 · row 1–2"]
        c["Spot 3 · row 2–3"]
        d["Spot 4 · row 3–4"]
    end
    road["Roadway · rows 1–4"]
    block:right
        columns 1
        b["Spot 2 · row 1–2"]
        vip["VIP · rows 2–4"]
    end
    first["Column 1–2"] middle["Column 2–3"] last["Column 3–4"]
```

The roadway is one uninterrupted item. `grid-column: 2` starts it at line 2
and occupies one column. `grid-row: 1 / -1` runs from the first line to
the last explicit line, here line 4. The VIP space occupies two cells
vertically. The labels show the spans even where the diagram scales them.

### Which item gets the next cell?

The assignment asks for numbered vehicle positions. In this implementation
the roadway has explicit coordinates. The TODO for `.spot-1` through
`.spot-4` remains open. The browser places them automatically in HTML order,
scanning each row from left to right and skipping occupied cells.

```mermaid
flowchart TD
    road["Reserve the middle column"] --> first["Spots 1 and 2 fill the top corners"]
    first --> third["Spot 3 takes the middle left"]
    third --> check{"Two free rows on the right?"}
    check -->|Yes| vip["VIP takes the middle and bottom right"]
    vip --> last["Spot 4 takes the bottom left"]
    check -->|No| scan["Continue scanning for a fit"]
```

The VIP appears **before spot 4** in the HTML. Its `grid-row: span 2`
sets the height in tracks and leaves the starting cell to the browser.

The roadway and spaces are themselves grids. Their `place-items: center`
centers the label or vehicle along both axes inside its area.

### Compare with Flexbox

Flexbox arranges items along one main axis and distributes space separately
on each wrapped line. Grid shares row and column boundaries across the
whole garage. That lets one roadway cross all three rows.

**Try it in DevTools.** Enable the grid overlay on `.grid-garage`. Uncheck
`grid-row: span 2` on `.vip-limo`. The VIP stays in the middle right but
the bottom right becomes empty. Now uncheck `grid-column: 2` on `.roadway`.
The browser moves the three-row roadway to the first column and repacks
the vehicles. Reload to restore the original layout.
