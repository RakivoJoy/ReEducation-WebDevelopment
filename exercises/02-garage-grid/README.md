# Exercise 02 — CSS Grid Garage

Use CSS Grid to park five vehicles on either side of a clear central roadway.

Open [övning2.html](övning2.html) in a browser to view the garage. The layout is defined in [garage-grid.css](garage-grid.css).

## Assignment

The [original instructions (PDF, Swedish)](Övning%202%20-%20CSS%20Grid%20Garaget.PDF) specify four requirements.

1. Create exactly three columns and three rows.
2. Use the outer columns for parking. Reserve the entire middle column for the roadway.
3. Position the vehicles using numbered grid lines with `grid-column` and `grid-row`.
4. Use `span` to give the VIP limousine two vertically adjacent spaces in one outer column without blocking the roadway.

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

## Rendered example

![Three vehicles on the left and a taxi above the two-row VIP space on the right, with a clear roadway between them](render-garage-grid.png)
