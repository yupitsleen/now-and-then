import { ArabicStatus } from "./ArabicStatus";
import type { SiteEvent } from "../types";
import { getStatusColor, cn } from "../styles/theme";

interface StatusBadgeProps {
  event: SiteEvent;
  className?: string;
}

/** An event's name on its status color. */
export function StatusBadge({ event, className }: StatusBadgeProps): React.ReactElement {
  return (
    <div className={cn(getStatusColor(event.status), "px-4 py-2 text-sm font-semibold text-white", className)}>
      {event.name}
      <ArabicStatus status={event.status} />
    </div>
  );
}
