# Comparing the course catalogues

## 1. HTML and CSS

Open `practice/01-html-css/index.html` directly. Read the heading and list in source order. The browser builds a document tree and calculates styles before it knows where each card fits. Vitest reads the real file with jsdom. Its role queries can detect a missing heading but cannot measure wrapping or visible focus. Adding a fourth course means editing markup.

```mermaid
flowchart LR
  H["HTML"] --> D["Document tree"]
  C["CSS"] --> S["Computed styles"]
  D --> S
  S --> L["Layout"]
  L --> P["Paint cards"]
```
