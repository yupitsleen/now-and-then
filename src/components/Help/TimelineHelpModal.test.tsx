import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { TimelineHelpModal } from "./TimelineHelpModal";
import { ThemeProvider } from "../../contexts/ThemeContext";

function renderWithTheme(component: React.ReactElement) {
  return render(
    <ThemeProvider>
      {component}
    </ThemeProvider>
  );
}

describe("TimelineHelpModal", () => {
  it("covers each part of the page", () => {
    renderWithTheme(<TimelineHelpModal />);
    for (const name of ["Maps", "Imagery line", "Sites list", "Events timeline", "Settings"]) {
      expect(screen.getByRole("heading", { level: 3, name })).toBeInTheDocument();
    }
  });

  it("doesn't describe controls the page no longer has", () => {
    const { container } = renderWithTheme(<TimelineHelpModal />);
    expect(container).not.toHaveTextContent(/footer|statistics|donation|play\/pause|year marker/i);
  });

  describe("Accessibility Tests", () => {
    it("uses semantic HTML structure", () => {
      renderWithTheme(<TimelineHelpModal />);

      // Check for h2 heading
      const mainHeading = screen.getByRole("heading", { level: 2, name: /How to use this page/i });
      expect(mainHeading).toBeInTheDocument();

      // Check for h3 subheadings
      const subheadings = screen.getAllByRole("heading", { level: 3 });
      expect(subheadings.length).toBe(5);
    });

    it("uses unordered lists for bullet points", () => {
      const { container } = renderWithTheme(<TimelineHelpModal />);

      // Check for multiple lists
      const lists = container.querySelectorAll("ul");
      expect(lists.length).toBe(5);
    });
  });
});
