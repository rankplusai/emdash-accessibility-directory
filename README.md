# Accessibility+ - Accessibility toolbar by Rank+ for EmDash: the directory plugin

An accessibility toolbar for EmDash sites. Visitors open it from a button on the page and adjust the site to the way they read, see and navigate.

The toolbar comes in two packages, each with its own source repository:

- **This repository** holds the plugin for EmDash's plugin directory. It runs in EmDash's sandbox. What it does and how to set it up: [`registry/README.md`](registry/README.md).
- [`emdash-accessibility-npm`](https://github.com/rankplusai/emdash-accessibility-npm) holds the npm package `@rankplus/emdash-accessibility`, for developers.

A site uses one of them.

## What is where

| Folder | What it holds |
| --- | --- |
| `registry/` | The plugin: its manifest, its code, and the texts and pictures of its page in the directory. |
| `core/` | The code both packages share. It is the same in both repositories. |
| `website-accessibility-by-rankplus/` | The files the toolbar is generated from: its script, styles, markup and translations. |

The published plugin carries the toolbar's script and styles minified. This is their readable source: `website-accessibility-by-rankplus/assets/` and `core/shell/shell.js`.

## Build and test

It is developed with Node.js 24 and npm 11.

```sh
npm ci
npm test
npm run typecheck
npm run build
```

The build writes `registry/dist/`. To check the manifest and make the archive that the directory takes:

```sh
cd registry
npx emdash-plugin validate
npx emdash-plugin bundle
```

After a change in `website-accessibility-by-rankplus/`, run `npm run wp`, which needs PHP 7.4 or later, and then the tests. It writes `core/wp-render.json`, from which the other commands generate the toolbar's markup and texts.

## Security

Report a security problem through [our contact page](https://www.rankplus.io/en/contact/), not in a public issue.

## License

GPL-2.0-or-later. The full text is in [`LICENSE`](LICENSE).

Made by [Rank+](https://www.rankplus.io/).
