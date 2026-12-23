/// <reference types="node" />

import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { expect, it } from "vitest";
// Not one of emdash's exports, so it is read from its source.
import { makeRegistryPluginId } from "../../node_modules/emdash/src/registry/plugin-id.ts";
import { DIRECTORY_ID } from "./directory-id";

it("the directory id comes from the manifest's publisher and slug", async () => {
	const jsonc = readFileSync(resolve(import.meta.dirname, "../emdash-plugin.jsonc"), "utf8");
	const { publisher, slug } = JSON.parse(jsonc.replace(/^\s*\/\/.*$/gm, "")) as { publisher: string; slug: string };
	expect(await makeRegistryPluginId(publisher, slug)).toBe(DIRECTORY_ID);
});
