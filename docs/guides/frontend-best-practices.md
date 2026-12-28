# Frontend best practices

Use this checklist when building or reviewing a page. Clear structure helps people navigate with assistive technology and helps search engines understand the content. Use the [Web Content Accessibility Guidelines (WCAG) 2.2](https://www.w3.org/TR/WCAG22/) at Level AA as a learning target. These checks cover only part of a conformance review.

As you make each change, explain how it affects users or helps search engines understand the page. Show how to verify the result.

## Keep CSS in separate files

For all presets, put authored styles in separate `.css` files. Avoid embedded `<style>` blocks and inline `style` attributes unless the assignment or a technical constraint requires them. Explain any exception.

For a plain HTML page, link the stylesheet from the document head. For example, when `plain.html` and `plain.css` share a directory, use `<link rel="stylesheet" href="plain.css">`. For component projects, follow the project's stylesheet import conventions.

## Engineering and above

Use the [Exercise 3 review](../../exercises/03-web-quality/web-quality-checkpoint.md) as the minimum web quality check for each affected page and distinct presentation mode. Apply the following checks regardless of the framework.

1. **Structure and search.** Verify language, landmarks, one descriptive main heading, logical heading order, meaningful links and image alternatives. Give each public page a unique title and an accurate description of about 150 characters. Check that essential content and links remain available without JavaScript where practical.
2. **Lighthouse.** Follow the [audit procedure](#run-a-lighthouse-audit), including screenshot permission. Use a production build over HTTP. Require **100 Accessibility and 100 SEO in the same Desktop navigation run** for public, indexable pages. Require 100 Desktop Accessibility on other pages and record why SEO is inapplicable. Check Mobile too. Investigate scores below 90 in applicable categories. Never change indexing or access controls to raise a score.
3. **WCAG 2.2 AA review.** Check the applicable criteria, including text and control contrast, visible and unobscured focus, minimum target sizes or spacing, zoom, reflow at 320 CSS pixels and form errors. Navigate forward and backward by keyboard. Activate controls, inspect accessible names, roles and changing states in the browser accessibility tree, and compare them with the visible result. Prefer native controls. Hide decorative icons from assistive technology.
4. **Evidence.** Record the route, mode, browser, Lighthouse version, device profile, scores, keyboard path, accessibility findings, fixes and repeat results. Include skipped checks and unresolved issues. If permission or tooling is missing, continue nonvisual checks and mark the audit unverified. A perfect score alone cannot establish WCAG conformance.

## Give the page a clear structure

Choose semantic HTML elements by the purpose of their content. A page does not need every element below.

| Element | What it tells the reader | Example |
| --- | --- | --- |
| `<header>` | Introduces the page or a section, often with a logo and title. | The garage name and introduction |
| `<nav>` | Groups major navigation links that help readers find their way around. | Links to services, prices and contact details |
| `<main>` | Contains the page’s primary content, the reason someone visited. | The list of available vehicles |
| `<article>` | Presents a self-contained item that makes sense on its own. | A complete vehicle listing or news story |
| `<section>` | Groups related content under a common theme, usually with a heading. | A chapter on winter maintenance |

- [ ] Give every page a descriptive `<title>` and check that the browser tab identifies the page.
- [ ] Read the headings in order. Use `<h1>` for the page topic, `<h2>` for major sections and `<h3>` for their subsections. Use CSS to change their appearance.
- [ ] Write alternative text that conveys each informative image’s purpose. For example, `alt="Oil leak beneath the front axle"` identifies the problem in a repair photo. Use `alt=""` for purely decorative images so screen readers can skip them.
- [ ] Make link destinations clear. Replace “Click here” with “View garage opening hours” and check whether the link makes sense when read on its own.

## Check access to content and controls

- [ ] Measure text contrast against its background. Aim for at least 4.5:1 for normal text and 3:1 for large text. Check focus and hover states too.
- [ ] Provide transcripts for audio and video. Include meaningful sounds and important visual information. Add synchronized captions for prerecorded video with speech or other meaningful audio and audio description where needed.
- [ ] Set the mouse aside. Use Tab and Shift+Tab to reach and leave every control in a logical order. Check that focus stays visible. Activate links with Enter and buttons with Enter or Space.
- [ ] Zoom in and check the page at 320 CSS pixels wide. Look for clipped text, overlapping controls and paragraphs that require horizontal scrolling.
- [ ] Give each form field a descriptive label. For a text input, match the label’s `for` attribute to the input’s `id` and click the label to verify that the input receives focus.
- [ ] Prefer native HTML. Use ARIA (Accessible Rich Internet Applications) only when native semantics leave information missing. As you add each `role` or `aria-*` attribute, explain in plain language why it is needed and what it tells assistive technology. Implement any keyboard behavior the native element lacks.
- [ ] Keep ARIA states in sync with the interface and explain how each interaction changes them. For example, `aria-expanded="false"` tells assistive technology that a button’s panel is collapsed. Open and close the panel. Verify that the value changes to `true` and back to `false` as the panel appears and disappears.

## Help readers and search engines find the answers

- [ ] For search engine optimization (SEO) on public pages, write an accurate meta description. Check that the title and description match what visitors will find.
- [ ] Avoid relying entirely on JavaScript to load essential content. Where practical, include the main text and navigation links in the initial HTML. Disable JavaScript temporarily, reload and check what remains available. Re-enable it afterward. This checks resilience and does not establish whether a search engine indexed the page.
- [ ] For AI search, answer likely questions in visible text and cite primary sources for factual claims that need evidence. Explain each AI-specific recommendation using current guidance from the relevant search provider. Avoid speculative markup. See [Google’s guidance on AI search](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide). No checklist guarantees a ranking or citation.

## Run a Lighthouse audit

Use [Lighthouse in Chrome DevTools](https://developer.chrome.com/docs/lighthouse/overview) to find issues and measure the effect of a change. Outside the Engineering requirements and explicit assignment criteria, aim for 90 or higher in each category and 100 for Accessibility where practical.

1. **Check privacy first.** Follow “Privacy and visual inspection” in the repository's root `AGENTS.md`. Standing permission covers page-only Lighthouse captures of verified local project pages with safe test data in dedicated headless Chrome with a fresh temporary profile. Keep raw reports and captures in temporary local storage outside the repository. If any condition is uncertain, skip visual capture and report the gap.
2. **Establish a baseline.** Serve the page locally. Use a production build for performance measurements when the project has a build step. Open Chrome DevTools, select **Lighthouse** and choose **Navigation**. Select **Performance**, **Accessibility**, **Best Practices** and **SEO** where applicable. Run **Analyze page load** separately for Mobile and Desktop.
3. **Investigate the findings.** For each relevant issue, explain the cause, who it affects and a possible fix. Before implementing a fix, ask the learner to predict which audit will change and why.
4. **Compare results.** After a significant change, repeat the audit with the same settings. Record the page, device mode, before-and-after scores and findings that changed. Report skipped or failed audits explicitly. Only report a pass for an audit that ran.
5. **Verify manually.** Check keyboard navigation, visible focus, accessibility and narrow layouts regardless of the scores. [Lighthouse accessibility scoring](https://developer.chrome.com/docs/lighthouse/accessibility/scoring) excludes manual checks, so even a perfect score cannot establish WCAG conformance.

## Mobile-first approach

Start with the narrowest supported layout unless the assignment specifies desktop first. Follow the [mobile design and verification guide](MOBILE_DESIGN.md). Check touch targets separately from Lighthouse scores.
