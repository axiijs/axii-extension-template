# Axii Extension Template

This is a minimal WXT + Axii browser extension template, pre-wired with Tailwind CSS v4.

## What's Included

- WXT extension scaffold with Axii support
- Tailwind CSS v4 configured via PostCSS in WXT
- Popup entrypoint styled with Tailwind utilities

## Getting Started

```bash
pnpm install
pnpm dev
```

## Build

```bash
pnpm build
```

## Project Structure

- `entrypoints/` Extension entrypoints (popup, background, content)
- `components/` Shared UI components
- `wxt.config.ts` WXT configuration (Tailwind wired here)
- `tailwind.config.ts` Tailwind configuration

## Notes

- The popup size is set in `entrypoints/popup/style.css`.
