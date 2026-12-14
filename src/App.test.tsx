import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { App } from "./App";

afterEach(cleanup);

describe("App", () => {
  it("increments the counter", () => {
    render(<App />);

    const button = screen.getByRole("button", { name: "Count is 0" });
    fireEvent.click(button);

    expect(screen.getByRole("button", { name: "Count is 1" })).toBeTruthy();
  }, 1000);
});
