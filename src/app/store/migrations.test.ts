import { describe, expect, it, vi } from "vitest";

import { createAppMigration } from "./migrations";

describe("saved data migrations", () => {
  const metadata = { version: 0, rehydrated: true };
  const original = {
    _persist: metadata,
    reader: { customTexts: [] },
    theme: { mode: "dark" },
    vocabulary: { statuses: {} },
  };
  const versionOne = {
    ...original,
    theme: { preference: "dark" },
    vocabulary: { words: ["bonjour"] },
  };
  const versionTwo = {
    ...versionOne,
    vocabulary: { statuses: { bonjour: "learning" } },
  };

  it("runs every migration in order before validating the current shape", async () => {
    const first = vi.fn(() => versionOne);
    const second = vi.fn(async () => {
      await Promise.resolve();
      return versionTwo;
    });
    const migrate = createAppMigration({ 1: first, 2: second });

    await expect(migrate(original, 2)).resolves.toEqual(versionTwo);
    expect(first).toHaveBeenCalledWith(original);
    expect(second).toHaveBeenCalledWith(versionOne);
    expect(first.mock.invocationCallOrder[0]).toBeLessThan(second.mock.invocationCallOrder[0] ?? 0);

    first.mockClear();
    second.mockClear();
    await expect(
      migrate({ ...versionOne, _persist: { ...metadata, version: 1 } }, 2),
    ).resolves.toEqual(versionTwo);
    expect(first).not.toHaveBeenCalled();
    expect(second).toHaveBeenCalledOnce();
  });

  it("rejects a missing migration instead of skipping a version", async () => {
    const second = vi.fn(() => versionTwo);
    const migrate = createAppMigration({ 2: second });

    await expect(migrate(original, 2)).rejects.toThrow(
      "Missing saved data migration for version 1",
    );
    expect(second).not.toHaveBeenCalled();
  });

  it("propagates migration failures and rejects invalid output", async () => {
    const failing = createAppMigration({
      1: () => {
        throw new Error("Migration failed");
      },
    });
    await expect(failing(original, 1)).rejects.toThrow("Migration failed");
    await expect(createAppMigration({ 1: () => original })(original, 1)).rejects.toThrow(
      "Saved reading data is invalid",
    );
  });
});
