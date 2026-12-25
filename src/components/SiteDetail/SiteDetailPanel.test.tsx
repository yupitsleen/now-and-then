import { describe, it, expect, vi } from "vitest";
import { within } from "@testing-library/react";
import { renderWithTheme, screen } from "../../test-utils/renderWithTheme";
import { SiteDetailPanel } from "./SiteDetailPanel";
import { makeEvent, makeSite } from "../../test-utils/makeSite";
import type { SiteWithEvents } from "../../types";

vi.mock("../../data/groupSites", () => ({
  otherSitesWithEvent: (eventId: string) =>
    eventId === "shared" ? [{ id: "a", name: "Old Harbor" }, { id: "b", name: "Clock Tower" }] : [],
}));

describe("SiteDetailPanel", () => {
  it("renders without crashing with full site data", () => {
    const mockSite: SiteWithEvents = {
      id: "test-site",
      name: "Test Heritage Site",
      nameArabic: "موقع تراثي اختباري",
      type: "mosque",
      yearBuilt: "7th century",
      coordinates: [31.5, 34.45],
      status: "destroyed",
      eventIds: [],
      events: [makeEvent({ id: "test-site-event", date: "2023-10-15", status: "destroyed" })],
      dateDestroyed: "2023-10-15",
      description: "A test heritage site",
      historicalSignificance: "Very significant",
      culturalValue: "Immense cultural value",
      sources: [
        {
          organization: "UNESCO",
          type: "official",
          title: "UNESCO Report",
          url: "https://example.com",
          date: "2024-01-01",
        },
      ],
      images: {
        before: {
          url: "https://example.com/before.jpg",
          credit: "Test Photographer / Test Organization",
          license: "CC BY-SA 4.0",
          sourceUrl: "https://example.com/source",
          date: "2023-01-15",
        },
        after: {
          url: "https://example.com/after.jpg",
          credit: "Test Photographer / Test Organization",
          license: "CC BY-SA 4.0",
        },
      },
    };

    renderWithTheme(<SiteDetailPanel site={mockSite} />);

    // Check that key elements are rendered
    expect(screen.getByText("Test Heritage Site")).toBeInTheDocument();
    expect(screen.getByText("موقع تراثي اختباري")).toBeInTheDocument();
    expect(screen.getByText("A test heritage site")).toBeInTheDocument();
    expect(screen.getByText("Very significant")).toBeInTheDocument();
    expect(screen.getByText("UNESCO Report")).toBeInTheDocument();
  });

  it("renders without crashing with minimal site data", () => {
    const minimalSite: SiteWithEvents = {
      id: "minimal-site",
      name: "Minimal Site",
      type: "archaeological",
      yearBuilt: "Unknown",
      coordinates: [31.5, 34.45],
      status: "damaged",
      eventIds: [],
      events: [],
      description: "A minimal site",
      historicalSignificance: "Historical significance",
      culturalValue: "Cultural value",
      sources: [],
    };

    renderWithTheme(<SiteDetailPanel site={minimalSite} />);

    expect(screen.getByText("Minimal Site")).toBeInTheDocument();
    expect(screen.getByText("A minimal site")).toBeInTheDocument();
  });

  it("lists the events oldest first, with the other sites each one happened at", () => {
    const site = makeSite({
      events: [
        makeEvent({ id: "old", name: "Flood", date: "2004", status: undefined, description: "The river rose." }),
        makeEvent({
          id: "shared",
          name: "Night raid",
          date: "2023-10",
          status: "damaged",
          sources: [{ organization: "UNESCO", type: "official", title: "Raid report", url: "https://example.com/raid" }],
        }),
      ],
    });

    renderWithTheme(<SiteDetailPanel site={site} />);

    const section = screen.getByRole("heading", { name: "Events" }).closest("section")!;
    const [flood, raid, ...rest] = within(section).getAllByRole("listitem");
    expect(rest).toEqual([]);
    expect(flood).toHaveTextContent("Flood");
    expect(flood).toHaveTextContent("2004");
    expect(flood).toHaveTextContent("The river rose.");
    expect(flood).not.toHaveTextContent("Also at");
    expect(raid).toHaveTextContent("Night raid");
    expect(raid).toHaveTextContent("October 2023");
    expect(raid).toHaveTextContent("Moderately Damaged");
    expect(raid).toHaveTextContent("Also at: Old Harbor, Clock Tower");
    expect(within(raid).getByRole("link", { name: "Raid report" })).toHaveAttribute("href", "https://example.com/raid");
  });

  it("says so when a site has no events", () => {
    renderWithTheme(<SiteDetailPanel site={makeSite()} />);
    expect(screen.getByText("No events yet")).toBeInTheDocument();
  });
});
