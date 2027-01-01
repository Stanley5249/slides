# Presentation template developer commands.

[windows]
set shell := ["pwsh", "-NoLogo", "-NoProfile", "-Command"]

set default-list

# Run the development server
[group("run")]
dev:
    bun run vite dev

# Build the presentation
[group("run")]
build:
    bun run vite build --logLevel warn

# Serve the built presentation
[group("run")]
prod: build
    bun run build/index.js

# Format every source file, this justfile included
[group("develop")]
[parallel]
fmt: _oxfmt _just-fmt

# Format, then apply the linters' automatic fixes
[group("develop")]
fix: fmt (_eslint "--fix")

# Report bugs, smells, and slide styles off the shared scales
[group("develop")]
[parallel]
lint: _eslint _stylelint

# Check types and Svelte diagnostics
[group("develop")]
typecheck: _sync
    bun run svelte-check --incremental --output human

# Run the script tests
[group("develop")]
test:
    bun test --only-failures

# The fast local gate, format checks included
[group("develop")]
[parallel]
check: _checks (_eslint "--cache --cache-strategy content --cache-location .svelte-kit/eslint/")

[parallel]
_checks: (_oxfmt "--check") (_just-fmt "--check") typecheck _stylelint test

# A type change can affect unchanged callers that ESLint would skip.
[parallel]
_full-check: _checks _eslint

# The gate a change has to pass, with every embedded site checked
[group("develop")]
ci: _full-check build
    bun run scripts/check-embeds.ts

# Remove build output
[confirm("Delete build/ and .svelte-kit/?")]
[group("develop")]
[windows]
clean:
    Remove-Item -Recurse -Force -ErrorAction Ignore build, .svelte-kit

# Remove build output
[confirm("Delete build/ and .svelte-kit/?")]
[group("develop")]
[unix]
clean:
    rm -rf build .svelte-kit

# Synchronize generated SvelteKit types
_sync:
    bun run svelte-kit sync

_oxfmt *args:
    bun run oxfmt {{ args }}

_eslint *args: _sync
    bun run eslint --max-warnings 0 {{ args }}

_stylelint:
    bun run stylelint "src/**/slides/**/*.{svelte,css}"

_just-fmt *args:
    just --fmt {{ args }}
