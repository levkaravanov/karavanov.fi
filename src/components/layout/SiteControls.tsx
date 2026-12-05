import Link from "next/link";
import { localeLabels, locales, type Locale } from "@/data/locales";
import { dictionary } from "@/data/navigation";
import { localizedPath } from "@/lib/i18n/routing";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

type SiteControlsProps = {
  locale: Locale;
};

export function SiteControls({ locale }: SiteControlsProps) {
  const copy = dictionary[locale];
  return (
    <div className="flex flex-wrap items-center gap-2">
      <div className="flex rounded-full p-1" role="group" aria-label={copy.accessibility.language}>
        {locales.map((item) => (
          <Link
            className={`inline-flex min-h-9 min-w-9 items-center justify-center rounded-full px-2.5 text-xs font-bold no-underline transition ${
              item === locale ? "bg-accent text-static-black" : "text-text-muted hover:text-text"
            }`}
            href={localizedPath(item)}
            aria-current={item === locale ? "page" : undefined}
            key={item}
          >
            {localeLabels[item]}
          </Link>
        ))}
      </div>
      <ThemeToggle
        labels={{ label: copy.theme.label, system: copy.theme.system, light: copy.theme.light, dark: copy.theme.dark }}
      />
    </div>
  );
}
