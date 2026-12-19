# Presentation template developer commands.

[windows]
set shell := ["pwsh", "-NoLogo", "-NoProfile", "-Command"]

set default-list

# Run the development server
[group("run")]
dev *args:
    bun run vite dev {{ args }}

# Build the presentation
[group("run")]
build *args:
    bun run vite build {{ args }}

# Serve the built presentation
[group("run")]
prod *args: build
    bun run build/index.js {{ args }}

# Export the presentation and speaker notes as Markdown
[group("run")]
export-md: build
    bun run scripts/export-md.ts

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
test *args:
    bun test {{ args }}

# The fast local gate, format checks included
[group("develop")]
[parallel]
check: (_oxfmt "--check") (_just-fmt "--check") typecheck lint test

# The gate a change has to pass, with every embedded site checked
[group("develop")]
ci: check build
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

# ESLint reads its cache and warning limit only from the command line.
_eslint *args: _sync
    bun run eslint --cache --cache-strategy content --cache-location .svelte-kit/eslint/ --max-warnings 0 {{ args }}

_stylelint:
    bun run stylelint "src/**/slides/**/*.{svelte,css}"

_just-fmt *args:
    just --fmt {{ args }}
