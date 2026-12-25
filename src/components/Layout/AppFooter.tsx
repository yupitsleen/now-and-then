import { cn } from "../../styles/theme";
import { useThemeClasses } from "../../hooks/useThemeClasses";
import { useLocale } from "../../contexts/LocaleContext";
import { CURRENT_GROUP } from "../../data/siteGroups";
import { Z_INDEX } from "../../constants/layout";

interface AppFooterProps {
  isMobile: boolean;
}

/**
 * Application footer with attribution
 */
export function AppFooter({ isMobile }: AppFooterProps) {
  const t = useThemeClasses();
  const { t: translate, getLabel } = useLocale();
  const title = translate("footer.title").replace("{location}", getLabel(CURRENT_GROUP.name, CURRENT_GROUP.nameArabic));
  const copyright = `© ${new Date().getFullYear()} ${title}`;

  return (
    <footer
      className={`fixed bottom-0 left-0 right-0 text-[#fefefe] shadow-lg transition-colors duration-200 ${t.flag.brandBg}`}
      style={{ zIndex: Z_INDEX.STICKY }}
    >
      {/* Desktop footer - ultra compact */}
      {!isMobile && (
        <div className="py-1.5">
          <div className={cn("container mx-auto px-4")}>
            <p className="text-[10px] text-center">
              {copyright} •{" "}
              <a
                href="https://github.com/yupitsleen/HeritageTracker"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-[#fefefe]/80 transition-colors"
                aria-label={translate("aria.viewGithub")}
              >
                {translate("footer.github")}
              </a>
            </p>
          </div>
        </div>
      )}

      {/* Mobile footer - compact */}
      {isMobile && (
        <div className="py-1.5">
          <div className={cn("container mx-auto px-4")}>
            <p className="text-[10px] text-center font-semibold">
              {title} •{" "}
              <a
                href="https://github.com/yupitsleen/HeritageTracker"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-[#fefefe]/80 transition-colors"
                aria-label={translate("aria.viewGithub")}
              >
                {translate("footer.github")}
              </a>
            </p>
            <p className="text-[9px] text-center mt-1 opacity-80">
              {copyright}
            </p>
          </div>
        </div>
      )}
    </footer>
  );
}
