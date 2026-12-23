import type { BlockResponse, FormBlock, TabBlock } from "@emdash-cms/blocks";
import { createPluginRuntimeTestHost, type PluginRuntimeTestHost } from "@emdash-cms/plugin-test";
import { env, withEnv } from "cloudflare:workers";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { CATALOG as NATIVE } from "../../core/src/generated/catalog.native";
import { CONFIG_CACHE, TOOLBAR_CACHE } from "../../core/src/handlers";
import { loaderSnippet } from "../../core/src/loader";
import { DIRECTORY_ID } from "./directory-id";

const PAGE = "/accessibility";
let host: PluginRuntimeTestHost;

beforeEach(async () => {
	host = await createPluginRuntimeTestHost();
});
afterEach(async () => {
	await host.dispose();
});

/** A visitor's request, through the host's own route policy. */
const visit = (route: string, method = "GET") =>
	host.actions.routes.request(route.split("?")[0]!, {
		method,
		url: `https://plugin.test/_emdash/api/plugins/${host.manifest.id}/${route}`,
	});
const data = async (route: string) => ((await (await visit(route)).json()) as { data: any }).data;

const tabs = (page: BlockResponse) => page.blocks.find((b): b is TabBlock => b.type === "tab")!.panels;
const field = (page: BlockResponse, id: string) =>
	tabs(page)
		.flatMap((panel) => panel.blocks.filter((b): b is FormBlock => b.type === "form"))
		.flatMap((form) => form.fields)
		.find((f) => f.action_id === id) as { initial_value?: unknown };
const enable = () => host.admin.submit(PAGE, "save_toolbar", { enabled: true });

describe("the public routes", () => {
	it("say the toolbar is off on a fresh install", async () => {
		expect(await data("config")).toEqual({ v: expect.stringMatching(/^1\.0\.0-[0-9a-f]{8}$/), enabled: false });
	});

	it("give the settings once the toolbar is switched on", async () => {
		await enable();
		expect(await data("config")).toMatchObject({ enabled: true, cfg: { lang: "en" } });
	});

	it("give the toolbar's texts in the language asked for", async () => {
		await enable();
		const { cfg } = await data("config?lang=he");
		expect(cfg.lang).toBe("he");
		const hebrew = NATIVE.wp.he[NATIVE.msgids.indexOf("High contrast")]!;
		expect(hebrew).toMatch(/[א-ת]/);
		expect(JSON.stringify(cfg)).toContain(hebrew);
		expect((await data("config?lang=ru")).cfg.lang).toBe("ru");
	});

	it("give the toolbar itself", async () => {
		const bar = await data("toolbar");
		expect(bar).toEqual({ v: (await data("config")).v, css: expect.any(String), js: expect.any(String) });
		expect(bar.css).toContain("rpwa-");
		expect(bar.js).toMatch(/window\.RPWAEmdash=\{start:/);
	});

	it("wrap the answer in data, as the loader reads it, and may be cached", async () => {
		for (const [route, cache] of [
			["config", CONFIG_CACHE],
			["toolbar", TOOLBAR_CACHE],
		] as const) {
			const response = await visit(route);
			expect(response.status).toBe(200);
			expect(response.headers.get("cache-control")).toBe(cache);
			expect(await response.json()).toMatchObject({ data: { v: expect.any(String) } });
		}
	});

	it("give the toolbar under its own version's address alone, so that no cache keeps it under another", async () => {
		const { v } = await data("config");
		const right = await visit(`toolbar?v=${v}`);
		expect(right.status).toBe(200);
		expect(right.headers.get("cache-control")).toBe(TOOLBAR_CACHE);
		const other = await visit("toolbar?v=1.0.1-00000000");
		expect(other.ok).toBe(false);
		expect(other.headers.get("cache-control")).toBe("private, no-store");
		expect(await other.text()).not.toContain("RPWAEmdash");
	});

	it.each(["config", "toolbar"])("refuse a POST: %s", async (route) => {
		const response = await visit(route, "POST");
		expect(response.status).toBe(405);
		expect(response.headers.get("allow")).toBe("GET");
	});

	it("are the only ones: any other name is refused", async () => {
		expect(host.manifest.routes).toEqual([
			expect.objectContaining({ name: "config", public: true, methods: ["GET"] }),
			expect.objectContaining({ name: "toolbar", public: true, methods: ["GET"] }),
			expect.objectContaining({ name: "admin", permission: "plugins:manage" }),
		]);
		expect(host.manifest.routes[2]).not.toHaveProperty("public", true);
		// EmDash treats a route it does not know as a private one.
		expect((await visit("ping")).status).toBe(401);
	});
});

describe("the settings screen", () => {
	// The test host runs EmDash's own Block Kit validation on every answer.
	it.each([
		["en", ["Toolbar", "Tools", "Setup"]],
		["he", ["סרגל", "כלים", "התקנה"]],
		["ar", ["Toolbar", "Tools", "Setup"]],
	])("has three tabs in %s", async (locale, labels) => {
		const page = await host.admin.loadPage(PAGE, { locale });
		expect(tabs(page).map((panel) => panel.label)).toEqual(labels);
		const json = JSON.stringify(page);
		for (const lang of ["en", "he"] as const) expect(json).not.toContain(`"${NATIVE.own[lang]!.tab_statement}"`);
	});

	it("gives the snippet with this plugin's address", async () => {
		const setup = tabs(await host.admin.loadPage(PAGE)).at(-1)!;
		const { code } = setup.blocks.find((b) => b.type === "code") as { code: string };
		expect(code).toBe(loaderSnippet("rankplus-accessibility"));
		// The snippet joins /_emdash/api/plugins/rankplus-accessibility/config of two parts.
		expect(code).toContain('fetch("/_emdash/api/plugins/rankplus-accessibility/" + route');
		expect(code).toContain('get("config?lang="');
		expect(code).toContain('get("toolbar?v="');
		expect(code).toContain("window.RPWAEmdash.start(");
	});

	it("saves, and shows what was saved", async () => {
		const page = await host.admin.submit(PAGE, "save_toolbar", { enabled: true, color: "#0A5", position: "right" });
		expect(page.toast).toEqual({ type: "success", message: "Settings saved." });
		const again = await host.admin.loadPage(PAGE);
		expect(field(again, "enabled").initial_value).toBe(true);
		expect(field(again, "color").initial_value).toBe("#00aa55");
		expect(field(again, "position").initial_value).toBe("right");
	});

	it("does nothing with a statement form", async () => {
		await enable();
		const before = await host.inspect.setting("rpwa");
		expect(before).toMatchObject({ enabled: true });
		const page = await host.admin.submit(PAGE, "save_statement", { org: "Example", email: "a@example.com" });
		expect(page.toast).toBeUndefined();
		expect(await host.inspect.setting("rpwa")).toEqual(before);
	});

	it("says when the pages asked for the toolbar", async () => {
		const banner = async () => JSON.stringify(tabs(await host.admin.loadPage(PAGE)).at(-1)!.blocks[0]);
		expect(await banner()).toContain("has not loaded");
		await data("config");
		expect(await banner()).toContain("last asked for the toolbar: ");
	});

	it("is for signed-in people who may manage plugins", async () => {
		const request = { method: "POST", headers: { "X-EmDash-Request": "1" }, body: { type: "page_load", page: PAGE } };
		expect((await host.actions.routes.request("admin", request)).status).toBe(401);
		const user = await host.fixtures.user({ email: "editor@example.com", role: "editor" });
		expect((await host.actions.routes.request("admin", { ...request, user })).status).toBe(403);
	});
});

describe("installed from the directory", () => {
	// The installer replaces the manifest's id, and nothing else, before it
	// stores the plugin (emdash/src/api/handlers/registry.ts).
	beforeEach(async () => {
		await host.dispose();
		const bindings = env as unknown as { EMDASH_PLUGIN_MANIFEST: string };
		const manifest = JSON.stringify({ ...JSON.parse(bindings.EMDASH_PLUGIN_MANIFEST), id: DIRECTORY_ID });
		host = await withEnv({ ...bindings, EMDASH_PLUGIN_MANIFEST: manifest }, () => createPluginRuntimeTestHost());
		expect(host.manifest.id).toBe(DIRECTORY_ID);
	});

	it("opens its settings screen, with a snippet that has its real address", async () => {
		const setup = tabs(await host.admin.loadPage(PAGE)).at(-1)!;
		const { code } = setup.blocks.find((b) => b.type === "code") as { code: string };
		expect(code).toBe(loaderSnippet(DIRECTORY_ID));
		expect(code).toContain(`/plugins/${DIRECTORY_ID}/`);
		expect(code).not.toContain("rankplus-accessibility");
	});

	it("saves its settings and gives them to the pages", async () => {
		await enable();
		expect(await data("config")).toMatchObject({ enabled: true, cfg: { lang: "en" } });
		expect(JSON.stringify(tabs(await host.admin.loadPage(PAGE)).at(-1))).toContain("last asked for the toolbar: ");
	});
});

it("asks for no access and contacts nothing", async () => {
	await enable();
	await data("config");
	await data("toolbar");
	expect(host.manifest.capabilities).toEqual([]);
	expect(host.manifest.allowedHosts).toEqual([]);
	expect(host.http.requests()).toEqual([]);
});
