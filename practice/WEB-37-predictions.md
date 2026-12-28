# Course catalogue prediction quiz

21 December 2026 · [WEB-37](../docs/backlog/frontend/archive/TODO-frontend.md#web-37)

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

## 4. Original state and derived data

**Question** — Assume `courses` is reassignable and each edit runs `courses = matches(courses, field.value)`. You first type `re`, then replace it with `css`, and finally clear the field. What would you expect to see at each step?

**Prediction**

> The filtering would be run each time a letter changed. SHould be okay for small collections < 1000.

## 5. JavaScript Basic and event listeners

**Question** — What happens on page load and when you type if you replace these two lines

```js
search.addEventListener('input', filterCourses)
filterCourses()
```

with this single line?

```js
search.addEventListener('input', filterCourses())
```

**Prediction**

> The change would be more dynamic. you are passing a event that will listen, instead of only calling it once afterwaRDS.

## Review notes

- The heading test looks for a level-one heading in the body. The tab title cannot satisfy it.
- The browser can display the search input before loading any scripts. When served over HTTP, the module imports the full collection from `courses.js`. Each edit filters that original array. Expect React, then CSS, then all three courses.
- React displays React and Redux when the parent supplies the new list. The query stays in component state. In plain JavaScript the code receiving the new data must run the filter and update the displayed list again. A parent listener is one possible design.
- **Question 5.** The original registers the function for future edits and calls it once on load. The replacement calls it immediately and passes its return value (`undefined`), so no listener is registered. In jsdom, both versions showed React with `re` prefilled. After changing the query to `css` and then clearing it, the original showed CSS and then all three courses. The replacement kept showing React.
