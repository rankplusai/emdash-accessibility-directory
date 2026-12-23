This plugin adds an accessibility toolbar to your EmDash site. Visitors open it from a button on the page and adjust the site to the way they read, see and navigate.

## What visitors get

- **Navigation:** keyboard navigation, highlighting of hidden elements, smart navigation with number keys, a text reader and voice commands.
- **Contrast and color:** high, dark and light contrast, monochrome, low and high saturation, and four color-blindness filters.
- **Content:** text size, line, word and letter spacing, a readable font, page zoom, a larger black or white cursor, stop animations, highlighted links and headings, image descriptions, bionic reading, a magnifier, a reading focus and a virtual keyboard.

Voice commands need a page that may use the microphone, and EmDash's default page headers do not allow it. The FAQ explains how to change that.

The toolbar is in English, Hebrew, Arabic, Russian and German. It follows the language of the page, and is in English on pages in any other language.

## What you choose

- The toolbar's color and the side of the screen its button is on.
- Which tools are shown.
- Whether form fields on your pages that have no label get one for screen readers: an `aria-label` made from their placeholder, title or name. This is on until you switch it off.
- A link from the toolbar to your own accessibility statement page, if you have one.

The settings screen is in English and Hebrew.

## For developers

There is also an npm package, `@rankplus/emdash-accessibility`. It adds the toolbar without a pasted snippet and also includes a starting text for an accessibility statement. Use this plugin or the package, not both.

## About Rank+

This plugin is made by [Rank+](https://www.rankplus.io/en/). Read more about [our accessibility toolbar](https://www.rankplus.io/en/tools/accessibility-plugin/).
