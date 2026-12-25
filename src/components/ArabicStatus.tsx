import { useLocale, useTranslation } from "../contexts/LocaleContext";
import { translateStatus } from "../utils/format";

/** An event's condition, shown under its name in Arabic because event names are English. */
export function ArabicStatus({ status }: { status?: string }): React.ReactElement | null {
  const { locale } = useLocale();
  const translate = useTranslation();
  if (locale !== "ar" || !status) return null;
  return (
    <span className="block" dir="rtl">
      {translateStatus(translate, status)}
    </span>
  );
}
