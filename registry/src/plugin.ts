import type { PluginContext, SandboxedPlugin } from "emdash/plugin";

import { adminRoute } from "../../core/src/admin.ts";
import { CATALOG } from "../../core/src/generated/catalog.registry.ts";
import { CONFIG_CACHE, configRoute, type Host, TOOLBAR_CACHE, toolbarRoute } from "../../core/src/handlers.ts";
import { setCatalog } from "../../core/src/i18n.ts";

setCatalog(CATALOG);

const hostOf = (ctx: PluginContext): Host => ({
	settings: ctx.settings,
	kv: ctx.kv,
	pluginId: ctx.plugin.id,
	variant: "registry",
});

const plugin: SandboxedPlugin = {
	routes: {
		// Public, because every visitor's page asks for them: the toolbar's
		// settings, and its script and stylesheet.
		config: {
			public: true,
			methods: ["GET"],
			request: { body: "none" },
			cacheControl: CONFIG_CACHE,
			handler: async (routeCtx, ctx) => configRoute(hostOf(ctx), routeCtx.request.url),
		},
		toolbar: {
			public: true,
			methods: ["GET"],
			request: { body: "none" },
			cacheControl: TOOLBAR_CACHE,
			handler: async (routeCtx) => toolbarRoute(routeCtx.request.url),
		},
		// The settings screen.
		admin: {
			permission: "plugins:manage",
			handler: async (routeCtx, ctx) => adminRoute(hostOf(ctx), routeCtx.input, routeCtx.ui, ctx.site?.name ?? ""),
		},
	},
};

export default plugin;
