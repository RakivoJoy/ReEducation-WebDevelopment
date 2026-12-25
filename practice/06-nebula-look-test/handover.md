# Nebula Drifter look test handover

## Start the next session here

Read the [revision 2 backlog](../../docs/backlog/TODO-nebula-drifter-2.md) and [README](README.md). Stay on `feature/nebula-drifter`. The developer accepted [revision 1](../../docs/backlog/archive/TODO-nebula-drifter-1.md) after testing on a near-4K display. NV-08 awaits the developer's combined review. [DR-57](nebula-drifter-backlog.md) still requires separate sign-off on area settings and reference images. No gameplay, music, warp or publication is authorized.

## Current implementation

- Outlines did not resolve blur. Disabling global bloom did. Factory bloom is zero. Saved startup and user looks retain their chosen values. Use Reset to preview factory defaults. Inside a nebula has denser mist.
- R toggles Cruise and Sprint, T opens settings, H opens Help and G hides instruments. M, P, Escape and ? still work. D measures surface clearance in scene units. Route distance remains separate.
- Empty slots 3–5 provide Frozen Silence, Bioluminescent Reef and Ember Storm. Return to Layers → area → Travel for normal exploration.
- High remains the default. Ultra targets 3840×2160 at 16:9 with 48 cloud steps. Stats reports the actual buffer. Check PNGs at 100% zoom.

## Screenshots and evidence

The local screenshot folder is `D:\Dev\repos\ReEducation-WebDevelopment\artifacts\Nebula-captures\`. The five **NL11-final-*.png** files are 1920×1080 canvas captures with embedded settings and pose, plus matching JSON files. Use Look lab → Restore PNG, close the panel and press F to resume. Preserve all captures. For new screenshots follow the repository permission rules and capture only the game canvas.

The Full HD captures came from agent testing. Compare the NV-High and NV-Ultra pair for resolution, NV-Cloud-Before and NV-Cloud-After for the same pose, and NV-Look3 through NV-Look5 for the new presets.

## Run and verify

Use Node 24. From `practice/`, run `npm run dev` and open `/06-nebula-look-test/?seed=7321` on the reported port. If Vite reports an existing server, check that URL first. For project changes run the following from the same directory.

```powershell
npm run test:nebula
npm exec -- eslint 06-nebula-look-test
npm exec -- prettier --check "06-nebula-look-test/**/*.{html,css,js}"
npm run build:project -- nebula
```

Revision 1 passed seven tests, lint, formatting and build. Vite warned about bundle size. DocFX reported zero warnings and errors. Chrome on an RTX 5090 averaged 8.33 ms per frame in short samples at a 1280×720 viewport with a 1920×1080 buffer. This is consistent with a 120 Hz cap. Other GPUs, physical phones and other browsers remain unverified. NL-11 records browser checks and the mobile sizing fix.

## Publication boundary

Public deployment remains unverified. An earlier GitHub PR attempt stopped after a redirect URI mismatch warning. Do not bypass it or retry automatically. Obtain explicit permission for each authenticated operation and its verification. Never switch authentication methods without fresh permission. Only a human can approve and merge.
