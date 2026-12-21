export function securityHeaders(isProduction: boolean): Record<string, string> {
  // React/Next dev tooling needs eval(); keep production CSP strict.
  const googleTagSrc =
    "https://www.googletagmanager.com https://*.googletagmanager.com";
  const scriptSrc = isProduction
    ? `script-src 'self' 'unsafe-inline' ${googleTagSrc}`
    : `script-src 'self' 'unsafe-inline' 'unsafe-eval' ${googleTagSrc}`;

  const csp = [
    "default-src 'self'",
    scriptSrc,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob: https:",
    "font-src 'self' data:",
    `connect-src 'self' ${googleTagSrc} https://www.google-analytics.com https://*.google-analytics.com https://analytics.google.com https://*.analytics.google.com https://www.google.com`,
    "frame-src https://www.googletagmanager.com",
    "frame-ancestors 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "object-src 'none'",
  ].join("; ");

  const headers: Record<string, string> = {
    "Content-Security-Policy": csp,
    "X-Content-Type-Options": "nosniff",
    "Referrer-Policy": "strict-origin-when-cross-origin",
    "Permissions-Policy":
      "camera=(), microphone=(), geolocation=(), interest-cohort=()",
    "X-Frame-Options": "DENY",
    "X-DNS-Prefetch-Control": "on",
  };

  if (isProduction) {
    headers["Strict-Transport-Security"] =
      "max-age=63072000; includeSubDomains; preload";
  }

  return headers;
}
