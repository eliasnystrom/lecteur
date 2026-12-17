export const APP_ROUTES = {
  library: "/",
  reader: "/read/:textId",
  vocabulary: "/vocabulary",
} as const;

export function readerRoute(textId: string): string {
  return `/read/${encodeURIComponent(textId)}`;
}
