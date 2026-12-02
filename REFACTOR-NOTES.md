# Refactor Audit Notes

Generated during Step 1 on branch `refactor/folder-structure` before moving or modifying any source files.

## 1. Entry Points & Component Import Map

- `src/main.jsx`
  - Imports `App` (`./App.jsx`) and global styles (`./index.css`).
- `src/App.jsx`
  - Imports `LoadingScreen` (`./components/LoadingScreen`), `Portfolio` (`./components/Portfolio`), `ResumeApp` (`./resume/App`), and `./App.css`.
  - Switches between `Portfolio` (default) and `ResumeApp` via `currentView` state (`'portfolio'` | `'resume'`); no third-party router is used.
- `src/components/Portfolio.jsx`
  - Imports all 11 active portfolio layout/section components from `./portfolio/`:
    - `PortfolioNav`, `PortfolioHero`, `PortfolioAbout`, `PortfolioExperience`, `PortfolioEducation`, `PortfolioProjects`, `PortfolioSkills`, `PortfolioServicesPricing`, `PortfolioVolunteering`, `PortfolioContact`, `PortfolioFooter`
  - Imports `./Portfolio.css`.
- `src/components/portfolio/PortfolioServicesPricing.jsx`
  - Imports `CountryCodeSelect` (`./CountryCodeSelect`).
- `src/components/portfolio/CountryCodeSelect.jsx`
  - Imports `countryCodes` and `defaultCountry` from `../../data/countryCodes`.
  - **Note**: `CountryCodeSelect` is used only by `PortfolioServicesPricing` (quotation modal phone field). `PortfolioContact` does not use `CountryCodeSelect`.
- `src/resume/App.jsx`
  - Imports `./components/Navigation`, `./components/Profile`, `./components/About`, `./components/Skills`, `./components/Experience`, `./components/Education`, `./components/Projects`, `./components/Footer`, and `./App.css`.

## 2. Unused Top-Level Components (`src/_unused/`)

The following 9 component/CSS pairs (18 files) at `src/components/*` are **not imported anywhere** in `src/`. They are older copies superseded by `src/components/portfolio/Portfolio*` (and `src/resume/components/*`) and will be moved to `src/_unused/`:

- `src/components/About.jsx` + `About.css`
- `src/components/Education.jsx` + `Education.css`
- `src/components/Experience.jsx` + `Experience.css`
- `src/components/Footer.jsx` + `Footer.css`
- `src/components/Hero.jsx` + `Hero.css`
- `src/components/Navigation.jsx` + `Navigation.css`
- `src/components/Profile.jsx` + `Profile.css`
- `src/components/Projects.jsx` + `Projects.css`
- `src/components/Skills.jsx` + `Skills.css`

Only `LoadingScreen.jsx` (+ `.css`) and `Portfolio.jsx` (+ `.css`) in top-level `src/components/` are actively imported by `src/App.jsx`.

## 3. Assets (`src/assets/`)

- `src/assets/avatar.jpg`: imported by `PortfolioHero.jsx`, `PortfolioNav.jsx`, `src/resume/components/Profile.jsx`, and unused `src/components/Profile.jsx`.
- `src/assets/avatar.png` and `src/assets/dp3.jpeg`: present in `src/assets/` (unreferenced in `src/`, moved alongside `avatar.jpg` into `src/assets/images/`).

## 4. Global CSS Location

- `src/index.css` (471 lines): CSS reset (`*`), `:root` design tokens (colors, gradients, borders, shadows, layout vars), `html`/`body` base styles, custom scrollbar, selection, link/button resets, headings, `.section-header`/`.section-pill`/`.section-title`/`.section-subtitle`, `.container`, `.glass-panel`, `.badge*`, `.btn*`, `.status-dot`, keyframes, and global responsive breakpoints (`1024px`, `768px`, `480px`, `360px`).
- `src/App.css` (5 lines): `.App` wrapper rules.
- `src/resume/App.css` (85 lines): scoped layout rules for the Resume view (`.resume-container`, `.resume-main`).

## 5. Components with Hard-Coded Content in JSX

- `PortfolioHero.jsx`: `roles` typewriter array and telemetry/hero copy.
- `PortfolioAbout.jsx`: `pillars` array (4 competence pillars).
- `PortfolioExperience.jsx`: `experiences` array (8 entries, including PETRONAS).
- `PortfolioEducation.jsx`: `educationList` (2 entries) and `certifications` (17 entries).
- `PortfolioProjects.jsx`: `projects` array (11 entries).
- `PortfolioSkills.jsx`: `skillCategories` array (6 categories).
- `PortfolioServicesPricing.jsx`: `tiers` array (3 pricing packages).
- `PortfolioVolunteering.jsx`: `volunteeringImages` array (10 image paths).
- `PortfolioNav.jsx`: `navItems` array (8 nav links).
- `LoadingScreen.jsx`: `steps` boot status array.

## 6. Files Over 250 Lines (Before Refactor)

| Lines | File |
| ---: | :--- |
| 626 | `src/components/portfolio/PortfolioHero.css` |
| 608 | `src/components/portfolio/PortfolioServicesPricing.css` |
| 471 | `src/index.css` |
| 443 | `src/components/portfolio/PortfolioNav.css` |
| 411 | `src/components/portfolio/PortfolioServicesPricing.jsx` |
| 363 | `src/resume/components/Profile.css` |
| 359 | `src/components/portfolio/PortfolioEducation.css` |
| 347 | `src/components/portfolio/CountryCodeSelect.css` |
| 316 | `src/components/portfolio/PortfolioHero.jsx` |
| 314 | `src/components/portfolio/PortfolioContact.css` |
| 302 | `src/components/portfolio/PortfolioProjects.jsx` |
| 298 | `src/resume/components/Education.css` |
| 295 | `src/components/portfolio/PortfolioEducation.jsx` |
| 293 | `src/components/portfolio/PortfolioExperience.jsx` |
| 283 | `src/components/portfolio/CountryCodeSelect.jsx` |
| 280 | `src/resume/components/Navigation.css` |
| 266 | `src/components/portfolio/PortfolioProjects.css` |
