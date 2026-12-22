import { createMigrate, type MigrationManifest, type PersistMigrate } from "redux-persist";

import { isPersistedAppState } from "./persistedState";

export const PERSIST_VERSION = 0;

// Add migrations here, keyed by destination version (for example, 1 upgrades version 0 to 1).
// Increment PERSIST_VERSION for each change and retain migrations for older versions.
const migrations: MigrationManifest<unknown> = {};

export function createAppMigration(manifest: MigrationManifest<unknown>): PersistMigrate {
  const migrate = createMigrate(manifest);

  return async (state, currentVersion) => {
    if (!state) {
      return;
    }

    const metadata: unknown = Reflect.get(state, "_persist");
    const version: unknown =
      typeof metadata === "object" && metadata !== null ? Reflect.get(metadata, "version") : null;
    if (
      typeof version !== "number" ||
      !Number.isSafeInteger(version) ||
      version < 0 ||
      version > currentVersion
    ) {
      throw new Error("Saved reading data has an unsupported version.");
    }

    for (let nextVersion = version + 1; nextVersion <= currentVersion; nextVersion += 1) {
      if (!Object.hasOwn(manifest, nextVersion) || typeof manifest[nextVersion] !== "function") {
        throw new Error(`Missing saved data migration for version ${nextVersion}.`);
      }
    }

    const migrated: unknown = await migrate(state, currentVersion);
    if (!isPersistedAppState(migrated)) {
      throw new Error("Saved reading data is invalid.");
    }

    return {
      // oxlint-disable-next-line eslint/no-underscore-dangle -- Redux Persist owns this metadata key.
      _persist: migrated._persist,
      reader: migrated.reader,
      theme: migrated.theme,
      vocabulary: migrated.vocabulary,
    };
  };
}

export const migrateAppState = createAppMigration(migrations);
