export function getLoginDestination(
  role: string | undefined,
  callbackUrl: string,
  needsFaculty = false,
): string {
  if (role === "ADMIN") return "/admin";
  if (role === "ORG_ADMIN") return "/";

  const isSafeApplicationPath =
    callbackUrl.startsWith("/") &&
    !callbackUrl.startsWith("//") &&
    callbackUrl !== "/login" &&
    !callbackUrl.startsWith("/login?");

  const destination = isSafeApplicationPath ? callbackUrl : "/";

  return needsFaculty
    ? `/complete-profile?callbackUrl=${encodeURIComponent(destination)}`
    : destination;
}

export function getSignOutCallbackUrl(
  pathname?: string,
  basePath = process.env.NEXT_PUBLIC_BASE_PATH || "",
): string {
  const normalizedBasePath = basePath.replace(/\/+$/, "");
  if (normalizedBasePath) return `${normalizedBasePath}/`;

  const currentPath =
    pathname ?? (typeof window !== "undefined" ? window.location.pathname : "");

  if (currentPath === "/etraining" || currentPath.startsWith("/etraining/")) {
    return "/etraining/";
  }

  return "/";
}
