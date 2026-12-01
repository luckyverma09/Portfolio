## Bugs Fixed in Portfolio Project

Fixed 6 bugs across the codebase:

1. **CSS invalid hex** (`src/index.css:35`): Removed quotes from `background: '#00cea8'` → `background: #00cea8`

2. **HOC naming mismatch** (`src/hoc/SectionWrapper.jsx:6`): Renamed function from `StarWrapper` to `SectionWrapper` to match export

3. **Unused import** (`src/components/Hero.jsx:4`): Removed `import { ComputersCanvas } from './canvas'`

4. **Missing exports** (`src/components/index.js`): Uncommented EarthCanvas, BallCanvas, ComputersCanvas, CanvasLoader exports

5. **Typo** (`src/constants/index.js:280`): Fixed "TML" typo instead of "HTML" in Tic Tac Toe description

6. **Wrong repo link** (`src/constants/index.js:319`): Fixed Rock Paper Scissors links to wrong repo (Tic-Tac-Toe/) to correct repo (Rock-Paper-Scissors/)

Build passes successfully after all fixes.