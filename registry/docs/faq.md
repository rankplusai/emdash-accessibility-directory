### Why do I have to paste a snippet?

EmDash does not let plugins from its directory add scripts to your pages. You add the snippet once, and it loads the toolbar.

### What is stored about visitors?

The plugin stores nothing about them on your site's server. A visitor's choices stay in their own browser. If they turn the toolbar off, one cookie remembers that for 30 days.

### Does anything leave the browser?

The plugin and the toolbar send no requests to other sites. Reading aloud and voice commands use the browser's own speech services, and depending on the browser, these may process the text or the audio remotely.

### Why are voice commands missing?

They need the microphone, and EmDash's default page headers do not allow it. Where the browser can tell, the tool is then not shown. To allow it, have your site send this `Permissions-Policy` header:

`camera=(), microphone=(self), geolocation=(), payment=()`

It replaces EmDash's default header, so keep the other restrictions in it.

### Does it work on a site behind a login?

No. The snippet asks for the toolbar without cookies or passwords, so a site behind a login wall or HTTP authentication does not get it.

### Can I open the toolbar from my own link?

Yes. Link to `#rpwa-accessibility`, for example from a menu or the footer.

### Can I move to the npm package, or back?

Yes. They are separate plugins with separate settings, so use only one. Remove the one you have, delete its snippet if you pasted one, and enter your settings again.

### Why does the toolbar ignore my choices while I edit?

On a page you are editing in place, the toolbar shows but does not apply or change saved choices.

### Is there a legal guarantee?

No. The toolbar helps visitors adjust a site. It does not repair the site's own code or content, and does not make a site meet any law or standard.
