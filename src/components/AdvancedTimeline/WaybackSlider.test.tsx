import { describe, it, expect, vi } from "vitest";
import { renderWithTheme, screen, fireEvent } from "../../test-utils/renderWithTheme";
import { WaybackSlider } from "./WaybackSlider";
import type { WaybackRelease } from "../../services/waybackService";

// Mock releases for testing
const mockReleases: WaybackRelease[] = [
  {
    releaseNum: 1,
    releaseDate: "2014-02-20",
    label: "2014-02-20",
    tileUrl: "https://example.com/tile/1/{z}/{y}/{x}",
    maxZoom: 19,
  },
  {
    releaseNum: 2,
    releaseDate: "2014-06-15",
    label: "2014-06-15",
    tileUrl: "https://example.com/tile/2/{z}/{y}/{x}",
    maxZoom: 19,
  },
  {
    releaseNum: 3,
    releaseDate: "2015-01-10",
    label: "2015-01-10",
    tileUrl: "https://example.com/tile/3/{z}/{y}/{x}",
    maxZoom: 19,
  },
  {
    releaseNum: 4,
    releaseDate: "2015-08-20",
    label: "2015-08-20",
    tileUrl: "https://example.com/tile/4/{z}/{y}/{x}",
    maxZoom: 19,
  },
  {
    releaseNum: 5,
    releaseDate: "2016-03-05",
    label: "2016-03-05",
    tileUrl: "https://example.com/tile/5/{z}/{y}/{x}",
    maxZoom: 19,
  },
];

// jsdom has no pointer capture
Element.prototype.setPointerCapture = vi.fn();

const clickLine = (line: Element, at: { clientX: number }): void => {
  fireEvent.pointerDown(line, at);
  fireEvent.pointerUp(line, at);
};

describe("WaybackSlider", () => {
  describe("Rendering", () => {
    it("is only the line and its scrubber: no buttons, titles or year labels", () => {
      renderWithTheme(
        <WaybackSlider releases={mockReleases} currentIndex={0} onIndexChange={vi.fn()} />
      );

      expect(screen.getByRole("slider")).toBeInTheDocument();
      expect(screen.queryByRole("button")).not.toBeInTheDocument();
      expect(screen.queryByText(/satellite imagery/i)).not.toBeInTheDocument();
      expect(screen.queryByText("2015")).not.toBeInTheDocument();
    });

    it("renders nothing without releases", () => {
      renderWithTheme(<WaybackSlider releases={[]} currentIndex={0} onIndexChange={vi.fn()} />);
      expect(screen.queryByTestId("wayback-slider")).not.toBeInTheDocument();
    });

    it("runs from the first release to the last, with ticks on their true dates", () => {
      renderWithTheme(
        <WaybackSlider releases={mockReleases} currentIndex={0} onIndexChange={vi.fn()} />
      );
      const ticks = [...document.querySelectorAll<HTMLElement>(".group")].map((el) =>
        parseFloat(el.style.left)
      );
      expect(ticks[0]).toBe(0);
      expect(ticks[4]).toBe(100);
      expect(ticks[1]).toBeCloseTo(15.5, 0); // 115 of 744 days
    });
  });

  describe("Keyboard", () => {
    const press = (key: string, currentIndex: number, onIndexChange = vi.fn()) => {
      renderWithTheme(
        <WaybackSlider releases={mockReleases} currentIndex={currentIndex} onIndexChange={onIndexChange} />
      );
      fireEvent.keyDown(screen.getByRole("slider"), { key });
      return onIndexChange;
    };

    it.each([
      ["ArrowRight", 3],
      ["ArrowLeft", 1],
      ["Home", 0],
      ["End", 4],
    ])("%s moves the focused line", (key, expected) => {
      expect(press(key, 2)).toHaveBeenCalledWith(expected);
    });

    it("stops at both ends", () => {
      expect(press("ArrowLeft", 0)).not.toHaveBeenCalled();
    });

    it("leaves keys pressed elsewhere on the page alone", () => {
      const onIndexChange = vi.fn();
      renderWithTheme(
        <WaybackSlider releases={mockReleases} currentIndex={2} onIndexChange={onIndexChange} />
      );
      fireEvent.keyDown(document.body, { key: "ArrowRight" });
      expect(onIndexChange).not.toHaveBeenCalled();
    });

    it("moves both scrubbers together in comparison mode", () => {
      const onIndexChange = vi.fn();
      const onBeforeIndexChange = vi.fn();
      renderWithTheme(
        <WaybackSlider
          releases={mockReleases}
          currentIndex={3}
          onIndexChange={onIndexChange}
          comparisonMode={true}
          beforeIndex={1}
          onBeforeIndexChange={onBeforeIndexChange}
        />
      );
      fireEvent.keyDown(screen.getByRole("slider"), { key: "ArrowRight" });
      expect(onIndexChange).toHaveBeenCalledWith(4);
      expect(onBeforeIndexChange).toHaveBeenCalledWith(2);
    });
  });

  describe("Clickable Timeline", () => {
    it("handles timeline click to change release", () => {
      const onIndexChange = vi.fn();
      const { container } = renderWithTheme(
        <WaybackSlider releases={mockReleases} currentIndex={0} onIndexChange={onIndexChange} />
      );

      // Find the clickable timeline bar (has cursor-pointer class)
      const timeline = container.querySelector(".cursor-pointer");
      expect(timeline).toBeTruthy();

      if (timeline) {
        // Mock getBoundingClientRect for click position calculation
        vi.spyOn(timeline, "getBoundingClientRect").mockReturnValue({
          left: 0,
          width: 100,
          top: 0,
          right: 100,
          bottom: 10,
          height: 10,
          x: 0,
          y: 0,
          toJSON: () => ({}),
        });

        // Click at 50% position (middle of timeline)
        clickLine(timeline, { clientX: 50 });

        // Should call onIndexChange with some index
        expect(onIndexChange).toHaveBeenCalled();
      }
    });

    it("finds nearest release when timeline is clicked", () => {
      const onIndexChange = vi.fn();
      const { container } = renderWithTheme(
        <WaybackSlider releases={mockReleases} currentIndex={0} onIndexChange={onIndexChange} />
      );

      const timeline = container.querySelector(".cursor-pointer");
      if (timeline) {
        vi.spyOn(timeline, "getBoundingClientRect").mockReturnValue({
          left: 0,
          width: 100,
          top: 0,
          right: 100,
          bottom: 10,
          height: 10,
          x: 0,
          y: 0,
          toJSON: () => ({}),
        });

        // Click at start (should select first release)
        clickLine(timeline, { clientX: 0 });
        expect(onIndexChange).toHaveBeenCalledWith(0);

        // Click at end (should select last release)
        clickLine(timeline, { clientX: 100 });
        expect(onIndexChange).toHaveBeenCalledWith(4);
      }
    });
  });

  describe("Dragging", () => {
    const setup = () => {
      const onIndexChange = vi.fn();
      const onBeforeIndexChange = vi.fn();
      renderWithTheme(
        <WaybackSlider
          releases={mockReleases}
          currentIndex={4}
          onIndexChange={onIndexChange}
          comparisonMode={true}
          beforeIndex={0}
          onBeforeIndexChange={onBeforeIndexChange}
        />
      );
      const line = screen.getByRole("slider");
      vi.spyOn(line, "getBoundingClientRect").mockReturnValue({ left: 0, width: 1000 } as DOMRect);
      return { line, onIndexChange, onBeforeIndexChange };
    };

    it("keeps hold of the scrubber it grabbed, even past the other one", () => {
      const { line, onIndexChange, onBeforeIndexChange } = setup();
      fireEvent.pointerDown(line, { clientX: 0 });
      fireEvent.pointerMove(line, { clientX: 990 });
      fireEvent.pointerUp(line, { clientX: 990 });
      expect(onBeforeIndexChange).toHaveBeenCalledExactlyOnceWith(4);
      expect(onIndexChange).not.toHaveBeenCalled();
    });

    it("previews the date while dragging and changes the maps only on release", () => {
      const { line, onIndexChange } = setup();
      fireEvent.pointerDown(line, { clientX: 1000 });
      fireEvent.pointerMove(line, { clientX: 155 });
      expect(screen.getByTestId("wayback-drag-date")).toHaveTextContent("2014-06-15");
      expect(parseFloat(screen.getByTestId("wayback-current-scrubber").style.left)).toBeCloseTo(15.5, 0);
      expect(onIndexChange).not.toHaveBeenCalled();

      fireEvent.pointerUp(line, { clientX: 155 });
      expect(onIndexChange).toHaveBeenCalledExactlyOnceWith(1);
      expect(screen.queryByTestId("wayback-drag-date")).not.toBeInTheDocument();
    });

    it("puts the scrubber back when the drag is cancelled", () => {
      const { line, onIndexChange } = setup();
      fireEvent.pointerDown(line, { clientX: 1000 });
      fireEvent.pointerMove(line, { clientX: 155 });
      fireEvent.pointerCancel(line);
      expect(onIndexChange).not.toHaveBeenCalled();
      expect(screen.getByTestId("wayback-current-scrubber").style.left).toBe("100%");
    });

    it("ignores the right mouse button", () => {
      const { line, onBeforeIndexChange } = setup();
      fireEvent.pointerDown(line, { clientX: 155, button: 2 });
      fireEvent.pointerUp(line, { clientX: 155, button: 2 });
      expect(onBeforeIndexChange).not.toHaveBeenCalled();
    });
  });

  describe("Tooltips", () => {
    it("renders tooltips with release dates", () => {
      const onIndexChange = vi.fn();
      const { container } = renderWithTheme(
        <WaybackSlider releases={mockReleases} currentIndex={0} onIndexChange={onIndexChange} />
      );

      // Tooltips should contain release dates
      // They are `hidden` initially and group-hover:block
      const tooltips = container.querySelectorAll(".group-hover\\:block");
      expect(tooltips.length).toBeGreaterThan(0);
    });

    it("tooltip elements are present for each release", () => {
      const onIndexChange = vi.fn();
      const { container } = renderWithTheme(
        <WaybackSlider releases={mockReleases} currentIndex={0} onIndexChange={onIndexChange} />
      );

      // One hover group per release
      const hoverGroups = container.querySelectorAll(".group");
      expect(hoverGroups.length).toBe(mockReleases.length);
    });
  });

  // ponytail: visual elements located by data-testid, not color classes — palette changes shouldn't break tests
  describe("Visual Indicators", () => {
    it("renders scrubber indicator at current position", () => {
      const onIndexChange = vi.fn();
      renderWithTheme(
        <WaybackSlider releases={mockReleases} currentIndex={2} onIndexChange={onIndexChange} />
      );

      expect(screen.getByTestId("wayback-current-scrubber")).toBeInTheDocument();
    });
  });

  describe("Edge Cases", () => {
    it("handles single release", () => {
      renderWithTheme(
        <WaybackSlider releases={[mockReleases[0]]} currentIndex={0} onIndexChange={vi.fn()} />
      );
      expect(document.querySelector<HTMLElement>(".group")!.style.left).toBe("0%");
    });

    it("handles currentIndex beyond releases length gracefully", () => {
      const onIndexChange = vi.fn();

      // Should not crash even with invalid index
      expect(() => {
        renderWithTheme(
          <WaybackSlider releases={mockReleases} currentIndex={100} onIndexChange={onIndexChange} />
        );
      }).not.toThrow();
    });

    it("updates display when currentIndex changes", () => {
      const onIndexChange = vi.fn();
      const { rerender } = renderWithTheme(
        <WaybackSlider releases={mockReleases} currentIndex={0} onIndexChange={onIndexChange} />
      );

      // Initial date check
      let dateElements = screen.getAllByText("2014-02-20");
      expect(dateElements.length).toBeGreaterThan(0);

      // Update to different index
      rerender(
        <WaybackSlider releases={mockReleases} currentIndex={2} onIndexChange={onIndexChange} />
      );

      // New date check
      dateElements = screen.getAllByText("2015-01-10");
      expect(dateElements.length).toBeGreaterThan(0);
    });
  });

  describe("Dark Mode Support", () => {
    it("renders in dark mode without errors", () => {
      // Set dark mode
      localStorage.setItem("heritage-tracker-theme", "dark");

      const onIndexChange = vi.fn();
      renderWithTheme(
        <WaybackSlider releases={mockReleases} currentIndex={0} onIndexChange={onIndexChange} />
      );

      // Date appears in multiple places (main display + tooltips), so use getAllByText
      const dateElements = screen.getAllByText("2014-02-20");
      expect(dateElements.length).toBeGreaterThan(0);

      localStorage.removeItem("heritage-tracker-theme");
    });

    it("renders in light mode without errors", () => {
      // Set light mode
      localStorage.setItem("heritage-tracker-theme", "light");

      const onIndexChange = vi.fn();
      renderWithTheme(
        <WaybackSlider releases={mockReleases} currentIndex={0} onIndexChange={onIndexChange} />
      );

      // Date appears in multiple places (main display + tooltips), so use getAllByText
      const dateElements = screen.getAllByText("2014-02-20");
      expect(dateElements.length).toBeGreaterThan(0);

      localStorage.removeItem("heritage-tracker-theme");
    });
  });

  describe("Comparison Mode", () => {
    describe("Dual Scrubber Rendering", () => {
      it("renders two scrubbers when comparison mode is enabled", () => {
        const onIndexChange = vi.fn();
        const onBeforeIndexChange = vi.fn();
        renderWithTheme(
          <WaybackSlider
            releases={mockReleases}
            currentIndex={4}
            onIndexChange={onIndexChange}
            comparisonMode={true}
            beforeIndex={1}
            onBeforeIndexChange={onBeforeIndexChange}
          />
        );

        expect(screen.getByTestId("wayback-current-scrubber")).toBeInTheDocument();
        expect(screen.getByTestId("wayback-before-scrubber")).toBeInTheDocument();
      });

      it("renders only one scrubber when comparison mode is disabled", () => {
        const onIndexChange = vi.fn();
        renderWithTheme(
          <WaybackSlider
            releases={mockReleases}
            currentIndex={2}
            onIndexChange={onIndexChange}
            comparisonMode={false}
          />
        );

        expect(screen.getByTestId("wayback-current-scrubber")).toBeInTheDocument();
        expect(screen.queryByTestId("wayback-before-scrubber")).not.toBeInTheDocument();
      });

    });

    describe("Click Behavior in Comparison Mode", () => {
      it("calls onBeforeIndexChange when clicking near yellow scrubber", () => {
        const onIndexChange = vi.fn();
        const onBeforeIndexChange = vi.fn();
        const { container } = renderWithTheme(
          <WaybackSlider
            releases={mockReleases}
            currentIndex={4}
            onIndexChange={onIndexChange}
            comparisonMode={true}
            beforeIndex={1}
            onBeforeIndexChange={onBeforeIndexChange}
          />
        );

        // Find timeline bar
        const timeline = container.querySelector(".h-3.cursor-pointer");
        expect(timeline).toBeInTheDocument();

        // Simulate click at 10% (closer to beforeIndex at position ~25%)
        if (timeline) {
          const rect = { left: 0, width: 1000 } as DOMRect;
          vi.spyOn(timeline, "getBoundingClientRect").mockReturnValue(rect);

          clickLine(timeline, { clientX: 100 }); // 10% position
        }

        // Should call onBeforeIndexChange, not onIndexChange
        expect(onBeforeIndexChange).toHaveBeenCalled();
      });

      it("calls onIndexChange when clicking near green scrubber", () => {
        const onIndexChange = vi.fn();
        const onBeforeIndexChange = vi.fn();
        const { container } = renderWithTheme(
          <WaybackSlider
            releases={mockReleases}
            currentIndex={4}
            onIndexChange={onIndexChange}
            comparisonMode={true}
            beforeIndex={1}
            onBeforeIndexChange={onBeforeIndexChange}
          />
        );

        // Find timeline bar
        const timeline = container.querySelector(".h-3.cursor-pointer");
        expect(timeline).toBeInTheDocument();

        // Simulate click at 90% (closer to currentIndex at position ~100%)
        if (timeline) {
          const rect = { left: 0, width: 1000 } as DOMRect;
          vi.spyOn(timeline, "getBoundingClientRect").mockReturnValue(rect);

          clickLine(timeline, { clientX: 900 }); // 90% position
        }

        // Should call onIndexChange, not onBeforeIndexChange
        expect(onIndexChange).toHaveBeenCalled();
      });

      it("moves closest scrubber based on click position", () => {
        const onIndexChange = vi.fn();
        const onBeforeIndexChange = vi.fn();
        const { container } = renderWithTheme(
          <WaybackSlider
            releases={mockReleases}
            currentIndex={3}
            onIndexChange={onIndexChange}
            comparisonMode={true}
            beforeIndex={1}
            onBeforeIndexChange={onBeforeIndexChange}
          />
        );

        const timeline = container.querySelector(".h-3.cursor-pointer");

        // Click in the middle (50%) - should move whichever is closer
        if (timeline) {
          const rect = { left: 0, width: 1000 } as DOMRect;
          vi.spyOn(timeline, "getBoundingClientRect").mockReturnValue(rect);

          clickLine(timeline, { clientX: 500 }); // 50% position
        }

        // Either handler should be called (which one depends on scrubber positions)
        expect(onIndexChange.mock.calls.length + onBeforeIndexChange.mock.calls.length).toBe(1);
      });
    });

    describe("Single Mode Fallback", () => {
      it("calls onIndexChange when comparison mode is off", () => {
        const onIndexChange = vi.fn();
        const { container } = renderWithTheme(
          <WaybackSlider
            releases={mockReleases}
            currentIndex={2}
            onIndexChange={onIndexChange}
            comparisonMode={false}
          />
        );

        const timeline = container.querySelector(".h-3.cursor-pointer");

        if (timeline) {
          const rect = { left: 0, width: 1000 } as DOMRect;
          vi.spyOn(timeline, "getBoundingClientRect").mockReturnValue(rect);

          clickLine(timeline, { clientX: 500 });
        }

        expect(onIndexChange).toHaveBeenCalled();
      });

      it("does not call onBeforeIndexChange when comparison mode is off", () => {
        const onIndexChange = vi.fn();
        const onBeforeIndexChange = vi.fn();
        const { container } = renderWithTheme(
          <WaybackSlider
            releases={mockReleases}
            currentIndex={2}
            onIndexChange={onIndexChange}
            comparisonMode={false}
            beforeIndex={0}
            onBeforeIndexChange={onBeforeIndexChange}
          />
        );

        const timeline = container.querySelector(".h-3.cursor-pointer");

        if (timeline) {
          const rect = { left: 0, width: 1000 } as DOMRect;
          vi.spyOn(timeline, "getBoundingClientRect").mockReturnValue(rect);

          clickLine(timeline, { clientX: 500 });
        }

        expect(onBeforeIndexChange).not.toHaveBeenCalled();
      });
    });

    describe("Edge Cases", () => {
      it("handles missing onBeforeIndexChange gracefully", () => {
        const onIndexChange = vi.fn();
        const { container } = renderWithTheme(
          <WaybackSlider
            releases={mockReleases}
            currentIndex={2}
            onIndexChange={onIndexChange}
            comparisonMode={true}
            beforeIndex={0}
          />
        );

        const timeline = container.querySelector(".h-3.cursor-pointer");

        // Should not crash when clicking
        if (timeline) {
          const rect = { left: 0, width: 1000 } as DOMRect;
          vi.spyOn(timeline, "getBoundingClientRect").mockReturnValue(rect);

          expect(() => {
            clickLine(timeline, { clientX: 100 });
          }).not.toThrow();
        }
      });

      it("renders only current scrubber when beforeRelease is null", () => {
        const onIndexChange = vi.fn();
        const onBeforeIndexChange = vi.fn();
        renderWithTheme(
          <WaybackSlider
            releases={mockReleases}
            currentIndex={2}
            onIndexChange={onIndexChange}
            comparisonMode={true}
            beforeIndex={-1} // Invalid index
            onBeforeIndexChange={onBeforeIndexChange}
          />
        );

        expect(screen.getByTestId("wayback-current-scrubber")).toBeInTheDocument();
        expect(screen.queryByTestId("wayback-before-scrubber")).not.toBeInTheDocument();
      });

      it("handles same beforeIndex and currentIndex", () => {
        const onIndexChange = vi.fn();
        const onBeforeIndexChange = vi.fn();
        renderWithTheme(
          <WaybackSlider
            releases={mockReleases}
            currentIndex={2}
            onIndexChange={onIndexChange}
            comparisonMode={true}
            beforeIndex={2} // Same as currentIndex
            onBeforeIndexChange={onBeforeIndexChange}
          />
        );

        // Both scrubbers render (they may overlap visually)
        expect(screen.getByTestId("wayback-current-scrubber")).toBeInTheDocument();
        expect(screen.getByTestId("wayback-before-scrubber")).toBeInTheDocument();
      });
    });
  });
});
