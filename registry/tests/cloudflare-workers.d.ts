// The part of workerd's module that the tests use.
declare module "cloudflare:workers" {
	export const env: object;
	export function withEnv<T>(env: object, run: () => T): T;
}
