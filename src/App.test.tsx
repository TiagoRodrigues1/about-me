import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, expect, test } from "vitest";
import App from "./App";

afterEach(cleanup);

test("navigates from Home to About under the GitHub Pages base path", () => {
  render(
    <MemoryRouter basename="/about-me" initialEntries={["/about-me/"]}>
      <App />
    </MemoryRouter>
  );

  expect(screen.getByRole("heading").textContent).toContain("Hello");
  const nav = within(screen.getByRole("navigation"));
  const about = nav.getByRole("link", { name: "About" });
  expect(about.getAttribute("href")).toBe("/about-me/about");
  fireEvent.click(about);
  expect(screen.getByRole("heading", { name: "About" })).toBeTruthy();
});
