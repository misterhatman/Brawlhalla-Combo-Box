# Brawlhalla Combo Box

Brawlhalla Combo Box is a responsive combo reference for the web and Windows. It displays 300 researched combos and strings—30 for each included legend—in a compact vertical list, with instant search and PlayStation, Xbox, or common control notation.

## Features

- Responsive layouts optimized for 16:9 landscape and 9:16 portrait screens.
- High-definition CSS controller buttons that stay sharp at every scale.
- Authentic PlayStation and Xbox face-button colors.
- Instant search by legend, combo name, or sequence command.
- Fully offline operation with no web dependencies.
- Portable Windows executable.
- Source-backed weapon sequences for every included legend.

## Web version

Open `index.html` in a modern browser. No installation or server is required.

## Development

Requirements: Node.js 24 or newer and pnpm 10.

```bash
pnpm install
pnpm start
```

## Build for Windows

```bash
pnpm test
pnpm build:win
```

The portable executable is written to `dist/`. GitHub Actions also builds it automatically for every push and publishes it when a tag matching `v*` is created.

## Combo sources

The weapon sequences were normalized from these online references:

- [BrawlDB combo database, patch 9.05](https://www.brawldatabase.com/combos/)
- [Pocket Gamer: combos for every weapon](https://www.pocketgamer.com/brawlhalla/combos/)
- [Steam: Complete Terminology & Weapon Combos Guide](https://steamcommunity.com/sharedfiles/filedetails/?id=2949957153)
- [Official Brawlhalla Wiki: attack notation](https://brawlhalla.wiki.gg/wiki/Attacks)

Balance patches can change timing and true-combo status. Validate sequences in Training Mode for the current game version.

## License

MIT © 2026 misterhatman
