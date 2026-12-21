"use client";

import Link from "next/link";
import { useEffect, useId, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  OPEN_COOKIE_SETTINGS_EVENT,
  readConsent,
  writeConsent,
} from "@/lib/consent";
import { cn } from "@/lib/utils";

type View = "hidden" | "banner" | "settings";

export function CookieConsent() {
  const [view, setView] = useState<View>("hidden");
  const [analytics, setAnalytics] = useState(false);
  const [mounted, setMounted] = useState(false);
  const titleId = useId();

  useEffect(() => {
    setMounted(true);
    const existing = readConsent();
    if (existing) {
      setAnalytics(existing.analytics);
      setView("hidden");
    } else {
      setView("banner");
    }

    function onOpenSettings() {
      const current = readConsent();
      setAnalytics(current?.analytics ?? false);
      setView("settings");
    }

    window.addEventListener(OPEN_COOKIE_SETTINGS_EVENT, onOpenSettings);
    return () =>
      window.removeEventListener(OPEN_COOKIE_SETTINGS_EVENT, onOpenSettings);
  }, []);

  function save(nextAnalytics: boolean) {
    writeConsent(nextAnalytics);
    setAnalytics(nextAnalytics);
    setView("hidden");
  }

  if (!mounted || view === "hidden") return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      className="fixed right-4 bottom-4 left-4 z-[80] w-auto max-w-[22.5rem] rounded-md border border-border/80 bg-surface p-5 shadow-[0_18px_50px_rgba(15,20,18,0.14)] sm:right-6 sm:bottom-6 sm:left-auto sm:p-6"
    >
      <h2 id={titleId} className="font-display text-[1.05rem] font-medium tracking-tight">
        Cookies
      </h2>
      <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-muted sm:text-[0.8125rem]">
        We use essential cookies to run this site and remember your preferences.
        Optional analytics cookies are used only with your consent. See our{" "}
        <Link
          href="/cookies"
          className="font-medium text-foreground underline underline-offset-2"
        >
          Cookie Policy
        </Link>{" "}
        and{" "}
        <Link
          href="/privacy"
          className="font-medium text-foreground underline underline-offset-2"
        >
          Privacy Policy
        </Link>
        .
      </p>

      {view === "banner" ? (
        <div className="mt-5 flex flex-wrap gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="border-border"
            onClick={() => setView("settings")}
          >
            Cookie settings
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="border-border"
            onClick={() => save(false)}
          >
            Reject optional
          </Button>
          <Button type="button" size="sm" onClick={() => save(true)}>
            Accept
          </Button>

        </div>
      ) : (
        <>
          <div className="mt-5 space-y-4 border-t border-border pt-4">
            <label className="flex cursor-not-allowed items-start gap-3 opacity-60">
              <input
                type="checkbox"
                checked
                disabled
                className="mt-0.5 h-4 w-4 rounded-sm accent-foreground"
              />
              <span>
                <span className="block text-sm font-medium text-foreground">
                  Essential
                </span>
                <span className="mt-0.5 block text-xs leading-relaxed text-muted">
                  Required for security, basic function and storing your consent
                  choice.
                </span>
              </span>
            </label>

            <label className="flex cursor-pointer items-start gap-3">
              <input
                type="checkbox"
                checked={analytics}
                onChange={(e) => setAnalytics(e.target.checked)}
                className="mt-0.5 h-4 w-4 rounded-sm accent-foreground"
              />
              <span>
                <span className="block text-sm font-medium text-foreground">
                  Analytics
                </span>
                <span className="mt-0.5 block text-xs leading-relaxed text-muted">
                  Helps us understand aggregate traffic. Off by default.
                </span>
              </span>
            </label>
          </div>

          <div className="mt-5 flex justify-end gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="border-border"
              onClick={() => setView(readConsent() ? "hidden" : "banner")}
            >
              Back
            </Button>
            <Button type="button" size="sm" onClick={() => save(analytics)}>
              Save preferences
            </Button>

          </div>
        </>
      )}
    </div>
  );
}

export function CookieSettingsButton({
  className,
  children = "Cookie settings",
}: {
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <button
      type="button"
      className={cn("hover:text-foreground", className)}
      onClick={() => {
        window.dispatchEvent(new Event(OPEN_COOKIE_SETTINGS_EVENT));
      }}
    >
      {children}
    </button>
  );
}
