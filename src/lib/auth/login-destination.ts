export function getLoginDestination(
  role: string | undefined,
  callbackUrl: string,
  needsFaculty = false,
): string {
  if (role === "ADMIN") return "/admin";
  if (role === "ORG_ADMIN") return "/";

  const isLoginPath = /^(\/etraining)?\/login([/?#]|$)/.test(callbackUrl);
  const isSafeApplicationPath =
    callbackUrl.startsWith("/") &&
    !callbackUrl.startsWith("//") &&
    !isLoginPath;

  const destination = isSafeApplicationPath ? callbackUrl : "/";

  return needsFaculty
    ? `/complete-profile?callbackUrl=${encodeURIComponent(destination)}`
    : destination;
}

export function withAppBasePath(
  path: string,
  pathname?: string,
  basePath = process.env.NEXT_PUBLIC_BASE_PATH || "",
): string {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const configuredBase = basePath.replace(/\/+$/, "");

  const currentPath =
    pathname ?? (typeof window !== "undefined" ? window.location.pathname : "");
  const detectedBase =
    configuredBase ||
    (currentPath === "/etraining" || currentPath.startsWith("/etraining/")
      ? "/etraining"
      : "");

  if (!detectedBase) return normalizedPath;
  if (
    normalizedPath === detectedBase ||
    normalizedPath.startsWith(`${detectedBase}/`)
  ) {
    return normalizedPath;
  }

  return normalizedPath === "/"
    ? `${detectedBase}/`
    : `${detectedBase}${normalizedPath}`;
}

export function getSignOutCallbackUrl(
  pathname?: string,
  basePath = process.env.NEXT_PUBLIC_BASE_PATH || "",
): string {
  return withAppBasePath("/", pathname, basePath);
}
