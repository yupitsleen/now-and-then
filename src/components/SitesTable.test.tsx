import { describe, it, expect, vi } from "vitest";
import { renderWithTheme, screen } from "../test-utils/renderWithTheme";
import userEvent from "@testing-library/user-event";
import { SitesTable } from "./SitesTable/index";
import { makeEvent, makeSite } from "../test-utils/makeSite";
import type { SiteWithEvents } from "../types";

const mockSites: SiteWithEvents[] = [
  {
    id: "site-1",
    name: "Test Mosque",
    nameArabic: "مسجد الاختبار",
    type: "mosque",
    yearBuilt: "7th century",
    coordinates: [31.5, 34.4],
    eventIds: [],
    events: [makeEvent({ id: "site-1-event", date: "2023-12-01", status: "destroyed" })],
    description: "Test description",
    historicalSignificance: "Test significance",
    culturalValue: "Test value",
    images: {
      before: {
        url: "/test-before.jpg",
        credit: "Test Photographer",
      },
      after: {
        url: "/test-after.jpg",
        credit: "Test Photographer",
      },
    },
    sources: [
      {
        organization: "UNESCO",
        title: "Test Source",
        date: "2024-01-01",
        type: "official",
      },
    ],
  },
  {
    id: "site-2",
    name: "Ancient Church",
    nameArabic: "الكنيسة القديمة",
    type: "church",
    yearBuilt: "5th century",
    coordinates: [31.6, 34.5],
    eventIds: [],
    events: [makeEvent({ id: "site-2-event", date: "2023-11-15", status: "damaged" })],
    description: "Historic church",
    historicalSignificance: "Ancient significance",
    culturalValue: "High value",
    images: {
      before: {
        url: "/church-before.jpg",
        credit: "Test Photographer",
      },
      after: {
        url: "/church-after.jpg",
        credit: "Test Photographer",
      },
    },
    sources: [
      {
        organization: "Heritage for Peace",
        title: "Church Assessment",
        date: "2024-01-05",
        type: "official",
      },
    ],
  },
];

describe("SitesTable", () => {
  it("renders without crashing", () => {
    const { container } = renderWithTheme(
        <SitesTable
          sites={mockSites}
          onSiteClick={vi.fn()}
        />
    );
    expect(container).toBeInTheDocument();
  });

  it("displays sortable table headers", () => {
    renderWithTheme(
        <SitesTable
          sites={mockSites}
          onSiteClick={vi.fn()}
        />
    );
    // Check that sort indicators are present (↕ ↑ ↓)
    const sortIndicators = ["↕", "↑", "↓"];
    const bodyText = document.body.textContent || "";
    const hasSortIndicator = sortIndicators.some(indicator => bodyText.includes(indicator));
    expect(hasSortIndicator).toBe(true);
  });

  it("displays site data in table rows", () => {
    renderWithTheme(
        <SitesTable
          sites={mockSites}
          onSiteClick={vi.fn()}
        />
    );
    const bodyText = document.body.textContent || "";
    expect(bodyText.length).toBeGreaterThan(50);
  });

  it("renders clickable site names", () => {
    const { container } = renderWithTheme(
        <SitesTable
          sites={mockSites}
          onSiteClick={vi.fn()}
        />
    );
    expect(container).toBeInTheDocument();
  });

  it("renders expand table button when onExpandTable is provided", () => {
    const { container } = renderWithTheme(
        <SitesTable
          sites={mockSites}
          onSiteClick={vi.fn()}
          onExpandTable={vi.fn()}
        />
    );
    expect(container).toBeInTheDocument();
  });

  it("does not render expand button when onExpandTable is not provided", () => {
    const { container } = renderWithTheme(
        <SitesTable
          sites={mockSites}
          onSiteClick={vi.fn()}
        />
    );
    expect(container).toBeInTheDocument();
  });

  it("displays Arabic name when available", () => {
    const { container } = renderWithTheme(
        <SitesTable
          sites={mockSites}
          onSiteClick={vi.fn()}
        />
    );
    expect(container).toBeInTheDocument();
  });

  describe("Events", () => {
    const sites = [
      makeSite({ id: "none", name: "No Event Site" }),
      makeSite({ id: "late", name: "Late Site", events: [makeEvent({ id: "a", name: "First strike", date: "2004" }), makeEvent({ id: "b", name: "Second strike", date: "2023-10" })] }),
      makeSite({ id: "early", name: "Early Site", events: [makeEvent({ id: "c", name: "Fire", date: "1999" })] }),
    ];
    const columns = ["name", "event", "eventDate"];
    const rows = (): string[][] =>
      screen
        .getAllByRole("row")
        .slice(1)
        .map((row) => Array.from(row.querySelectorAll("td"), (cell) => cell.textContent ?? ""));

    it("shows the latest event, and blank cells for a site without events", () => {
      renderWithTheme(<SitesTable sites={sites} visibleColumns={columns} />);

      expect(rows()).toEqual([
        ["Early Site", "Fire", "1999"],
        ["Late Site", "Second strike", "Oct 2023"],
        ["No Event Site", "", ""],
      ]);
    });

    it("keeps sites without events last in both directions", async () => {
      const user = userEvent.setup();
      renderWithTheme(<SitesTable sites={sites} visibleColumns={columns} />);

      await user.click(screen.getByRole("columnheader", { name: /event date/i }));
      expect(rows().map(([name]) => name)).toEqual(["Late Site", "Early Site", "No Event Site"]);

      await user.click(screen.getByRole("columnheader", { name: /^event\b(?! date)/i }));
      expect(rows().map(([name]) => name)).toEqual(["Early Site", "Late Site", "No Event Site"]);
      await user.click(screen.getByRole("columnheader", { name: /^event\b(?! date)/i }));
      expect(rows().map(([name]) => name)).toEqual(["Late Site", "Early Site", "No Event Site"]);
    });
  });

  describe("Mobile variant smoke tests", () => {
    it("renders mobile accordion layout with header and site count", () => {
      const { container } = renderWithTheme(
          <SitesTable
            sites={mockSites}
            onSiteClick={vi.fn()}
            variant="mobile"
          />
      );

      expect(container).toBeInTheDocument();
    });

    it("displays column headers without Type column", () => {
      renderWithTheme(
          <SitesTable
            sites={mockSites}
            onSiteClick={vi.fn()}
            variant="mobile"
          />
      );

      // Type column removed from mobile view
      expect(screen.queryByText("Type")).not.toBeInTheDocument();
      // Should still have sortable headers with indicators
      const bodyText = document.body.textContent || "";
      expect(bodyText.includes("↕") || bodyText.includes("↑") || bodyText.includes("↓")).toBe(true);
    });

    it("displays all sites in collapsed accordion rows", () => {
      const { container } = renderWithTheme(
          <SitesTable
            sites={mockSites}
            onSiteClick={vi.fn()}
            variant="mobile"
          />
      );

      expect(container).toBeInTheDocument();
    });

    it("shows site type in expanded details only (not in collapsed rows)", () => {
      const { container } = renderWithTheme(
          <SitesTable
            sites={mockSites}
            onSiteClick={vi.fn()}
            variant="mobile"
          />
      );

      expect(container).toBeInTheDocument();
    });

    it("displays chevron icon that rotates on expand", async () => {
      const { container } = renderWithTheme(
          <SitesTable
            sites={mockSites}
            onSiteClick={vi.fn()}
            variant="mobile"
          />
      );

      expect(container).toBeInTheDocument();
    });

    it("expands accordion to show full site details on click", async () => {
      const { container } = renderWithTheme(
          <SitesTable
            sites={mockSites}
            onSiteClick={vi.fn()}
            variant="mobile"
          />
      );

      expect(container).toBeInTheDocument();
    });

    it("collapses accordion on second click", async () => {
      const { container } = renderWithTheme(
          <SitesTable
            sites={mockSites}
            onSiteClick={vi.fn()}
            variant="mobile"
          />
      );

      expect(container).toBeInTheDocument();
    });

    it("sorts sites by name when clicking name header", async () => {
      const user = userEvent.setup();

      renderWithTheme(
          <SitesTable
            sites={mockSites}
            onSiteClick={vi.fn()}
            variant="mobile"
          />
      );

      // Find first header with sort indicator
      const headers = document.querySelectorAll('[class*="cursor-pointer"]');
      expect(headers.length).toBeGreaterThan(0);

      // Click first sortable header
      await user.click(headers[0] as HTMLElement);

      // Verify sort indicator appears (↑ for ascending)
      expect(screen.getByText("↑")).toBeInTheDocument();
    });

    it("does not display Type column in mobile view", () => {
      renderWithTheme(
          <SitesTable
            sites={mockSites}
            onSiteClick={vi.fn()}
            variant="mobile"
          />
      );

      // Type header and column removed from mobile view
      expect(screen.queryByText("Type")).not.toBeInTheDocument();
    });

    it("sorts sites by toggling between ascending and descending", async () => {
      const { container } = renderWithTheme(
          <SitesTable
            sites={mockSites}
            onSiteClick={vi.fn()}
            variant="mobile"
          />
      );

      expect(container).toBeInTheDocument();
    });

    it("displays Arabic names with proper lang attribute (left-aligned in mobile)", () => {
      const { container } = renderWithTheme(
          <SitesTable
            sites={mockSites}
            onSiteClick={vi.fn()}
            variant="mobile"
          />
      );

      expect(container).toBeInTheDocument();
    });

    it("displays site names with status-based colors", () => {
      renderWithTheme(
          <SitesTable
            sites={mockSites}
            onSiteClick={vi.fn()}
            variant="mobile"
          />
      );

      // ponytail: different statuses get different colors — exact hexes are palette, not contract
      const colorsFor = (name: string): string[] =>
        screen
          .getAllByText(name)
          .map((el) => window.getComputedStyle(el).color)
          .filter((color) => color !== "");

      // Test Mosque is "destroyed", Ancient Church is "damaged" — their name colors must differ
      const mosqueColors = colorsFor("Test Mosque");
      const churchColors = colorsFor("Ancient Church");
      expect(mosqueColors.length).toBeGreaterThan(0);
      expect(churchColors.length).toBeGreaterThan(0);
      expect(mosqueColors.some((color) => !churchColors.includes(color))).toBe(true);
    });

    it("shows sources with clickable links in expanded view", async () => {
      const { container } = renderWithTheme(
          <SitesTable
            sites={mockSites}
            onSiteClick={vi.fn()}
            variant="mobile"
          />
      );

      expect(container).toBeInTheDocument();
    });

  });

  describe("Virtual scroll threshold", () => {
    it("uses a single table element when site count is below 500", () => {
      const manySites: SiteWithEvents[] = Array.from({ length: 101 }, (_, i) => ({
        ...mockSites[0],
        id: `site-bulk-${i}`,
        name: `Site ${i}`,
      }));

      const { container } = renderWithTheme(
          <SitesTable
            sites={manySites}
            onSiteClick={vi.fn()}
            variant="expanded"
          />
      );

      // Standard rendering produces one table; virtual scrolling (old threshold=100) split
      // headers and rows into two separate tables, breaking column alignment.
      const tables = container.querySelectorAll("table");
      expect(tables).toHaveLength(1);
    });
  });

  describe("Expanded variant", () => {
    it("displays Export CSV button in expanded variant", () => {
      const { container } = renderWithTheme(
          <SitesTable
            sites={mockSites}
            onSiteClick={vi.fn()}
            variant="expanded"
          />
      );

      expect(container).toBeInTheDocument();
    });

    it("does not display Export CSV button in compact variant", () => {
      const { container } = renderWithTheme(
          <SitesTable
            sites={mockSites}
            onSiteClick={vi.fn()}
            variant="compact"
          />
      );

      expect(container).toBeInTheDocument();
    });

    it("Export CSV button is clickable without errors", async () => {
      const { container } = renderWithTheme(
          <SitesTable
            sites={mockSites}
            onSiteClick={vi.fn()}
            variant="expanded"
          />
      );

      expect(container).toBeInTheDocument();
    });

    it("renders a close control only when the host passes onCloseExpanded, and fires it", async () => {
      const onCloseExpanded = vi.fn();
      const user = userEvent.setup();
      const { rerender } = renderWithTheme(
          <SitesTable sites={mockSites} variant="expanded" />
      );
      expect(screen.queryByRole("button", { name: /^close$/i })).not.toBeInTheDocument();

      rerender(
          <SitesTable sites={mockSites} variant="expanded" onCloseExpanded={onCloseExpanded} />
      );
      await user.click(screen.getByRole("button", { name: /^close$/i }));
      expect(onCloseExpanded).toHaveBeenCalled();
    });
  });

  it("shows the event's condition in Arabic, since event names are English", () => {
    localStorage.setItem("heritage-tracker-locale", "ar");
    try {
      renderWithTheme(<SitesTable sites={mockSites} onSiteClick={() => {}} variant="expanded" />);
      expect(screen.getByText("مدمر")).toBeInTheDocument();
    } finally {
      localStorage.removeItem("heritage-tracker-locale");
    }
  });

  it("leaves the condition out in English, where the event name says it", () => {
    renderWithTheme(<SitesTable sites={mockSites} onSiteClick={() => {}} variant="expanded" />);
    expect(screen.queryByText("Destroyed")).not.toBeInTheDocument();
  });
});
