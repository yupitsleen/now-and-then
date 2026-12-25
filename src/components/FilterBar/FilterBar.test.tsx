import { describe, it, expect, vi } from "vitest";
import { userEvent } from "@testing-library/user-event";
import { renderWithTheme, screen } from "../../test-utils/renderWithTheme";
import { FilterBar } from "./FilterBar";
import { makeEvent } from "../../test-utils/makeSite";
import type { SiteWithEvents, FilterState } from "../../types";

describe("FilterBar", () => {
  const mockFilters: FilterState = {
    selectedTypes: [],
    selectedStatuses: [],
    eventDateStart: null,
    eventDateEnd: null,
    creationYearStart: null,
    creationYearEnd: null,
    searchTerm: "",
  };

  const mockOnFilterChange = vi.fn();

  const mockProps = {
    filters: mockFilters,
    onFilterChange: mockOnFilterChange,
  };

  it("renders without crashing", () => {
    const { container } = renderWithTheme(
        <FilterBar {...mockProps} />
    );
    expect(container).toBeInTheDocument();
  });

  describe("Default Date Values", () => {
    const mockSites: SiteWithEvents[] = [
      {
        id: "1",
        name: "Ancient Mosque",
        type: "mosque",
        yearBuilt: "800 BCE",
        coordinates: [31.5, 34.5],
        status: "destroyed",
        eventIds: [],
        events: [makeEvent({ id: "1-event", date: "2023-10-15", status: "destroyed" })],
        dateDestroyed: "2023-10-15",
        description: "Test site",
        historicalSignificance: "High",
        culturalValue: "High",
        sources: [],
      },
      {
        id: "2",
        name: "Medieval Church",
        type: "church",
        yearBuilt: "12th century",
        coordinates: [31.6, 34.6],
        status: "damaged",
        eventIds: [],
        events: [makeEvent({ id: "2-event", date: "2023-12-20", status: "damaged" })],
        dateDestroyed: "2023-12-20",
        description: "Test site",
        historicalSignificance: "High",
        culturalValue: "High",
        sources: [],
      },
      {
        id: "3",
        name: "Modern Museum",
        type: "museum",
        yearBuilt: "1950",
        coordinates: [31.7, 34.7],
        status: "destroyed",
        eventIds: [],
        events: [makeEvent({ id: "3-event", date: "2024-01-05", status: "destroyed" })],
        dateDestroyed: "2024-01-05",
        description: "Test site",
        historicalSignificance: "Medium",
        culturalValue: "Medium",
        sources: [],
      },
    ];

    it("calculates destruction date range from sites data", () => {
      renderWithTheme(
          <FilterBar {...mockProps} sites={mockSites} />
      );

      // Check that the destruction date filter button exists
      const destructionDateButton = screen.getByText("Event date");
      expect(destructionDateButton).toBeInTheDocument();
    });

    it("calculates year built range from sites data", () => {
      renderWithTheme(
          <FilterBar {...mockProps} sites={mockSites} />
      );

      // Year Built Range label should be visible (using getAllByText since it appears in multiple places)
      const yearBuiltLabels = screen.getAllByText("Year Built Range");
      expect(yearBuiltLabels.length).toBeGreaterThan(0);
    });

    it("handles empty sites array gracefully", () => {
      const { container } = renderWithTheme(
          <FilterBar {...mockProps} sites={[]} />
      );
      expect(container).toBeInTheDocument();
    });

    it("handles sites without destruction dates", () => {
      const sitesWithoutDates: SiteWithEvents[] = [
        {
          id: "1",
          name: "Test Site",
          type: "mosque",
          yearBuilt: "1900",
          coordinates: [31.5, 34.5],
          status: "damaged",
          eventIds: [],
          events: [],
          description: "Test",
          historicalSignificance: "High",
          culturalValue: "High",
          sources: [],
        },
      ];

      const { container } = renderWithTheme(
          <FilterBar {...mockProps} sites={sitesWithoutDates} />
      );
      expect(container).toBeInTheDocument();
    });

    it("handles sites with various year formats", () => {
      const sitesWithVariousYears: SiteWithEvents[] = [
        {
          id: "1",
          name: "BCE Site",
          type: "archaeological",
          yearBuilt: "800 BCE",
          coordinates: [31.5, 34.5],
          status: "destroyed",
          eventIds: [],
          events: [makeEvent({ id: "1-event", date: "2023-10-15", status: "destroyed" })],
          dateDestroyed: "2023-10-15",
          description: "Test",
          historicalSignificance: "High",
          culturalValue: "High",
          sources: [],
        },
        {
          id: "2",
          name: "Century Site",
          type: "church",
          yearBuilt: "7th century",
          coordinates: [31.6, 34.6],
          status: "damaged",
          eventIds: [],
          events: [makeEvent({ id: "2-event", date: "2023-11-20", status: "damaged" })],
          dateDestroyed: "2023-11-20",
          description: "Test",
          historicalSignificance: "High",
          culturalValue: "High",
          sources: [],
        },
        {
          id: "3",
          name: "Modern Site",
          type: "museum",
          yearBuilt: "2000",
          coordinates: [31.7, 34.7],
          status: "destroyed",
          eventIds: [],
          events: [makeEvent({ id: "3-event", date: "2024-01-05", status: "destroyed" })],
          dateDestroyed: "2024-01-05",
          description: "Test",
          historicalSignificance: "Medium",
          culturalValue: "Medium",
          sources: [],
        },
      ];

      const { container } = renderWithTheme(
          <FilterBar {...mockProps} sites={sitesWithVariousYears} />
      );
      expect(container).toBeInTheDocument();
    });
  });

  describe("Sidebar Settings tab", () => {
    const SETTINGS_CONTENT = "Comparison Mode";

    const renderSidebar = (settings?: React.ReactNode) =>
      renderWithTheme(
          <FilterBar {...mockProps} variant="sidebar" settings={settings} />
      );

    it("shows filter facets and hides settings content until the Settings tab is picked", () => {
      renderSidebar(<div>{SETTINGS_CONTENT}</div>);

      expect(screen.getByRole("tab", { name: "Filters" })).toHaveAttribute("aria-selected", "true");
      expect(screen.getByRole("heading", { name: "Type" })).toBeInTheDocument();
      expect(screen.queryByText(SETTINGS_CONTENT)).not.toBeInTheDocument();
    });

    it("swaps the sidebar body to the settings content when the Settings tab is clicked", async () => {
      const user = userEvent.setup();
      renderSidebar(<div>{SETTINGS_CONTENT}</div>);

      await user.click(screen.getByRole("tab", { name: "Settings" }));

      expect(screen.getByText(SETTINGS_CONTENT)).toBeInTheDocument();
      expect(screen.queryByRole("heading", { name: "Type" })).not.toBeInTheDocument();
    });

    it("renders a plain heading instead of tabs when no settings are supplied", () => {
      renderSidebar();

      expect(screen.queryByRole("tab")).not.toBeInTheDocument();
      expect(screen.getByRole("heading", { name: "Filters" })).toBeInTheDocument();
    });
  });
});
