import { emdashPluginTest } from "@emdash-cms/plugin-test/config";
import { defineConfig } from "vitest/config";

export default defineConfig({
	test: {
		projects: [
			// Inside workerd, as EmDash runs the plugin.
			{
				plugins: [emdashPluginTest()],
				test: { name: "plugin", include: ["tests/plugin.test.ts"] },
			},
			// In Node: they read files.
			{ test: { name: "size", include: ["tests/size.test.ts", "tests/id.test.ts", "tests/package.test.ts"] } },
		],
	},
});
