/// <reference types="node" />

// Reads dist/, which this package's `test` script builds first.
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { CATALOG as NATIVE } from "../../core/src/generated/catalog.native";
import render from "../../core/wp-render.json";

const LIMIT = 126_000;
const file = readFileSync(resolve(import.meta.dirname, "../dist/plugin.mjs"));
const code = file.toString("utf8");

describe("dist/plugin.mjs", () => {
	it(`is ${file.length} bytes, at most ${LIMIT}`, () => {
		expect(file.length).toBeLessThanOrEqual(LIMIT);
	});

	it("is not disguised", () => {
		for (const text of ["atob(", "DecompressionStream", "eval(", "new Function"]) expect(code).not.toContain(text);
		expect(code).not.toMatch(/[A-Za-z0-9+/=]{2000}/);
	});

	it("has no statement generator", () => {
		for (const text of [
			"STATEMENT_BLOCKS",
			"Applicable standard",
			"Section 508",
			"IS 5568",
			"WCAG",
			"Organization / website name",
			"Accessibility statement page",
			"Contact email",
			"Contact phone",
			"save_statement",
			"legal_note",
			"tab_statement",
			"statement_help",
			"statement_lang",
			"copy_help",
		])
			expect(code.includes(text), text).toBe(false);
		for (const { label } of Object.values(render.regions)) expect(code.includes(label), label).toBe(false);
		for (const { msgid } of render.statementStructure.filter((block) => block.type === "p"))
			for (const part of msgid.split("%s").filter((text) => text.length > 20)) expect(code).not.toContain(part);
		for (const lang of ["en", "he"] as const) expect(code).not.toContain(NATIVE.own[lang]!.legal_note);
		// The texts it does carry are found this way.
		expect(code).toContain(NATIVE.own.he!.tools_help);
	});

	it("has the toolbar's script once", () => {
		expect(code.split("if(window.RPWAEmdash)return;").length - 1).toBe(1);
	});

	it("names no address but Rank+'s and the W3C's", () => {
		const hosts = new Set([...code.matchAll(/https?:\/\/(\w[\w.-]*)/g)].map((match) => match[1]));
		// localhost is only the base that a request address is parsed against.
		expect([...hosts].sort()).toEqual(["localhost", "www.rankplus.io", "www.w3.org"]);
	});
});
