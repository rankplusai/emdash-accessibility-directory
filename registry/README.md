# Accessibility+ - Accessibility toolbar by Rank+

An accessibility toolbar for your EmDash site. Visitors open it from a button on the page and adjust the site to the way they read, see and navigate.

## What visitors get

- **Navigation:** keyboard navigation, highlighting of hidden elements, smart navigation with number keys, a text reader and voice commands.
- **Contrast and color:** high, dark and light contrast, monochrome, low and high saturation, and four color-blindness filters.
- **Content:** text size, line, word and letter spacing, a readable font, page zoom, larger black or white cursor, stop animations, highlighted links and headings, image descriptions, bionic reading, a magnifier, a reading focus and a virtual keyboard.

Voice commands need a page that may use the microphone, and EmDash's default page headers do not allow it; where the browser can tell, the tool is then not shown. To allow it, have your site send its own `Permissions-Policy` header, for example from `src/middleware.ts`, with the value `camera=(), microphone=(self), geolocation=(), payment=()`. Your header replaces EmDash's default one, so keep the other restrictions in it.

The toolbar is in English, Hebrew, Arabic, Russian and German. It follows the language of the page, and is in English on pages in any other language.

You choose the color, the side of the screen and which tools are shown, and can link to your own accessibility statement page. Form fields on your pages that have no label get one for screen readers, an `aria-label` made from their placeholder, title or name; you can switch this off. The settings screen is in English and Hebrew.

## Set it up

Your site needs EmDash 1.8.0 or later and a sandbox runner: plugins from EmDash's plugin directory run in it. A site on Node.js needs these two packages:

```sh
npm install @emdash-cms/sandbox-workerd workerd
```

and this option of EmDash in `astro.config.mjs`: `sandboxRunner: "@emdash-cms/sandbox-workerd/sandbox"`. EmDash's documentation explains it under Plugin Sandbox, for Cloudflare too.

Then build and publish the site. **Registry** appears in the admin menu once the runner is in place.

1. In the admin, open **Registry**, install this plugin and open its **Accessibility** page.
2. In the **Toolbar** tab, switch on **Enable toolbar** and save.
3. Copy the snippet from the **Setup** tab and paste it once into your site's base layout, just before the closing body tag. If someone else built your site, send them the snippet.

Publish the site again after pasting the snippet. Later changes to the settings need no change to the layout. Visitors see them on pages they load a minute or so after you save.

If your site sends a Content Security Policy, it has to allow inline scripts and styles, `data:` images, and requests to the site itself. A site behind a login wall or HTTP authentication does not get the toolbar: the snippet asks for it without cookies or passwords.

## Use one package

This toolbar comes in two packages: this plugin in EmDash's plugin directory, and an npm package for developers, `@rankplus/emdash-accessibility`. Use one of them.

If you are moving from this plugin to the npm package, uninstall this plugin, delete the snippet you pasted into your layout, then enter your settings again. They are not carried over.

## Privacy

- The plugin and the toolbar send no requests to other sites and do no tracking. The plugin asks for no access to your content.
- A visitor's choices stay in their own browser: in local storage, plus one cookie that remembers for 30 days that they turned the toolbar off.
- While you edit a page in place with EmDash's visual editing, the toolbar shows but remembers nothing.
- Reading aloud and voice commands use the browser's own speech services. Depending on the browser, these may process the text or the audio remotely.

## About

Made by [Rank+](https://www.rankplus.io/). Report a security problem through [our contact page](https://www.rankplus.io/en/contact/).

Source: <https://github.com/rankplusai/emdash-accessibility-directory>

License: GPL-2.0-or-later.
