# Exercise 03 review · Web quality

Allow about ten minutes. Your goal is to explain how a driver can find a free space without a mouse and which parts of that experience require a human check.

## 1. Predict before opening the reports

- Where would Tab go after Info if every parking space were an ordinary div?
- If two spaces exchanged their accessible names, would a perfect Accessibility score rule out the mistake?

## 2. Start the garage

Keep `övning3.html` and `övning3.css` together in `exercises/03-web-quality/`. In Chrome, press Ctrl+O and select `övning3.html`. The keyboard checks work directly from disk.

## 3. Use the keyboard

1. Tab from Karta to Info and through all four spaces. Check that the yellow outline stays visible. Reverse with Shift+Tab. A skipped space or lost focus fails this check.
2. Press Enter on the third space. Expect **Ruta 3 – Ledig**. Press Space to close it. Repeat on the first space and expect **Ruta 1 – Upptagen**.
3. Activate each menu link with Enter. Check the URL ends in `#karta` or `#info` and the matching section is visible.
4. Open DevTools with F12. Under **Elements**, select each `summary` and inspect **Accessibility → Name**. Compare the number and status with the visible result. Only space 3 should be free. Check the car emoji has no separate spoken name.

## 4. Run the required Desktop audit

For this step, serve the exercise folder over HTTP. For example, in VS Code with Live Server installed, right-click `övning3.html` and choose **Open with Live Server**. Open the resulting local HTTP address in Chrome.

Press F12 and choose **Lighthouse → Navigation → Desktop**. Select only **Accessibility** and **SEO**, then **Analyze page load**. Both scores must reach 100 in one run.

Compare your results with `exercises/03-web-quality/reports/README.md`. A valid label can still describe the wrong space. The keyboard and name checks catch errors the score can miss.

## 5. Decide whether to proceed

Record Chrome version, both scores, focus order, any incorrect names and one observation about your predictions in WQ-05. If anything fails, describe the first failing step and request a correction. Otherwise explicitly accept the checkpoint. PR approval remains separate.

Close the garage tabs and stop the server you started. In VS Code, click the Live Server port in the status bar to stop it.
