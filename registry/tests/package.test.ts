/// <reference types="node" />

// The manifest, and the texts of the plugin's page in the directory.

import { readdirSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { PLUGIN_VERSION } from "../../core/src/version";
import pkg from "../package.json";

const read = (name: string) => readFileSync(resolve(import.meta.dirname, "..", name), "utf8");
const manifest = JSON.parse(read("emdash-plugin.jsonc").replace(/^\s*\/\/.*$/gm, "")) as {
	repo: string;
	sections: Record<string, { file: string }>;
};
const sections = readdirSync(resolve(import.meta.dirname, "../docs")).map((name) => `docs/${name}`);

it("has the plugin's version", () => {
	expect(pkg.version).toBe(PLUGIN_VERSION);
});

describe("the directory page", () => {
	it("shows every text in docs/", () => {
		expect(Object.values(manifest.sections).map(({ file }) => file.replace("./", "")).sort()).toEqual(sections.sort());
	});

	it.each(sections)("has texts within the directory's limits: %s", (name) => {
		const text = read(name);
		expect([...new Intl.Segmenter("en", { granularity: "grapheme" }).segment(text)].length).toBeLessThanOrEqual(2000);
		expect(Buffer.byteLength(text)).toBeLessThanOrEqual(20_000);
	});

	it("names the source repository", () => {
		expect(manifest.repo).toBe("https://github.com/rankplusai/emdash-accessibility-directory");
		expect(read("README.md")).toContain(`Source: <${manifest.repo}>`);
	});
});
