/** @type {import("stylelint").Config} */
export default {
  extends: ["stylelint-config-standard", "stylelint-config-css-modules"],
  rules: {
    // This module intentionally carries the shared app cascade until component styles are split.
    "selector-class-pattern": [
      "^([a-z][a-z0-9]*)(-[a-z0-9]+)*$",
      {
        message: (selector) => `Expected class selector "${selector}" to be kebab-case`,
      },
    ],
  },
};
