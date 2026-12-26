import { useEffect, useState } from "react";
import { usePreferences } from "../../context/PreferencesContext";

export default function LiveClock() {
  const { lang } = usePreferences();
  const [tick, setTick] = useState(() => Date.now());

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTick(Date.now());
    }, 30000);
    return () => window.clearInterval(timer);
  }, []);

  const time = (() => {
    try {
      return new Intl.DateTimeFormat(lang === "ar" ? "ar-SA" : "en-US", {
        timeZone: "Asia/Riyadh",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      }).format(new Date(tick));
    } catch {
      return "";
    }
  })();

  if (!time) return null;

  return (
    <span className="inline-flex items-center gap-2 font-mono text-[11px] tabular-nums text-[var(--color-ink-secondary)]">
      <span className="relative flex h-2 w-2" aria-hidden="true">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--color-olive)] opacity-55" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--color-olive)]" />
      </span>
      <span dir="ltr">{time}</span>
    </span>
  );
}
