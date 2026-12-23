## Before you start

Your site needs EmDash 1.8.0 or later and a sandbox runner, because plugins from this directory run in one. If your site has a runner already, go to step 1.

A site on Node.js needs these two packages:

```sh
npm install @emdash-cms/sandbox-workerd workerd
```

and this option of EmDash in `astro.config.mjs`:

```js
sandboxRunner: "@emdash-cms/sandbox-workerd/sandbox"
```

EmDash's documentation explains it under Plugin Sandbox, for Cloudflare too.

Then build and publish the site. **Registry** appears in the admin menu once the runner is in place.

## 1. Install and switch on

In your site's admin, open **Registry**, find this plugin and install it. Then open its **Accessibility** page. In the **Toolbar** tab, switch on **Enable toolbar** and save.

## 2. Paste the snippet

Copy the snippet from the **Setup** tab. Paste it once into your site's base layout, just before the closing body tag, and publish the site.

If someone else built your site, send them the snippet.

Now open a page of your site: the toolbar's button is at the side of the screen. The **Setup** tab shows when your pages last asked for the toolbar.

Later changes to the settings need no change to the layout. Visitors see them on pages they load a minute or so after you save.

## If the toolbar does not show

Possible reasons:

- **Enable toolbar** is off in the **Toolbar** tab.
- The snippet is missing from the layout, or the site was not built and published after you pasted it.
- The site sends a Content Security Policy that forbids inline scripts. It has to allow inline scripts and styles, `data:` images, and requests to the site itself.
- The site is behind a login wall or HTTP authentication. The snippet asks for the toolbar without cookies or passwords, so it gets no answer there.

## Uninstall

Uninstall the plugin in the admin, delete the snippet from the layout and publish the site.
