# Register static exercises in publish.json

## Context

Boolean flags required a matching JavaScript edit for every static exercise. Practice projects still need compiler-specific handling.

## Decision

Use numbered folder keys in catalogue order. Each object supplies enabled, title, description, html and assets. Validate disabled entries too, but only require enabled files on disk. Check regular files and reject symlinks before clearing output. Escape catalogue text. Keep registered flags temporarily until the assembler supports sibling links, then remove the fallback together with the four flag migrations.

## Consequences

Authors list browser dependencies explicitly. No directory copy can accidentally ship adjacent source files. A named entry needs an alias when another page links back to it. Keep the existing practice and app flags. Roll back the publisher and manifest together.
