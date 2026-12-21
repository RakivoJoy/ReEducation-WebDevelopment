# Course catalogue prediction quiz

21 December 2026 · [WEB-37](backlog/TODO-frontend.md#web-37)

The answers below preserve the learner's original wording.

## 1. HTML

**Question** — If the browser tab displays “Course catalogue” but the page has no visible heading, will the first heading test pass?

**Prediction**

> No.

## 2. JavaScript

**Question** — What happens when you type `re`, replace it with `css`, and then clear the filter? Where does the original collection live?

**Prediction**

> Not sure. I dont know why this doesnt work without running NPM. Explain why I need to run npm for this.

**Follow-up observation**

> The pure html pages works. JS page isnt working. I see the search box but nothing is shown when typing "re"

## 3. React

**Question** — If the parent supplies a fourth course called Redux while `re` is active, what should appear? What would the equivalent JavaScript implementation need to do?

**Prediction**

> Hopefully the course appears immedaitely without a refresh. JS would need to listen to the parent and refresh. I have no idea about React (updatew instructions if not already)

## Review notes

- The heading test looks for a level-one heading in the body. The tab title cannot satisfy it.
- The browser can display the search input before loading any scripts. When served over HTTP, the module imports the full collection from `courses.js`. Each edit filters that original array. Expect React, then CSS, then all three courses.
- React displays React and Redux when the parent supplies the new list. The query stays in component state. In plain JavaScript the code receiving the new data must run the filter and update the displayed list again. A parent listener is one possible design.
