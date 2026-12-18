export function reportClientError(error: unknown, context: Record<string, unknown> = {}) {
  if (typeof console !== "undefined") {
    console.error("Application error", context, error);
  }
}
