// Build replacements keep backend SDKs and endpoints out of the extension bundle.
export async function createViewCounter(): Promise<(slug: string) => Promise<void>> {
  return async (_slug: string) => {};
}
export async function createReactionWriter(): Promise<(request: unknown) => Promise<void>> {
  return async (_request: unknown) => {};
}
