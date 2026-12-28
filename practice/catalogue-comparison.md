# Comparing the course catalogues

## Run the comparison

Follow the [setup commands](../docs/guides/getting-started.md#start-the-launcher) from the root with Node 24. With Vite running, open [the launcher](http://127.0.0.1:5173/) or visit the four paths directly.

| Path | Entry files |
| --- | --- |
| `/01-html-css/` | index.html and styles.css, with JavaScript only in test files |
| `/02-javascript-basic/` | index.html, styles.css and a classic filter.js script |
| `/02-javascript/` | index.html, styles.css and main.js |
| `/03-react/` | index.html, styles.css and main.tsx |

Use Tab and Enter on **Skip to courses**. In the interactive versions type `re`, replace it with `xyz` and clear **Filter courses**. Expect React, an empty message and then three cards. Check focus and wrapping at 360 and 1280 CSS pixels. Stop the server with Ctrl+C.

From the repository root, run `npm run build` then `npm run preview -- --host 127.0.0.1 --port 4173 --strictPort`. Repeat at [the production preview](http://127.0.0.1:4173/). Stop with Ctrl+C. The build writes to the ignored dist folder.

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

## 2a. JavaScript Basic

Double-click `practice/02-javascript-basic/index.html`. The browser reads the markup and runs the local classic script after parsing because the script uses `defer`. No package install is needed to view this page.

Start with the three list items in HTML. In filter.js, find the input listener and follow one keystroke into filterCourses. The function checks every heading and changes the hidden property on the existing list item. Clear the query and inspect the same elements again. This is a useful first step when the HTML already contains the data.

```mermaid
flowchart LR
  I["Edit search field"] --> F["filterCourses"]
  F --> M["Compare each title"]
  M --> H["Set card.hidden"]
  H --> S["Report empty results"]
```

## 2b. JavaScript modules

Use the launcher over HTTP for this version. Browsers usually block module imports from file URLs. If the search box appears but the list stays empty, check the browser console and the address bar. The HTML starts with an empty list and the script creates each card.

The module entry mounts once. The field stores the raw query. A pure function filters the original array on every edit. Like a LINQ predicate, the callback describes a match. JavaScript's filter creates an array immediately. Adding a course now changes data in courses.js. The renderer must explicitly replace old nodes and update the status. Keeping the input outside that list protects focus.

The empty case and recovery follow the same route. Unit tests isolate the predicate and DOM tests exercise the connection.

```mermaid
sequenceDiagram
  actor User
  participant Field
  participant Handler as update
  participant Search as matches
  participant View as render
  User->>Field: Type xyz
  Field->>Handler: input
  Handler->>Search: Full data and query
  Search-->>Handler: Empty array
  Handler->>View: Replace cards with none
  Handler->>Handler: Set status text
  User->>Field: Clear
  Field->>Handler: input
  Handler->>Search: Full data and blank query
  Search-->>Handler: Three courses
  Handler->>View: Replace cards
  Handler->>Handler: Clear status
```

## 3. React and TypeScript

CoursePage combines components much like a Blazor parent. A value travels down and a callback reports edits up. The React function runs again with a new state snapshot. Unlike a mutable component field, a local variable from the previous call cannot store the next query. No effect is needed to derive data from props and state.

Add a fourth typed object in courses.ts or supply new props. The same matching tests still apply. React Testing Library also checks an updated parent list without remounting. React owns DOM updates, which reduces manual coordination as views grow. For three static cards, that convenience costs a runtime, a build and extra component contracts.

| Question | Static | Basic | JavaScript | React |
| --- | --- | --- | --- | --- |
| Where are cards defined? | HTML list | HTML list | Detached DOM nodes | CourseCard JSX |
| What changes after an edit? | No filter | Each card toggles visibility | Listener replaces children and updates status | Setter requests a render |
| Where is the query? | Absent | Input value | Input value | CoursePage state |
| What is tested? | Parsed landmarks | Visibility and element identity | Pure functions and real markup in jsdom | Typed logic, props and interactions |
| What can drift? | Repeated markup | HTML structure and selectors | Multiple DOM updates | Duplicated state if matches are stored |

Follow the callback back to the owner, then trace both outputs of the next render.

```mermaid
flowchart TD
  P["CoursePage"] -->|query| F["CourseFilter"]
  F -->|onQueryChange| S["setQuery"]
  S -->|next render| P
  P -->|courses and query| M["matches"]
  M -->|visible| L["CourseList"]
  L -->|course| C["CourseCard"]
  M -->|length| A["Status text"]
```
