/**
 * Privacy-conscious analytics adapter.
 * Disabled until NEXT_PUBLIC_ANALYTICS_PROVIDER and domain are configured.
 */

export type AnalyticsEvent =
  | { name: "page_view"; path: string }
  | { name: "nav_interaction"; label: string }
  | { name: "search_usage"; queryLength: number }
  | { name: "contact_submit" }
  | { name: "external_link"; href: string }
  | { name: "article_engagement"; slug: string };

type AnalyticsAdapter = {
  enabled: boolean;
  track: (event: AnalyticsEvent) => void;
};

function hasAnalyticsConsent() {
  if (typeof window === "undefined") return false;
  try {
    const raw = window.localStorage.getItem("mathnetica-cookie-consent");
    if (!raw) return false;
    const parsed = JSON.parse(raw) as { analytics?: boolean };
    return parsed.analytics === true;
  } catch {
    return false;
  }
}

function createPlausibleAdapter(): AnalyticsAdapter {
  const domain = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN;
  const enabled =
    process.env.NEXT_PUBLIC_ANALYTICS_PROVIDER === "plausible" &&
    Boolean(domain);

  return {
    enabled,
    track(event) {
      if (!enabled || typeof window === "undefined") return;
      if (!hasAnalyticsConsent()) return;
      const plausible = (
        window as unknown as {
          plausible?: (name: string, options?: { props?: Record<string, string | number> }) => void;
        }
      ).plausible;
      if (!plausible) return;


      if (event.name === "page_view") {
        plausible("pageview");
        return;
      }

      plausible(event.name, {
        props: Object.fromEntries(
          Object.entries(event).filter(([key]) => key !== "name"),
        ) as Record<string, string | number>,
      });
    },
  };
}

export const analytics = createPlausibleAdapter();
