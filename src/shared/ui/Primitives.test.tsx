import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { Button } from "./Button";
import { Eyebrow } from "./Eyebrow";
import { IconButton } from "./IconButton";
import { StatusDot } from "./StatusDot";

describe("shared UI primitives", () => {
  it("renders a native button with its variant and caller props", () => {
    render(
      <Button data-testid="save" disabled variant="secondary">
        Save
      </Button>,
    );

    expect(screen.getByRole("button", { name: "Save" })).toBeDisabled();
  });

  it("requires an accessible label for icon-only actions", () => {
    render(<IconButton icon="close" label="Close dialog" />);

    expect(screen.getByRole("button", { name: "Close dialog" })).toHaveAttribute(
      "title",
      "Close dialog",
    );
  });

  it("renders eyebrow and status primitives", () => {
    render(
      <>
        <Eyebrow>Progress</Eyebrow>
        <StatusDot status="learning" />
      </>,
    );

    expect(screen.getByText("Progress")).toBeInTheDocument();
  });
});
