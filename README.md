<div align="center">
  <img src="src/components/assets/radwegecheck-logo-mehrfarbig.svg" height="80" />
  <h1 align="center"><a href="https://radwege-check.de">radwege-check.de</a> (<a href="https://bikelane-safetycheck.net">English</a>)</h1>
</div>

## Contributions

If you find any bugs, feel free to open an issue.

## Develop

The site is a static [Astro](https://astro.build) site with React islands, built with [Bun](https://bun.sh).

- Install [Bun](https://bun.sh) (version in `package.json` → `packageManager`) and Node (version in `.nvmrc`).
- `bun install`
- `bun run dev` starts the dev server; `bun run build` and `bun run preview` test the production build.
- `bun run check` runs type check, lint, format and tests. The Git pre-push hook runs `bun run check-pre-push`.
- `bun run update-packages-minor` updates dependencies; `bunfig.toml` only installs releases older than 5 days.

### Data

The scenes come from the CSV files in `src/scenes/`. `src/content.config.ts` turns them into one page per scene, `src/lib/vite-plugin-scenes.ts` into the `virtual:scenes-primary` / `virtual:scenes-secondary` modules that the filter pages load in the browser.

### Deploy

Netlify builds every push (`netlify.toml`). `main` is production, other branches and pull requests get preview deploys with `noindex`.

### Test the translation modal

This page can be accessed via radwege-check.de and bikelane-safetycheck.net. When using bikelane-safetycheck.net, we show a modal that hints at using Google Translate to translate the page. (We have a secondary feature, that shows a translation button whenever the page is used with a none-DE browser locale.)

Whenever the domain includes `bikelane-safetycheck`, the componente `components/Layout/EnglishLanguage/EnglishLanguageModal` is visible.

To test this, you can setup a custom `.test` domain locally:

- `sudo code /etc/hosts`
- add
  ```
  127.0.0.1 radwege-check.test
  127.0.0.1 bikelane-safetycheck.test
  ```
- `bun run dev -- --host` and open `http://bikelane-safetycheck.test:4321/`

## License

This project is licensed under the AGPL-3.0 License - see the [LICENSE.md](LICENSE.md) file for more information.
It contains dependencies which have different Licenses, see [`package.json`](./package.json).

## Thanks

- This site is built with [Astro](https://astro.build), which lets us manage our data in a spreadsheet, export it as CSV and generate static pages from it. Earlier versions were built with [Gatsby](https://www.gatsbyjs.com/).
- The search filtering is provided [ItemsJS](https://github.com/itemsapi/itemsjs) which allows us to provide advanded filtering right in the browser.
- We rely heavily on [Tailwind CSS](https://tailwindcss.com/), [Tailwind UI](https://tailwindui.com/) and [Headless UI](https://headlessui.dev/).
