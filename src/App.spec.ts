import { fireEvent, getByRole, getByText } from "@testing-library/dom";
import { describe, expect, it } from "vitest";
import App from "./App";

const render = (node: Node): HTMLElement => {
  const container = document.createElement("div");
  container.appendChild(node);
  return container;
};

describe("App", () => {
  it("should renders", () => {
    const container = render(App());
    expect(getByText(container, "Vite + Element")).toBeDefined();
  });

  it("should triggers event", () => {
    const container = render(App());
    const btn = getByRole(container, "button", { name: "Count is 0" });
    fireEvent.click(btn);
    expect(getByText(container, "Count is 1")).toBeDefined();
  });
});
