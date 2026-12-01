# Bugs Found in Portfolio Project

## Bugs Fixed ✅

### 1. CSS Invalid Hex Value with Quotes (index.css:35) - FIXED
- **File**: `src/index.css` line 35
- **Issue**: `background: '#00cea8';` had quotes around the hex value
- **Impact**: Invalid CSS - quotes in CSS hex color values cause the declaration to fail
- **Fix Applied**: Removed the quotes: `background: #00cea8;`

### 2. SectionWrapper HOC Naming Mismatch (hoc/SectionWrapper.jsx:6) - FIXED
- **File**: `src/hoc/SectionWrapper.jsx` line 6
- **Issue**: The HOC function was named `StarWrapper` but exported as `SectionWrapper`
- **Impact**: Confusing and misleading code; the function name doesn't match its exported name
- **Fix Applied**: Renamed the function from `StarWrapper` to `SectionWrapper` to match the export

### 3. Unused Import in Hero.jsx (Hero.jsx:4) - FIXED
- **File**: `src/components/Hero.jsx` line 4
- **Issue**: Imported `ComputersCanvas` from './canvas' but never used it
- **Impact**: Dead code reducing bundle size efficiency
- **Fix Applied**: Removed the unused import

### 4. Canvas Components Missing from Export (components/index.js) - FIXED
- **File**: `src/components/index.js`
- **Issue**: Canvas components (EarthCanvas, BallCanvas, ComputersCanvas, CanvasLoader) were commented out in imports and exports
- **Impact**: These components couldn't be imported from the components barrel file
- **Fix Applied**: Uncommented all canvas component imports and exports

## Bugs Remaining ❌

### 5. Typo: "TML" should be "HTML" (constants/index.js:280)
- **File**: `src/constants/index.js` line 280
- **Issue**: Tic Tac Toe description says "TML" instead of "HTML"
- **Text**: `'This is a simple implementation of the classic Tic-Tac-Toe game using TML, CSS, and JavaScript.'`
- **Fix**: Change `TML` to `HTML`

### 6. Wrong GitHub Link for Rock Paper Scissors (constants/index.js:319)
- **File**: `src/components/constants/index.js` line 319
- **Issue**: Rock Paper Scissor project links to Tic-Tac-Toe repository
- **Current**: `source_code_link: 'https://github.com/luckyverma09/Tic-Tac-Toe/'`
- **Expected**: Should link to Rock Paper Scissors repo (e.g., `'https://github.com/luckyverma09/Rock-Paper-Scissors/'`)
- **Fix**: Update to correct repository URL

### 7. Empty Feedbacks Component (components/Feedbacks.jsx)
- **File**: `src/components/Feedbacks.jsx`
- **Issue**: Component returns empty fragment `<></>` with no content
- **Impact**: Potential confusion - component exists but renders nothing
- **Note**: This may be intentional placeholder - consider removing or implementing

### 8. Tag Color Inconsistency (constants/index.js)
- **File**: `src/constants/index.js`
- **Issue**: The "api" tag was added to Weather App and Currency Converter with different colors
- **Impact**: Inconsistent UI display of project tags
- **Status**: Marked as low priority - color scheme appears deliberate for visual variety

### 9. Git Commit Message Spelling (git history)
- **Commit**: `691ea9c` - "change grad date"
- **Issue**: "grad" is an abbreviation; full word would be clearer
- **Status**: Acceptable abbreviation in context

### 10. Navbar Event Listener Pattern (Navbar.jsx)
- **File**: `src/components/Navbar.jsx` lines 13-26
- **Issue**: Event listener pattern is actually correct with proper cleanup
- **Status**: No issue detected - properly implemented

### 11. Contact Form EmailJS Configuration (Contact.jsx)
- **File**: `src/components/Contact.jsx` lines 36-46
- **Issue**: Hardcoded EmailJS service ID, template ID, and email
- **Impact**: Not configurable without code changes; potential security concern
- **Status**: Acceptable for a portfolio project; could use environment variables

## Summary Table

| # | File | Line | Issue | Status |
|---|------|------|-------|--------|
| 1 | `src/index.css` | 35 | Invalid CSS with quoted hex | ✅ Fixed |
| 2 | `src/hoc/SectionWrapper.jsx` | 6 | Function named StarWrapper but exported as SectionWrapper | ✅ Fixed |
| 3 | `src/components/Hero.jsx` | 4 | Unused ComputersCanvas import | ✅ Fixed |
| 4 | `src/components/index.js` | 1-2 | Canvas components commented out | ✅ Fixed |
| 5 | `src/constants/index.js` | 280 | "TML" typo instead of "HTML" | ❌ Remaining |
| 6 | `src/constants/index.js` | 319 | Rock Paper Scissors links to wrong repo | ❌ Remaining |
| 7 | `src/components/Feedbacks.jsx` | - | Empty component | ❌ Remaining |
| 8 | `src/constants/index.js` | Multiple | Inconsistent tag colors | ❌ Low priority |
| 9 | Git history | - | Abbreviated commit message | ❌ Low priority |
| 10 | `src/components/Contact.jsx` | 36-46 | Hardcoded EmailJS config | ❌ Low priority |

## Build Status
- ✅ Build passes successfully after fixes
- ✅ No runtime errors

## Additional Observations
- The Weather App description in `About.jsx` line 44-52 mentions OpenWeatherMap API integration
- Tic Tac Toe and Rock Paper Scissor game descriptions appear to have template text issues (copy-pasted descriptions)
- The projects section references GitHub repos that may not all be actively maintained