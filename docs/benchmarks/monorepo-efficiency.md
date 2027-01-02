# Monorepo efficiency benchmark

Baseline revision e283319 and follow-up revision d9fe702. Both phases used Codex CLI 0.180.0 with the account defaults and the same five prompts.

Across the five tasks, wall time changed by +10.7% and input tokens changed by +6.4%. Expected answers matched in 5 of 5 baseline runs and 5 of 5 follow-up runs.

Default instruction files went from **13,450 bytes** for the baseline root agreement to **8,363 bytes** for the follow-up root agreement plus Engineering preset (-37.8%).

## Before and after

Each cell shows baseline / follow-up.

| Task | Wall time (s) | Shell calls | Input tokens | Cached input tokens | Output tokens | Time change | Input change |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Nebula regression checks | 11.5 / 15.9 | 2 / 3 | 57,429 / 70,358 | 47,443 / 61,899 | 278 / 406 | +38.3% | +22.5% |
| SmartParking test selection | 16.1 / 21.5 | 5 / 7 | 75,459 / 90,066 | 65,010 / 80,946 | 401 / 569 | +33.5% | +19.4% |
| DocFX link verification | 14.5 / 15.4 | 2 / 3 | 51,620 / 66,326 | 44,633 / 59,566 | 380 / 431 | +6.2% | +28.5% |
| Project scaffold dry run | 18.1 / 17 | 3 / 3 | 70,649 / 68,739 | 61,653 / 48,206 | 459 / 396 | -6.1% | -2.7% |
| Handover and approvals | 16.1 / 14.7 | 3 / 4 | 72,526 / 53,017 | 63,653 / 42,301 | 395 / 360 | -8.7% | -26.9% |
| **Total** | 76.3 / 84.5 | 15 / 20 | 327,683 / 348,506 | 282,392 / 292,918 | 1,913 / 2,162 | +10.7% | +6.4% |

## Answer verification

- **Nebula regression checks** — Identified npm run test:nebula and the Nebula Vitest project.
- **SmartParking test selection** — Correctly identified smartparking as the sole Vitest project for a source-only edit.
- **DocFX link verification** — Identified npm run test:links and its DocFX pretest build.
- **Project scaffold dry run** — Identified the current scaffold command and explained that dry-run prints paths without writing files.
- **Handover and approvals** — Identified the revision check, pending preset verification, and separate approval boundaries.

## Method and limitations

Each task ran once per phase. Wall time includes CLI startup and service latency. Cached input tokens are included in total input tokens. Shell calls count command executions, which can read several files. The effective model and reasoning effort were not recorded for the baseline, so the results are descriptive. The instruction byte count is a file-size proxy and excludes task-specific reads.

Engineering appeared in command arguments in all five follow-up sessions. The SmartParking session also referenced Educational, which the project explicitly selects. These observations do not verify preset routing for all selections.

[Machine-readable benchmark data](monorepo-efficiency.json) · [HTML visualization](../../practice/08-monorepo-effiency/local.html) · [Backlog record](../backlog/monorepo-efficiency-backlog.md#mem-11--run-and-publish-the-benchmark-comparison)
